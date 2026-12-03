import { Hono } from 'hono'
import {
  getClassificationScopesIdHandler,
  patchClassificationScopesIdHandler,
  getClassificationScopesHandler,
} from '../routes'

export const classificationScopesHandler = new Hono()
  .get(
    '/classification-scopes/:id',
    getClassificationScopesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/classification-scopes/:id',
    patchClassificationScopesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classification-scopes',
    getClassificationScopesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
