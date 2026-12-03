import { Hono } from 'hono'
import {
  getExtensionsHandler,
  patchExtensionsNameHandler,
  patchExtensionsBundleNameHandler,
} from '../routes'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    getExtensionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extensions/:name',
    patchExtensionsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extensions/:bundle/:name',
    patchExtensionsBundleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
