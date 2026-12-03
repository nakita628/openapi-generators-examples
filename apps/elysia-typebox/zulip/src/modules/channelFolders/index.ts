import { Elysia } from 'elysia'
import {
  ChannelFolderSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { ChannelFoldersModel } from './model'

export const channelFolders = new Elysia()
  .model({
    ChannelFolder: ChannelFolderSchema,
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/channel_folders/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChannelFoldersModel.createChannelFolderBody,
    response: {
      200: ChannelFoldersModel.createChannelFolderResponse200,
      400: ChannelFoldersModel.createChannelFolderResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Create a channel folder',
      description:
        'Create a new [channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      operationId: 'create-channel-folder',
    },
  })
  .get('/channel_folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChannelFoldersModel.getChannelFoldersBody,
    response: { 200: ChannelFoldersModel.getChannelFoldersResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Get channel folders',
      description:
        "Fetches all of the [channel folders](/help/channel-folders) in the\norganization, sorted by the `order` field.\n\n**Changes**: Before Zulip 11.0 (feature level 414), the list of channel\nfolders was sorted by ID as the `order` field didn't exist.\n\nNew in Zulip 11.0 (feature level 389).\n",
      operationId: 'get-channel-folders',
    },
  })
  .patch('/channel_folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChannelFoldersModel.patchChannelFoldersBody,
    response: { 200: 'JsonSuccess', 400: ChannelFoldersModel.patchChannelFoldersResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Reorder channel folders',
      description:
        "Reorder the [channel folders](/help/channel-folders) in the user's\norganization.\n\nChannel folders are displayed in Zulip UI in order; this endpoint allows\nadministrative settings UI to change the ordering of channel folders.\n\nThis endpoint is used to implement the dragging feature described in the\n[manage channel folders documentation](/help/manage-channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n",
      operationId: 'patch-channel-folders',
    },
  })
  .patch('/channel_folders/:channel_folder_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelFoldersModel.updateChannelFolderParams,
    body: ChannelFoldersModel.updateChannelFolderBody,
    response: { 200: 'JsonSuccess', 400: ChannelFoldersModel.updateChannelFolderResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Update a channel folder',
      description:
        'Update the name or description of a [channel folder](/help/channel-folders)\nwith the specified ID.\n\nThis endpoint is also used to archive or unarchive the specified channel\nfolder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      operationId: 'update-channel-folder',
    },
  })
