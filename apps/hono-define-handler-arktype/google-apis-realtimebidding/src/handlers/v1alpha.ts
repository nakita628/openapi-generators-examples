import { Hono } from 'hono'
import {
  postV1alphaNameActivateHandler,
  postV1alphaNameArchiveHandler,
  getV1alphaParentBiddingFunctionsHandler,
  postV1alphaParentBiddingFunctionsHandler,
} from '../routes'

export const v1alphaHandler = new Hono()
  .post(
    '/v1alpha/:name:activate',
    postV1alphaNameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:name:archive',
    postV1alphaNameArchiveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha/:parent/biddingFunctions',
    getV1alphaParentBiddingFunctionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:parent/biddingFunctions',
    postV1alphaParentBiddingFunctionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
