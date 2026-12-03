import { Hono } from 'hono'
import {
  postV1betaBucketAddFirebaseHandler,
  postV1betaBucketRemoveFirebaseHandler,
  getV1betaNameHandler,
  getV1betaParentBucketsHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .post(
    '/v1beta/:bucket:addFirebase',
    postV1betaBucketAddFirebaseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:bucket:removeFirebase',
    postV1betaBucketRemoveFirebaseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/buckets',
    getV1betaParentBucketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
