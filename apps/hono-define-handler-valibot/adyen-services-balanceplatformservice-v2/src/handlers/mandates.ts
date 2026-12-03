import { Hono } from 'hono'
import {
  getMandatesHandler,
  getMandatesMandateIdHandler,
  patchMandatesMandateIdHandler,
  postMandatesMandateIdCancelHandler,
} from '../routes'

export const mandatesHandler = new Hono()
  .get(
    '/mandates',
    getMandatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mandates/:mandateId',
    getMandatesMandateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/mandates/:mandateId',
    patchMandatesMandateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mandates/:mandateId/cancel',
    postMandatesMandateIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
