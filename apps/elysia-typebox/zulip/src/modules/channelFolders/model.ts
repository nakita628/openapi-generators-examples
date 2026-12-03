import { t, type UnwrapSchema } from 'elysia'
import {
  ChannelFolderSchema,
  CodedErrorSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'

export const ChannelFoldersModel = {
  createChannelFolderBody: t.Object({
    name: t.String({
      example: 'marketing',
      description:
        'The name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
    }),
    description: t.Optional(
      t.String({
        example: 'Channels for marketing.',
        description:
          'The description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n\nNote that this parameter must be passed as part of the request,\nbut can be an empty string if no description for the new channel\nfolder is desired.\n',
      }),
    ),
  }),
  createChannelFolderResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        channel_folder_id: t.Integer({
          maximum: 9007199254740991,
          description: 'The unique ID of the created channel folder.\n',
        }),
      },
      {
        additionalProperties: false,
        example: { msg: '', result: 'success', channel_folder_id: 12 },
      },
    ),
  ]),
  createChannelFolderResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getChannelFoldersBody: t.Object({
    include_archived: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Whether to include archived channel folders in the response.\n',
        default: false,
      }),
    ),
  }),
  getChannelFoldersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        channel_folders: t.Optional(
          t.Array(ChannelFolderSchema, { description: 'A list of channel folder objects.\n' }),
        ),
      },
      {
        additionalProperties: false,
        example: {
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
              rendered_description: '<p>Channels for <strong>backend</strong> discussions</p>',
              id: 2,
              creator_id: 1,
              date_created: 1791057093,
              name: 'Backend',
              is_archived: false,
            },
          ],
        },
      },
    ),
  ]),
  patchChannelFoldersBody: t.Object({
    order: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [2, 1],
      description:
        "A list of channel folder IDs representing the new order.\n\nThis list must include the IDs of [all the organization's channel\nfolders](/api/get-channel-folders), including archived folders.\n",
    }),
  }),
  patchChannelFoldersResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateChannelFolderParams: t.Object({
    channel_folder_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateChannelFolderBody: t.Object({
    name: t.Optional(
      t.String({
        example: 'backend',
        description:
          'The new name of the channel folder.\n\nClients should use the `max_channel_folder_name_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel folder name length.\n\nValue cannot be an empty string.\n',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Backend channels.',
        description:
          'The new description of the channel folder.\n\nClients should use the `max_channel_folder_description_length`\nreturned by the [`POST /register`](/api/register-queue) endpoint\nto determine the maximum channel folder description length.\n',
      }),
    ),
    is_archived: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Whether to archive or unarchive the channel folder.\n',
      }),
    ),
  }),
  updateChannelFolderResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type ChannelFoldersModel = {
  [k in keyof typeof ChannelFoldersModel]: UnwrapSchema<(typeof ChannelFoldersModel)[k]>
}
