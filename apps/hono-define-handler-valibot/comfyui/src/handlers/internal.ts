import { Hono } from 'hono'
import {
  getInternalFolderPathsHandler,
  getInternalLogsHandler,
  getInternalLogsRawHandler,
  patchInternalLogsSubscribeHandler,
} from '../routes'

export const internalHandler = new Hono()
  .get(
    '/internal/folder_paths',
    getInternalFolderPathsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/internal/logs',
    getInternalLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/internal/logs/raw',
    getInternalLogsRawHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/internal/logs/subscribe',
    patchInternalLogsSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
