import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookDeliverySchema, ListWebhookDeliveriesResponseResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const webhookDeliveriesHandler = new Hono()
  .get(
    '/webhook_deliveries',
    describeRoute({
      description: 'Lists webhook_deliveries for the authenticated user',
      operationId: 'getWebhookDeliveries',
      responses: {
        '200': ListWebhookDeliveriesResponseResponse,
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable entity' },
      },
      summary: 'List webhook deliveries',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[status][eq]': Type.Optional(
            Type.Union([Type.Literal('delivered'), Type.Literal('failed')], {
              examples: ['delivered'],
            }),
          ),
          'filter[webhook][contains]': Type.Optional(Type.String({ examples: ['call.initiated'] })),
          'filter[attempts][contains]': Type.Optional(
            Type.String({ examples: ['https://fallback.example.com/webhooks'] }),
          ),
          'filter[started_at][gte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
          ),
          'filter[started_at][lte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
          ),
          'filter[finished_at][gte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
          ),
          'filter[finished_at][lte]': Type.Optional(
            Type.String({ examples: ['2019-03-29T11:10:00Z'] }),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_deliveries/:id',
    describeRoute({
      description:
        'Provides webhook_delivery debug data, such as timestamps, delivery status and attempts.',
      operationId: 'getWebhookDelivery',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(WebhookDeliverySchema) })),
              ),
            },
          },
          description: 'Webhook delivery record.',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'WebhookDelivery not found' },
      },
      summary: 'Find webhook_delivery details by ID',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
