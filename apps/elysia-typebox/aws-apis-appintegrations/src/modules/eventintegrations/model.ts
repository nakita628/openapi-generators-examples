import { t, type UnwrapSchema } from 'elysia'
import { SourceSchema, TagValueSchema } from '../../components/schemas'

export const EventintegrationsModel = {
  ListEventIntegrationsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListEventIntegrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEventIntegrationBody: t.Object({
    Name: t.String({
      pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the event integration.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 1000,
        description: 'The description of the event integration.',
      }),
    ),
    EventFilter: t.Object(
      { Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])) },
      { description: 'The event filter.' },
    ),
    EventBridgeBus: t.String({
      pattern: '^[a-zA-Z0-9\\/\\._\\-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The EventBridge bus.',
    }),
    ClientToken: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 2048,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  GetEventIntegrationParams: t.Object({
    Name: t.String({ pattern: '^[a-zA-Z0-9\\/\\._\\-]+$', minLength: 1, maxLength: 255 }),
  }),
  GetEventIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteEventIntegrationParams: t.Object({
    Name: t.String({ pattern: '^[a-zA-Z0-9\\/\\._\\-]+$', minLength: 1, maxLength: 255 }),
  }),
  DeleteEventIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventIntegrationParams: t.Object({
    Name: t.String({ pattern: '^[a-zA-Z0-9\\/\\._\\-]+$', minLength: 1, maxLength: 255 }),
  }),
  UpdateEventIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventIntegrationBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 1,
        maxLength: 1000,
        description: 'The description of the event inegration.',
      }),
    ),
  }),
  ListEventIntegrationAssociationsParams: t.Object({
    Name: t.String({ pattern: '^[a-zA-Z0-9\\/\\._\\-]+$', minLength: 1, maxLength: 255 }),
  }),
  ListEventIntegrationAssociationsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListEventIntegrationAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type EventintegrationsModel = {
  [k in keyof typeof EventintegrationsModel]: UnwrapSchema<(typeof EventintegrationsModel)[k]>
}
