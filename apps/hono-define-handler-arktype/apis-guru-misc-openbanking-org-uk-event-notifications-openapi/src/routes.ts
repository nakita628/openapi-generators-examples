import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OBEventLink1Schema = type({
  link: type('string').describe('Resource link.'),
  version: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('Resource version.'),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Resource links to other available versions of the resource.')

export type OBEventLink1 = typeof OBEventLink1Schema.infer

export const OBEventSubject1Schema = type({
  'http://openbanking.org.uk/rid': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Resource Id for the updated resource.'),
  'http://openbanking.org.uk/rlk': type(type(OBEventLink1Schema).array())
    .and(type('unknown[] >= 1'))
    .describe('Resource links to other available versions of the resource.'),
  'http://openbanking.org.uk/rty': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Resource Type for the updated resource.'),
  subject_type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Subject type for the updated resource. '),
  '+': 'reject',
}).describe('The resource-update event.')

export type OBEventSubject1 = typeof OBEventSubject1Schema.infer

export const OBEventResourceUpdate1Schema = type({
  subject: OBEventSubject1Schema,
  '+': 'reject',
}).describe('Resource-Update Event.')

export type OBEventResourceUpdate1 = typeof OBEventResourceUpdate1Schema.infer

export const OBEvent1Schema = type({
  'urn:uk:org:openbanking:events:resource-update': OBEventResourceUpdate1Schema,
  '+': 'reject',
}).describe('Events.')

export type OBEvent1 = typeof OBEvent1Schema.infer

export const OBEventNotification1Schema = type({
  aud: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Audience.'),
  events: OBEvent1Schema,
  iat: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Issued At. '),
  iss: type('string').describe('Issuer.'),
  jti: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('JWT ID.'),
  sub: type('string.url').describe('Subject'),
  toe: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('Time of Event.'),
  txn: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Transaction Identifier.'),
  '+': 'reject',
}).describe('The resource-update event.')

export type OBEventNotification1 = typeof OBEventNotification1Schema.infer

export const XFapiFinancialIdParamParamsSchema = type('string')
export const XFapiInteractionIdParamParamsSchema = type('string')

export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: {
        accounts: 'Ability to read Accounts information',
        fundsconfirmations: 'Ability to confirm funds',
        payments: 'Generic payment scope',
      },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}

export const postEventNotificationsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-fapi-financial-id': 'string', 'x-fapi-interaction-id?': 'string' })[
      '~standard'
    ],
  },
})
