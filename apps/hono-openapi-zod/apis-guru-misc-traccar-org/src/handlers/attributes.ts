import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AttributeSchema } from '../components'

export const attributesHandler = new Hono()
  .get(
    '/attributes/computed',
    describeRoute({
      description: 'Without params, it returns a list of Attributes the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AttributeSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Attributes',
      tags: ['Attributes'],
    }),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        deviceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        refresh: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/attributes/computed',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttributeSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create an Attribute',
      tags: ['Attributes'],
    }),
    validator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/computed/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttributeSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update an Attribute',
      tags: ['Attributes'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/computed/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete an Attribute',
      tags: ['Attributes'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
