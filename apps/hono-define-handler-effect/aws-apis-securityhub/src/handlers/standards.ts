import { Hono } from 'hono'
import {
  postStandardsDeregisterHandler,
  postStandardsRegisterHandler,
  getStandardsHandler,
  getStandardsControlsStandardsSubscriptionArnHandler,
  postStandardsGetHandler,
  patchStandardsControlStandardsControlArnHandler,
} from '../routes'

export const standardsHandler = new Hono()
  .post(
    '/standards/deregister',
    postStandardsDeregisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/standards/register',
    postStandardsRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/standards',
    getStandardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/standards/controls/:StandardsSubscriptionArn',
    getStandardsControlsStandardsSubscriptionArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/standards/get',
    postStandardsGetHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/standards/control/:StandardsControlArn',
    patchStandardsControlStandardsControlArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
