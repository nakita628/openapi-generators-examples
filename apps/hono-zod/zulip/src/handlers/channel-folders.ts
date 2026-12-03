import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const channelFoldersHandler = new Hono()
  .post(
    '/channel_folders/create',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        channel_folder_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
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
