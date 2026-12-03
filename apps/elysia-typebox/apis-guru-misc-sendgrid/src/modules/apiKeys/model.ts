import { t, type UnwrapSchema } from 'elysia'
import { ApiKeyNameIdSchema, ApiKeyNameIdScopesSchema } from '../../components/schemas'

export const ApiKeysModel = {
  GET_api_keysQuery: t.Object({ limit: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  GET_api_keysHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_api_keysResponse200: t.Object({ result: t.Optional(t.Array(ApiKeyNameIdSchema)) }),
  GET_api_keysResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  createApiKeysHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  createApiKeysBody: t.Object(
    {
      name: t.String({ description: 'The name you will use to describe this API Key.' }),
      scopes: t.Optional(
        t.Array(t.String(), {
          description: 'The individual permissions that you are giving to this API Key.',
        }),
      ),
    },
    { example: { name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] } },
  ),
  createApiKeysResponse201: t.Object({
    api_key: t.Optional(t.String()),
    api_key_id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    scopes: t.Optional(t.Array(t.String())),
  }),
  createApiKeysResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETApiKeysApiKeyIdParams: t.Object({ api_key_id: t.String() }),
  GETApiKeysApiKeyIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETApiKeysApiKeyIdResponse200: t.Object({
    result: t.Optional(t.Array(ApiKeyNameIdScopesSchema)),
  }),
  GETApiKeysApiKeyIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PUTApiKeysApiKeyIdParams: t.Object({ api_key_id: t.String() }),
  PUTApiKeysApiKeyIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PUTApiKeysApiKeyIdBody: t.Object(
    { name: t.String(), scopes: t.Optional(t.Array(t.String())) },
    { example: { name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] } },
  ),
  PUTApiKeysApiKeyIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEApiKeysApiKeyIdParams: t.Object({ api_key_id: t.String() }),
  DELETEApiKeysApiKeyIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEApiKeysApiKeyIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PATCHApiKeysApiKeyIdParams: t.Object({ api_key_id: t.String() }),
  PATCHApiKeysApiKeyIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHApiKeysApiKeyIdBody: t.Object(
    { name: t.String({ description: 'The new name of the API Key.' }) },
    { example: { name: 'A New Hope' } },
  ),
  PATCHApiKeysApiKeyIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
