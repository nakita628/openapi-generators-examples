import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthentiqIDSchema = type({
  'devtoken?': type('string').describe('device token for push messages'),
  sub: type('string').describe('UUID and public signing key'),
}).describe('Authentiq ID in JWT format, self-signed.\n')

export type AuthentiqID = typeof AuthentiqIDSchema.infer

export const ClaimsSchema = type({
  'email?': type('string').describe(''),
  'phone?': type('string').describe(''),
  scope: type('string').describe('claim scope'),
  sub: type('string').describe('UUID'),
  'type?': type('string').describe(''),
}).describe('Claim in JWT format, self- or issuer-signed. \n')

export type Claims = typeof ClaimsSchema.infer

export const ErrorSchema = type({
  'detail?': 'string',
  error: 'number.integer',
  'title?': 'string',
  'type?': type('string').describe('unique uri for this error'),
})

export type Error = typeof ErrorSchema.infer

export const PushTokenSchema = type({
  aud: type('string').describe('audience (URI)'),
  'exp?': 'number.integer',
  'iat?': 'number.integer',
  iss: type('string').describe('issuer (URI)'),
  'nbf?': 'number.integer',
  sub: type('string').describe('UUID and public signing key'),
}).describe('PushToken in JWT format, self-signed. \n')

export type PushToken = typeof PushTokenSchema.infer

export const JobIDParamsSchema = type('string')
export const PKParamsSchema = type('string')

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: AuthentiqIDSchema } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Error response',
}

export const postKeyHandler = defineHandler({
  response: {
    '~standard': type({
      'secret?': type('string').describe('revoke key'),
      'status?': type('string').describe('registered'),
    })['~standard'],
  },
})

export const deleteKeyHandler = defineHandler({
  query: {
    '~standard': type({ email: 'string', phone: 'string', 'code?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'status?': type('string').describe('pending or done') })['~standard'],
  },
})

export const getKeyPKHandler = defineHandler({
  param: { '~standard': type({ PK: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': 'string',
      'sub?': type('string').describe('base64safe encoded public signing key'),
    })['~standard'],
  },
})

export const putKeyPKHandler = defineHandler({
  param: { '~standard': type({ PK: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('confirmed') })['~standard'] },
})

export const postKeyPKHandler = defineHandler({
  param: { '~standard': type({ PK: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('confirmed') })['~standard'] },
})

export const deleteKeyPKHandler = defineHandler({
  param: { '~standard': type({ PK: 'string' })['~standard'] },
  query: { '~standard': type({ secret: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('done') })['~standard'] },
})

export const headKeyPKHandler = defineHandler({
  param: { '~standard': type({ PK: 'string' })['~standard'] },
})

export const postLoginHandler = defineHandler({
  query: { '~standard': type({ callback: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('sent') })['~standard'] },
})

export const postScopeHandler = defineHandler({
  query: {
    '~standard': type({
      'test?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'job?': type('string').describe('20-character ID'),
      'status?': type('string').describe('waiting'),
    })['~standard'],
  },
})

export const getScopeJobHandler = defineHandler({
  param: { '~standard': type({ job: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'exp?': 'number.integer',
      'field?': 'string',
      'sub?': type('string').describe('base64safe encoded public signing key'),
    })['~standard'],
  },
})

export const putScopeJobHandler = defineHandler({
  param: { '~standard': type({ job: 'string' })['~standard'] },
})

export const postScopeJobHandler = defineHandler({
  param: { '~standard': type({ job: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('confirmed') })['~standard'] },
})

export const deleteScopeJobHandler = defineHandler({
  param: { '~standard': type({ job: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': type('string').describe('done') })['~standard'] },
})

export const headScopeJobHandler = defineHandler({
  param: { '~standard': type({ job: 'string' })['~standard'] },
})
