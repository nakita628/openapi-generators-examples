import { Hono } from 'hono'
import {
  postFileActionsBeginUploadPathHandler,
  postFileActionsCopyPathHandler,
  getFileActionsMetadataPathHandler,
  postFileActionsMovePathHandler,
} from '../routes'

export const fileActionsHandler = new Hono()
  .post(
    '/file_actions/begin_upload/:path',
    postFileActionsBeginUploadPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file_actions/copy/:path',
    postFileActionsCopyPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/file_actions/metadata/:path',
    getFileActionsMetadataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/file_actions/move/:path',
    postFileActionsMovePathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
