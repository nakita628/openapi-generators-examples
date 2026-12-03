import { Hono } from 'hono'
import { putJobJobArnCancelHandler, postJobHandler, getJobJobArnHandler } from '../routes'

export const jobHandler = new Hono()
  .put(
    '/job/:jobArn/cancel',
    putJobJobArnCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/job',
    postJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job/:jobArn',
    getJobJobArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
