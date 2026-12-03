import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const imagesHandler = new Hono()
  .get(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
