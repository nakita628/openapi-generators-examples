import { Hono } from 'hono'
import {
  getPackagesOwnerHandler,
  getPackagesOwnerTypeNameHandler,
  deletePackagesOwnerTypeNameHandler,
  getPackagesOwnerTypeNameLatestHandler,
  postPackagesOwnerTypeNameLinkRepoNameHandler,
  postPackagesOwnerTypeNameUnlinkHandler,
  getPackagesOwnerTypeNameVersionHandler,
  deletePackagesOwnerTypeNameVersionHandler,
  getPackagesOwnerTypeNameVersionFilesHandler,
} from '../routes'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    getPackagesOwnerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packages/:owner/:type/:name',
    getPackagesOwnerTypeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/packages/:owner/:type/:name',
    deletePackagesOwnerTypeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    getPackagesOwnerTypeNameLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    postPackagesOwnerTypeNameLinkRepoNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    postPackagesOwnerTypeNameUnlinkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    getPackagesOwnerTypeNameVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    deletePackagesOwnerTypeNameVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    getPackagesOwnerTypeNameVersionFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
