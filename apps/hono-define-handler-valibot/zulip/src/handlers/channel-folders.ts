import { Hono } from 'hono'
import {
  postChannelFoldersCreateHandler,
  getChannelFoldersHandler,
  patchChannelFoldersHandler,
  patchChannelFoldersChannelFolderIdHandler,
} from '../routes'

export const channelFoldersHandler = new Hono()
  .post(
    '/channel_folders/create',
    postChannelFoldersCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel_folders',
    getChannelFoldersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channel_folders',
    patchChannelFoldersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channel_folders/:channel_folder_id',
    patchChannelFoldersChannelFolderIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
