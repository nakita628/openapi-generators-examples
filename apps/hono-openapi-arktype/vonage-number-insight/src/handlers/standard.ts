import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(NiResponseJsonStandardSchema) },
          'text/xml': { schema: resolver(NiResponseXmlStandardSchema) },
        },
        description: 'OK',
      },
    },
    summary: 'Standard Number Insight',
  }),
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
    'query',
    type({
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
      'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
