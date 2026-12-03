import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    channel_folder_id: type('number.integer').describe(
                      'The unique ID of the created channel folder.\n',
                    ),
                    '+': 'reject',
                  }),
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'Error when the user does not have permission\nto create a channel folder:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        name: type('string').describe(
          'The name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
        ),
        'description?': type('string').describe(
          'The description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n\nNote that this parameter must be passed as part of the request,\nbut can be an empty string if no description for the new channel\nfolder is desired.\n',
        ),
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
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'channel_folders?': type(ChannelFolderSchema)
                      .array()
                      .describe('A list of channel folder objects.\n'),
                    '+': 'reject',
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
      type({
        'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include archived channel folders in the response.\n'),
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response when the order mapping is invalid:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        order: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          )
          .describe(
            "A list of channel folder IDs representing the new order.\n\nThis list must include the IDs of [all the organization's channel\nfolders](/api/get-channel-folders), including archived folders.\n",
          ),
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
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response when the channel folder ID is invalid:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        channel_folder_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'form',
      type({
        'name?': type('string').describe(
          'The new name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
        ),
        'description?': type('string').describe(
          'The new description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n',
        ),
        'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to archive or unarchive the channel folder.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
