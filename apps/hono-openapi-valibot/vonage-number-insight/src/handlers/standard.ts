import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.union([NiResponseJsonStandardSchema])) },
          'text/xml': { schema: resolver(NiResponseXmlStandardSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Standard Number Insight',
  }),
  validator('param', v.object({ format: v.picklist(['json', 'xml']) })),
  validator(
    'query',
    v.object({
      number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
      country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      cnam: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
