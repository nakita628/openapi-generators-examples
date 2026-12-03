import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator(
    'cookie',
    z.object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
