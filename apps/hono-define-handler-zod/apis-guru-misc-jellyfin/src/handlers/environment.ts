import { Hono } from 'hono'
import {
  getEnvironmentDefaultDirectoryBrowserHandler,
  getEnvironmentDirectoryContentsHandler,
  getEnvironmentDrivesHandler,
  getEnvironmentNetworkSharesHandler,
  getEnvironmentParentPathHandler,
  postEnvironmentValidatePathHandler,
} from '../routes'

export const environmentHandler = new Hono()
  .get(
    '/Environment/DefaultDirectoryBrowser',
    getEnvironmentDefaultDirectoryBrowserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Environment/DirectoryContents',
    getEnvironmentDirectoryContentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Environment/Drives',
    getEnvironmentDrivesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Environment/NetworkShares',
    getEnvironmentNetworkSharesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Environment/ParentPath',
    getEnvironmentParentPathHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Environment/ValidatePath',
    postEnvironmentValidatePathHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
