import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  describeRoute({
    description: 'Decode a string encoded with Base64 encoding',
    operationId: 'DecodeString',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Decode string',
    tags: ['Text'],
  }),
  validator(
    'json',
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
