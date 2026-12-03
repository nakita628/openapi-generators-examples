import { type } from 'arktype'

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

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
})

export type WebhookInfo = typeof WebhookInfoSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
