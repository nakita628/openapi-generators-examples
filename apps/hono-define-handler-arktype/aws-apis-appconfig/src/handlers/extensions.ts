import { Hono } from 'hono'
import {
  getExtensionsHandler,
  postExtensionsHandler,
  getExtensionsExtensionIdentifierHandler,
  deleteExtensionsExtensionIdentifierHandler,
  patchExtensionsExtensionIdentifierHandler,
} from '../routes'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    getExtensionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extensions',
    postExtensionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extensions/:ExtensionIdentifier',
    getExtensionsExtensionIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extensions/:ExtensionIdentifier',
    deleteExtensionsExtensionIdentifierHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extensions/:ExtensionIdentifier',
    patchExtensionsExtensionIdentifierHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
