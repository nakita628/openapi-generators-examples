import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NiResponseJsonStandardSchema, NiResponseXmlStandardSchema } from '../components'

export const standardHandler = new Hono().get(
  '/standard/:format',
  describeRoute({
    description:
      'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    operationId: 'getNumberInsightStandard',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.xor([NiResponseJsonStandardSchema])) },
          'text/xml': { schema: resolver(NiResponseXmlStandardSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Standard Number Insight',
  }),
  validator('param', z.object({ format: z.enum(['json', 'xml']) })),
  validator(
    'query',
    z.object({
      number: z.string().regex(/^[0-9-+\(\)\s]*$/),
      country: z
        .string()
        .regex(/[A-Z]{2}/)
        .exactOptional(),
      cnam: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
