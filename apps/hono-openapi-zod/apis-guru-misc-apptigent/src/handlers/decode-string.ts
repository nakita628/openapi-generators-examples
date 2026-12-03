import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
