import { t, type UnwrapSchema } from 'elysia'
import { ApiKeySchema, ApiSecretSchema } from '../../components/schemas'

export const RootModel = {
  retrieveApplicationsQuery: t.Object({
    api_key: t.String(),
    api_secret: t.String(),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    page_index: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  createApplicationBody: t.Object({
    answer_method: t.Optional(
      t.String({
        example: 'GET',
        description:
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
      }),
    ),
    answer_url: t.Optional(
      t.String({
        example: 'https://example.com/webhooks/answer',
        description:
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
      }),
    ),
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    event_method: t.Optional(
      t.String({
        example: 'POST',
        description:
          'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
      }),
    ),
    event_url: t.Optional(
      t.String({
        example: 'https://example.com/webhooks/event',
        description:
          'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
      }),
    ),
    inbound_method: t.Optional(
      t.String({
        example: 'POST',
        description:
          'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
      }),
    ),
    inbound_url: t.Optional(
      t.String({
        example: 'https://example.com/webhooks/inbound',
        description:
          'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
      }),
    ),
    name: t.String({ example: 'My Application', description: 'The name of your application.' }),
    status_method: t.Optional(
      t.String({
        example: 'POST',
        description:
          'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
      }),
    ),
    status_url: t.Optional(
      t.String({
        example: 'https://example.com/webhooks/status',
        description:
          'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
      }),
    ),
    type: t.UnionEnum(['voice', 'messages'], {
      example: 'voice',
      description:
        'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
      default: undefined,
    }),
  }),
  retrieveApplicationParams: t.Object({ app_id: t.String() }),
  retrieveApplicationQuery: t.Object({ api_key: t.String(), api_secret: t.String() }),
  updateApplicationParams: t.Object({ app_id: t.String() }),
  updateApplicationBody: t.Object({
    answer_method: t.Optional(
      t.String({
        example: 'GET',
        description:
          'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
        default: 'GET',
      }),
    ),
    answer_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com/webhooks/answer',
        description:
          'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
      }),
    ),
    api_key: ApiKeySchema,
    api_secret: ApiSecretSchema,
    event_method: t.Optional(
      t.String({
        example: 'POST',
        description:
          'The HTTP method used to send event information to `event_url`. The default value is POST.',
        default: 'POST',
      }),
    ),
    event_url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com/webhooks/event',
        description:
          'Nexmo sends event information asynchronously to this URL when status changes.',
      }),
    ),
    name: t.String({ example: 'UpdatedApplication', description: 'The name of your application.' }),
    type: t.UnionEnum(['voice', 'messages'], {
      example: 'voice',
      description:
        "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
      default: undefined,
    }),
  }),
  deleteApplicationParams: t.Object({ app_id: t.String() }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
