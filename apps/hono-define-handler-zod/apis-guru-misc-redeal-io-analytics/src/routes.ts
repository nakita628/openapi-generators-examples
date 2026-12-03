import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventRecordSchema = z.object({
  agent: z
    .string()
    .meta({
      examples: [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 14_4_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Mobile/15E148 Safari/604.1',
      ],
    }),
  browsertype: z.string().meta({ examples: ['Chrome'] }),
  channel: z.string().meta({ examples: ['Whatsapp'] }),
  click: z.string().meta({ examples: ['Minimize'] }),
  clicks: z.int().meta({ examples: [1] }),
  code: z.string().meta({ examples: [null] }),
  company: z.string().meta({ examples: ['a89d82faf093c43c9c28659d'] }),
  contact: z.string().meta({ examples: ['MailChimp'] }),
  cost: z.number().meta({ examples: [1.1] }),
  costcurrency: z.string().meta({ examples: ['EUR'] }),
  currency: z.string().meta({ examples: ['EUR'] }),
  deal: z.string().meta({ examples: ['afe76fe60defa9000288e4ff'] }),
  'deal name': z.string().meta({ examples: ['My deal'] }),
  delay: z.int().meta({ examples: [473] }),
  denyreason: z.string().meta({ examples: ['Deal is expired'] }),
  device: z.string().meta({ examples: ['a75984d7a1d1a4379'] }),
  devicetype: z.string().meta({ examples: ['Mobile'] }),
  email: z.string().meta({ examples: ['a89d82faf093c43c9c28659d'] }),
  emailaddrsha256: z
    .string()
    .meta({ examples: ['cc63f389e0957aeacc9db39b8a0c2e7792aae3eb76af8909d30d9eab1f7309ac'] }),
  flow: z.string().meta({ examples: ['afe76fe60defa9000288e4ff'] }),
  flowstep: z.string().meta({ examples: ['FriendImpression'] }),
  flowtype: z.string().meta({ examples: ['Start'] }),
  impression: z.string().meta({ examples: ['Widget'] }),
  ip: z.string().meta({ examples: ['0.0.0.0'] }),
  latitude: z.string().meta({ examples: [51.4353] }),
  longitude: z.string().meta({ examples: [-0.3096] }),
  optin: z.string().meta({ examples: ['Redeal'] }),
  os: z.string().meta({ examples: ['iOS'] }),
  resolution: z.string().meta({ examples: ['360x760'] }),
  revenue: z.number().meta({ examples: [10.5] }),
  role: z.string().meta({ examples: ['Ambassador'] }),
  session: z.string().meta({ examples: ['a909d7aff093c4423ccee7cc'] }),
  site: z.string().meta({ examples: ['a909d7aff093c4423ccee7cc'] }),
  'site name': z.string().meta({ examples: ['My site'] }),
  timestamp: z.iso.datetime({ offset: true }).meta({ examples: ['2016-08-29T09:12:33.001Z'] }),
  total: z.number().meta({ examples: [12.6] }),
  user: z.string().meta({ examples: ['a909d7aff093c4423ccee7cc'] }),
  userlanguage: z.string().meta({ examples: ['de-DE'] }),
})

export type EventRecord = z.infer<typeof EventRecordSchema>

export const getEventsHandler = defineHandler({
  query: z.object({
    company: z.string().exactOptional(),
    site: z.string().exactOptional(),
    deal: z.string().exactOptional(),
    type: z.enum(['all', 'clicks', 'contacts']).exactOptional(),
    nexttoken: z.string().exactOptional(),
    queryexecutionid: z.string().exactOptional(),
  }),
  response: z.array(EventRecordSchema),
})
