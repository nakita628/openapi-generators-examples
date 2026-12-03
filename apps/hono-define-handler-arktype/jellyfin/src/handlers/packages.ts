import { Hono } from 'hono'
import {
  getPackagesHandler,
  getPackagesNameHandler,
  postPackagesInstalledNameHandler,
  deletePackagesInstallingPackageIdHandler,
} from '../routes'

export const packagesHandler = new Hono()
  .get(
    '/Packages',
    getPackagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Packages/:name',
    getPackagesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Packages/Installed/:name',
    postPackagesInstalledNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Packages/Installing/:packageId',
    deletePackagesInstallingPackageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
