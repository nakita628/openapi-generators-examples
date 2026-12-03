import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const submitHandler = new Hono().post(
  '/submit',
  describeRoute({ responses: { '200': { description: 'Success!' } } }),
  (c) => { throw new Error('Not implemented') },
)
