import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const WebhookInfoSchema = type({
  id: 'string',
  userId: 'string',
  httpMethod: 'string',
  uri: 'string',
  'event?': 'string',
  'eventFilter?': type({ '[string]': type({}) }),
  'userIdFilter?': 'string',
  'headers?': type({ '[string]': 'string' }),
  authMethod: 'string',
  'authData?': type({ '[string]': type({}) }),
  'tokenNeeded?': type(
    type({
      'user_ids?': type({ '[string]': 'string' }),
      'user_roles?': type({ '[string]': 'string' }),
    }),
  ).or('null'),
}).configure({ ref: 'WebhookInfo' })

export type WebhookInfo = typeof WebhookInfoSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
