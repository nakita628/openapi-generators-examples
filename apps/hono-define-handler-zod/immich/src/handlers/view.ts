import { Hono } from 'hono'
import { getViewFolderHandler, getViewFolderUniquePathsHandler } from '../routes'

export const viewHandler = new Hono()
  .get(
    '/view/folder',
    getViewFolderHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/view/folder/unique-paths',
    getViewFolderUniquePathsHandler(async (c) => { throw new Error('Not implemented') }),
  )
