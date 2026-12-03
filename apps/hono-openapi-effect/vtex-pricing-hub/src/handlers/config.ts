import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ConfigExternalPriceSourceRequestSchema } from '../components'

export const configHandler = new Hono().put(
  '/config',
  describeRoute({
    description:
      'This route facilitates setting up an external price source in Pricing Hub. It also allows you to activate or deactivate that source in a given account. \r\n\r\n>ℹ️ This feature is in closed beta, available only for selected customers. If you have any questions, contact our [Support](https://support.vtex.com/hc/en-us/requests). ',
    operationId: 'ConfigExternalPriceSource',
    responses: { '200': { description: 'OK' } },
    summary: 'Configure External Price Source',
    tags: ['Pricing Hub Prices'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ConfigExternalPriceSourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
