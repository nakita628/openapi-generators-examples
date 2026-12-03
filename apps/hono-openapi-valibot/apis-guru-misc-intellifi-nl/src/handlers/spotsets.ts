import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SpotSetSchema,
  SpotSetCreateSchema,
  SpotSetUpdateSchema,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const spotsetsHandler = new Hono()
  .get(
    '/spotsets',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotSetSchema) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotsets',
      tags: ['spotsets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spotsets',
    describeRoute({
      responses: { '201': OkPostResponse },
      summary: 'Create spotset',
      tags: ['spotsets'],
    }),
    validator('json', SpotSetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spotsets/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotSetSchema) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotset',
      tags: ['spotsets'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spotsets/:id',
    describeRoute({
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spotset',
      tags: ['spotsets'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
