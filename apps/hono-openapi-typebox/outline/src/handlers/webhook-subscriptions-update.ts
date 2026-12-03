import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WebhookSubscriptionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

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

export const webhookSubscriptionsUpdateHandler = new Hono().post(
  '/webhookSubscriptions.update',
  describeRoute({
    tags: ['WebhookSubscriptions'],
    summary: 'Update a webhook subscription',
    description:
      'Update an existing webhook subscription. Updating a disabled subscription enables it again. Only workspace administrators can access this endpoint.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ data: Type.Optional(WebhookSubscriptionSchema) })),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'webhookSubscriptionsUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          description: 'Unique identifier for the webhook subscription.',
        }),
        name: Type.String({
          maxLength: 255,
          description: 'A descriptive name for the webhook subscription.',
          examples: ['Production webhook'],
        }),
        url: Type.String({
          format: 'uri',
          maxLength: 1024,
          description:
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          examples: ['https://example.com/webhooks/outline'],
        }),
        secret: Type.Optional(
          Type.Union([
            Type.String({
              description: 'An optional secret used to sign webhook requests.',
              examples: ['ol_whs_1234567890abcdef'],
            }),
            Type.Null(),
          ]),
        ),
        events: Type.Array(Type.String(), {
          description:
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          examples: [['documents.create', 'documents.update']],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
