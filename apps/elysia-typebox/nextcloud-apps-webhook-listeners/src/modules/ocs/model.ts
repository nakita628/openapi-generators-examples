import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema, WebhookInfoSchema } from '../../components/schemas'

export const OcsModel = {
  webhooksIndexQuery: t.Object({
    uri: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  webhooksIndexHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  webhooksIndexResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(WebhookInfoSchema) }),
  }),
  webhooksIndexResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  webhooksIndexResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  webhooksCreateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  webhooksCreateBody: t.Object({
    httpMethod: t.String({ description: 'HTTP method to use to contact the webhook' }),
    uri: t.String({ description: 'Webhook URI endpoint' }),
    event: t.String({ description: 'Event class name to listen to' }),
    eventFilter: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), {
          description: 'Mongo filter to apply to the serialized data to decide if firing',
        }),
        t.Null(),
      ]),
    ),
    userIdFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        }),
        t.Null(),
      ]),
    ),
    headers: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Array of headers to send' }),
        t.Null(),
      ]),
    ),
    authMethod: t.Optional(
      t.Union([
        t.UnionEnum(['none', 'header'], {
          description: 'Authentication method to use',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    authData: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), { description: 'Array of data for authentication' }),
        t.Null(),
      ]),
    ),
    tokenNeeded: t.Optional(
      t.Union([
        t.Object(
          {
            user_ids: t.Optional(t.Array(t.String())),
            user_roles: t.Optional(t.Array(t.String())),
          },
          {
            description:
              'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
            default: null,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  webhooksCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: WebhookInfoSchema }),
  }),
  webhooksCreateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksCreateResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  webhooksShowParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  webhooksShowHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  webhooksShowResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: WebhookInfoSchema }),
  }),
  webhooksShowResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  webhooksShowResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  webhooksShowResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  webhooksUpdateParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  webhooksUpdateHeaders: t.Object({
    'ex-app-id': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  webhooksUpdateBody: t.Object({
    httpMethod: t.String({ description: 'HTTP method to use to contact the webhook' }),
    uri: t.String({ description: 'Webhook URI endpoint' }),
    event: t.String({ description: 'Event class name to listen to' }),
    eventFilter: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), {
          description: 'Mongo filter to apply to the serialized data to decide if firing',
        }),
        t.Null(),
      ]),
    ),
    userIdFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        }),
        t.Null(),
      ]),
    ),
    headers: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Array of headers to send' }),
        t.Null(),
      ]),
    ),
    authMethod: t.Optional(
      t.Union([
        t.UnionEnum(['none', 'header'], {
          description: 'Authentication method to use',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    authData: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), { description: 'Array of data for authentication' }),
        t.Null(),
      ]),
    ),
    tokenNeeded: t.Optional(
      t.Union([
        t.Object(
          {
            user_ids: t.Optional(t.Array(t.String())),
            user_roles: t.Optional(t.Array(t.String())),
          },
          {
            description:
              'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
            default: null,
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  webhooksUpdateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: WebhookInfoSchema }),
  }),
  webhooksUpdateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksUpdateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksUpdateResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  webhooksDestroyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  webhooksDestroyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  webhooksDestroyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  webhooksDestroyResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksDestroyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksDestroyResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  webhooksDeleteByAppIdParams: t.Object({ appid: t.String() }),
  webhooksDeleteByAppIdHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  webhooksDeleteByAppIdResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  }),
  webhooksDeleteByAppIdResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksDeleteByAppIdResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  webhooksDeleteByAppIdResponse403: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
