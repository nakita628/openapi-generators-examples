import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NiResponseJsonBasicSchema, NiResponseXmlBasicSchema } from '../components'

export const basicHandler = new Hono().get(
  '/basic/:format',
  describeRoute({
    description:
      'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    operationId: 'getNumberInsightBasic',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(NiResponseJsonBasicSchema) },
          'text/xml': { schema: resolver(NiResponseXmlBasicSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Basic Number Insight',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
