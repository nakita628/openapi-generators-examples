import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AttributeSchema } from '../components'

export const attributesHandler = new Hono()
  .get(
    '/attributes/computed',
    describeRoute({
      description: 'Without params, it returns a list of Attributes the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AttributeSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Attributes',
      tags: ['Attributes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          groupId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
