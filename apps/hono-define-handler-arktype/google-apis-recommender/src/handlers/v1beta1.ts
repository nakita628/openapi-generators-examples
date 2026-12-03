import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameMarkAcceptedHandler,
  postV1beta1NameMarkClaimedHandler,
  postV1beta1NameMarkDismissedHandler,
  postV1beta1NameMarkFailedHandler,
  postV1beta1NameMarkSucceededHandler,
  getV1beta1ParentInsightsHandler,
  getV1beta1ParentRecommendationsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:markAccepted',
    postV1beta1NameMarkAcceptedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:markClaimed',
    postV1beta1NameMarkClaimedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:markDismissed',
    postV1beta1NameMarkDismissedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:markFailed',
    postV1beta1NameMarkFailedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:markSucceeded',
    postV1beta1NameMarkSucceededHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/insights',
    getV1beta1ParentInsightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/recommendations',
    getV1beta1ParentRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
