import { Hono } from 'hono'
import {
  getV2beta1NameHandler,
  deleteV2beta1NameHandler,
  patchV2beta1NameHandler,
  getV2beta1ParentTraceSinksHandler,
  postV2beta1ParentTraceSinksHandler,
} from '../routes'

export const v2beta1Handler = new Hono()
  .get(
    '/v2beta1/:name',
    getV2beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2beta1/:name',
    deleteV2beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2beta1/:name',
    patchV2beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:parent/traceSinks',
    getV2beta1ParentTraceSinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/:parent/traceSinks',
    postV2beta1ParentTraceSinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
