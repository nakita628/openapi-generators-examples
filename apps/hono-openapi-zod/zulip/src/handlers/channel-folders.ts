import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ChannelFolderSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const channelFoldersHandler = new Hono()
  .post(
    '/channel_folders/create',
    describeRoute({
      operationId: 'create-channel-folder',
      summary: 'Create a channel folder',
      tags: ['channels'],
      description:
        'Create a new [channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      responses: {
        '200': {
          description:
            'A success response containing the unique ID of the channel folder.\nThis field provides a straightforward way to reference the\nnewly created channel folder.\n',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      channel_folder_id: z
                        .int()
                        .meta({ description: 'The unique ID of the created channel folder.\n' }),
                    })
                    .meta({ examples: [{ msg: '', result: 'success', channel_folder_id: 12 }] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Error when the user does not have permission\nto create a channel folder:\n',
                      examples: [
                        {
                          result: 'error',
                          msg: 'Must be an organization administrator',
                          code: 'UNAUTHORIZED_PRINCIPAL',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
            examples: ['marketing'],
          }),
        description: z
          .string()
          .meta({
            description:
              'The description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n\nNote that this parameter must be passed as part of the request,\nbut can be an empty string if no description for the new channel\nfolder is desired.\n',
            examples: ['Channels for marketing.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel_folders',
    describeRoute({
      operationId: 'get-channel-folders',
      summary: 'Get channel folders',
      tags: ['channels'],
      description:
        "Fetches all of the [channel folders](/help/channel-folders) in the\norganization, sorted by the `order` field.\n\n**Changes**: Before Zulip 11.0 (feature level 414), the list of channel\nfolders was sorted by ID as the `order` field didn't exist.\n\nNew in Zulip 11.0 (feature level 389).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      channel_folders: z
                        .array(ChannelFolderSchema)
                        .meta({ description: 'A list of channel folder objects.\n' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          msg: '',
                          result: 'success',
                          channel_folders: [
                            {
                              description: 'Channels for frontend discussions',
                              rendered_description: '<p>Channels for frontend discussions</p>',
                              id: 1,
                              creator_id: 1,
                              date_created: 1691057093,
                              name: 'Frontend',
                              is_archived: false,
                            },
                            {
                              description: 'Channels for **backend** discussions',
                              rendered_description:
                                '<p>Channels for <strong>backend</strong> discussions</p>',
                              id: 2,
                              creator_id: 1,
                              date_created: 1791057093,
                              name: 'Backend',
                              is_archived: false,
                            },
                          ],
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        include_archived: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether to include archived channel folders in the response.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_folders',
    describeRoute({
      operationId: 'patch-channel-folders',
      summary: 'Reorder channel folders',
      tags: ['channels'],
      description:
        "Reorder the [channel folders](/help/channel-folders) in the user's\norganization.\n\nChannel folders are displayed in Zulip UI in order; this endpoint allows\nadministrative settings UI to change the ordering of channel folders.\n\nThis endpoint is used to implement the dragging feature described in the\n[manage channel folders documentation](/help/manage-channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description: 'An example JSON response when the order mapping is invalid:\n',
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Invalid order mapping', result: 'error' },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              "A list of channel folder IDs representing the new order.\n\nThis list must include the IDs of [all the organization's channel\nfolders](/api/get-channel-folders), including archived folders.\n",
            examples: [[2, 1]],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channel_folders/:channel_folder_id',
    describeRoute({
      operationId: 'update-channel-folder',
      summary: 'Update a channel folder',
      tags: ['channels'],
      description:
        'Update the name or description of a [channel folder](/help/channel-folders)\nwith the specified ID.\n\nThis endpoint is also used to archive or unarchive the specified channel\nfolder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'An example JSON response when the channel folder ID is invalid:\n',
                      examples: [
                        { code: 'BAD_REQUEST', msg: 'Invalid channel folder ID', result: 'error' },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        channel_folder_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The new name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
            examples: ['backend'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The new description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n',
            examples: ['Backend channels.'],
          })
          .exactOptional(),
        is_archived: z
          .stringbool()
          .meta({
            description: 'Whether to archive or unarchive the channel folder.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
