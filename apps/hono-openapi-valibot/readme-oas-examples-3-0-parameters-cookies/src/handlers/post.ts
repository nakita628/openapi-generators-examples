import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('cookie', v.partial(v.object({ foo: v.string(), bar: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
