import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventRecordSchema = type({
  agent: 'string',
  browsertype: 'string',
  channel: 'string',
  click: 'string',
  clicks: 'number.integer',
  code: 'string',
  company: 'string',
  contact: 'string',
  cost: 'number',
  costcurrency: 'string',
  currency: 'string',
  deal: 'string',
  'deal name': 'string',
  delay: 'number.integer',
  denyreason: 'string',
  device: 'string',
  devicetype: 'string',
  email: 'string',
  emailaddrsha256: 'string',
  flow: 'string',
  flowstep: 'string',
  flowtype: 'string',
  impression: 'string',
  ip: 'string',
  latitude: 'string',
  longitude: 'string',
  optin: 'string',
  os: 'string',
  resolution: 'string',
  revenue: 'number',
  role: 'string',
  session: 'string',
  site: 'string',
  'site name': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  total: 'number',
  user: 'string',
  userlanguage: 'string',
})

export type EventRecord = typeof EventRecordSchema.infer

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'company?': 'string',
      'site?': 'string',
      'deal?': 'string',
      'type?': "'all' | 'clicks' | 'contacts'",
      'nexttoken?': 'string',
      'queryexecutionid?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EventRecordSchema).array()['~standard'] },
})
