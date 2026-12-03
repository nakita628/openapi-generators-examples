import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  describeRoute({
    deprecated: false,
    description: 'Calculate discounts and taxes',
    operationId: 'Calculatediscountsandtaxes(Bundles)',
    responses: { '200': { description: 'OK' } },
    servers: [
      {
        url: 'http://example.com/.{environment}.com.br/api/rnb',
        variables: { environment: { default: 'vtexcommercestable' } },
      },
    ],
    summary: 'Calculate discounts and taxes (Bundles)',
    tags: ['Bundles'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CalculatediscountsandtaxesBundlesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
