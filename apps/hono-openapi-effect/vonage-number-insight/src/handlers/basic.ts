import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NiResponseJsonBasicSchema)),
          },
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NiResponseXmlBasicSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Basic Number Insight',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
        country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
