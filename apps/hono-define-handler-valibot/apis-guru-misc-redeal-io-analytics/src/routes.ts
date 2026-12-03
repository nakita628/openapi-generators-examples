import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EventRecordSchema = v.object({
  agent: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 14_4_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Mobile/15E148 Safari/604.1',
      ],
    }),
  ),
  browsertype: v.pipe(v.string(), v.metadata({ examples: ['Chrome'] })),
  channel: v.pipe(v.string(), v.metadata({ examples: ['Whatsapp'] })),
  click: v.pipe(v.string(), v.metadata({ examples: ['Minimize'] })),
  clicks: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  code: v.pipe(v.string(), v.metadata({ examples: [null] })),
  company: v.pipe(v.string(), v.metadata({ examples: ['a89d82faf093c43c9c28659d'] })),
  contact: v.pipe(v.string(), v.metadata({ examples: ['MailChimp'] })),
  cost: v.pipe(v.number(), v.metadata({ examples: [1.1] })),
  costcurrency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
  currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
  deal: v.pipe(v.string(), v.metadata({ examples: ['afe76fe60defa9000288e4ff'] })),
  'deal name': v.pipe(v.string(), v.metadata({ examples: ['My deal'] })),
  delay: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [473] })),
  denyreason: v.pipe(v.string(), v.metadata({ examples: ['Deal is expired'] })),
  device: v.pipe(v.string(), v.metadata({ examples: ['a75984d7a1d1a4379'] })),
  devicetype: v.pipe(v.string(), v.metadata({ examples: ['Mobile'] })),
  email: v.pipe(v.string(), v.metadata({ examples: ['a89d82faf093c43c9c28659d'] })),
  emailaddrsha256: v.pipe(
    v.string(),
    v.metadata({ examples: ['cc63f389e0957aeacc9db39b8a0c2e7792aae3eb76af8909d30d9eab1f7309ac'] }),
  ),
  flow: v.pipe(v.string(), v.metadata({ examples: ['afe76fe60defa9000288e4ff'] })),
  flowstep: v.pipe(v.string(), v.metadata({ examples: ['FriendImpression'] })),
  flowtype: v.pipe(v.string(), v.metadata({ examples: ['Start'] })),
  impression: v.pipe(v.string(), v.metadata({ examples: ['Widget'] })),
  ip: v.pipe(v.string(), v.metadata({ examples: ['0.0.0.0'] })),
  latitude: v.pipe(v.string(), v.metadata({ examples: [51.4353] })),
  longitude: v.pipe(v.string(), v.metadata({ examples: [-0.3096] })),
  optin: v.pipe(v.string(), v.metadata({ examples: ['Redeal'] })),
  os: v.pipe(v.string(), v.metadata({ examples: ['iOS'] })),
  resolution: v.pipe(v.string(), v.metadata({ examples: ['360x760'] })),
  revenue: v.pipe(v.number(), v.metadata({ examples: [10.5] })),
  role: v.pipe(v.string(), v.metadata({ examples: ['Ambassador'] })),
  session: v.pipe(v.string(), v.metadata({ examples: ['a909d7aff093c4423ccee7cc'] })),
  site: v.pipe(v.string(), v.metadata({ examples: ['a909d7aff093c4423ccee7cc'] })),
  'site name': v.pipe(v.string(), v.metadata({ examples: ['My site'] })),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2016-08-29T09:12:33.001Z'] }),
  ),
  total: v.pipe(v.number(), v.metadata({ examples: [12.6] })),
  user: v.pipe(v.string(), v.metadata({ examples: ['a909d7aff093c4423ccee7cc'] })),
  userlanguage: v.pipe(v.string(), v.metadata({ examples: ['de-DE'] })),
})

export type EventRecord = v.InferOutput<typeof EventRecordSchema>

export const getEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      company: v.string(),
      site: v.string(),
      deal: v.string(),
      type: v.picklist(['all', 'clicks', 'contacts']),
      nexttoken: v.string(),
      queryexecutionid: v.string(),
    }),
  ),
  response: v.array(EventRecordSchema),
})
