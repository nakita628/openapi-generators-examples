import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CongressionalRecordSchema } from '../components'

export const congressionalRecordHandler = new Hono().get(
  '/congressional-record',
  describeRoute({
    operationId: 'getCongressionalRecords',
    tags: ['congressional-record'],
    summary: 'Returns a list of congressional record issues sorted by most recent.',
    description: 'Returns a list of congressional record issues sorted by most recent.',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': { schema: resolver(CongressionalRecordSchema) },
          'application/xml': { schema: resolver(CongressionalRecordSchema) },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    v.object({
      format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      y: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      m: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      d: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
