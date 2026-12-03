import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const EventRecordSchema = Schema.Struct({
  agent: Schema.String.annotate({
    jsonSchemaExamples: [
      'Mozilla/5.0 (iPhone; CPU iPhone OS 14_4_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Mobile/15E148 Safari/604.1',
    ],
  }),
  browsertype: Schema.String.annotate({ jsonSchemaExamples: ['Chrome'] }),
  channel: Schema.String.annotate({ jsonSchemaExamples: ['Whatsapp'] }),
  click: Schema.String.annotate({ jsonSchemaExamples: ['Minimize'] }),
  clicks: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  code: Schema.String.annotate({ jsonSchemaExamples: [null] }),
  company: Schema.String.annotate({ jsonSchemaExamples: ['a89d82faf093c43c9c28659d'] }),
  contact: Schema.String.annotate({ jsonSchemaExamples: ['MailChimp'] }),
  cost: Schema.Number.annotate({ jsonSchemaExamples: [1.1] }),
  costcurrency: Schema.String.annotate({ jsonSchemaExamples: ['EUR'] }),
  currency: Schema.String.annotate({ jsonSchemaExamples: ['EUR'] }),
  deal: Schema.String.annotate({ jsonSchemaExamples: ['afe76fe60defa9000288e4ff'] }),
  'deal name': Schema.String.annotate({ jsonSchemaExamples: ['My deal'] }),
  delay: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [473] }),
  denyreason: Schema.String.annotate({ jsonSchemaExamples: ['Deal is expired'] }),
  device: Schema.String.annotate({ jsonSchemaExamples: ['a75984d7a1d1a4379'] }),
  devicetype: Schema.String.annotate({ jsonSchemaExamples: ['Mobile'] }),
  email: Schema.String.annotate({ jsonSchemaExamples: ['a89d82faf093c43c9c28659d'] }),
  emailaddrsha256: Schema.String.annotate({
    jsonSchemaExamples: ['cc63f389e0957aeacc9db39b8a0c2e7792aae3eb76af8909d30d9eab1f7309ac'],
  }),
  flow: Schema.String.annotate({ jsonSchemaExamples: ['afe76fe60defa9000288e4ff'] }),
  flowstep: Schema.String.annotate({ jsonSchemaExamples: ['FriendImpression'] }),
  flowtype: Schema.String.annotate({ jsonSchemaExamples: ['Start'] }),
  impression: Schema.String.annotate({ jsonSchemaExamples: ['Widget'] }),
  ip: Schema.String.annotate({ jsonSchemaExamples: ['0.0.0.0'] }),
  latitude: Schema.String.annotate({ jsonSchemaExamples: [51.4353] }),
  longitude: Schema.String.annotate({ jsonSchemaExamples: [-0.3096] }),
  optin: Schema.String.annotate({ jsonSchemaExamples: ['Redeal'] }),
  os: Schema.String.annotate({ jsonSchemaExamples: ['iOS'] }),
  resolution: Schema.String.annotate({ jsonSchemaExamples: ['360x760'] }),
  revenue: Schema.Number.annotate({ jsonSchemaExamples: [10.5] }),
  role: Schema.String.annotate({ jsonSchemaExamples: ['Ambassador'] }),
  session: Schema.String.annotate({ jsonSchemaExamples: ['a909d7aff093c4423ccee7cc'] }),
  site: Schema.String.annotate({ jsonSchemaExamples: ['a909d7aff093c4423ccee7cc'] }),
  'site name': Schema.String.annotate({ jsonSchemaExamples: ['My site'] }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2016-08-29T09:12:33.001Z'] }),
  total: Schema.Number.annotate({ jsonSchemaExamples: [12.6] }),
  user: Schema.String.annotate({ jsonSchemaExamples: ['a909d7aff093c4423ccee7cc'] }),
  userlanguage: Schema.String.annotate({ jsonSchemaExamples: ['de-DE'] }),
})

export type EventRecord = Schema.Schema.Type<typeof EventRecordSchema>

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      deal: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['all', 'clicks', 'contacts'])),
      nexttoken: Schema.optionalKey(Schema.String),
      queryexecutionid: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventRecordSchema)),
})
