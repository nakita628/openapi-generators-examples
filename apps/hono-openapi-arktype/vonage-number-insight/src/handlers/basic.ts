import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ format: "'json' | 'xml'" })),
  validator(
    'query',
    type({
      number: type('string').and(/^[0-9-+\(\)\s]*$/),
      'country?': type('string').and(/[A-Z]{2}/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
