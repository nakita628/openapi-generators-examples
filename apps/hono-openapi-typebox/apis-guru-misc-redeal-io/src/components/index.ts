import { Type, type Static } from 'typebox'

export const EventRecordSchema = Type.Object(
  {
    agent: Type.String({
      examples: [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 14_4_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Mobile/15E148 Safari/604.1',
      ],
    }),
    browsertype: Type.String({ examples: ['Chrome'] }),
    channel: Type.String({ examples: ['Whatsapp'] }),
    click: Type.String({ examples: ['Minimize'] }),
    clicks: Type.Integer({ examples: [1] }),
    code: Type.String({ examples: [null] }),
    company: Type.String({ examples: ['a89d82faf093c43c9c28659d'] }),
    contact: Type.String({ examples: ['MailChimp'] }),
    cost: Type.Number({ examples: [1.1] }),
    costcurrency: Type.String({ examples: ['EUR'] }),
    currency: Type.String({ examples: ['EUR'] }),
    deal: Type.String({ examples: ['afe76fe60defa9000288e4ff'] }),
    'deal name': Type.String({ examples: ['My deal'] }),
    delay: Type.Integer({ examples: [473] }),
    denyreason: Type.String({ examples: ['Deal is expired'] }),
    device: Type.String({ examples: ['a75984d7a1d1a4379'] }),
    devicetype: Type.String({ examples: ['Mobile'] }),
    email: Type.String({ examples: ['a89d82faf093c43c9c28659d'] }),
    emailaddrsha256: Type.String({
      examples: ['cc63f389e0957aeacc9db39b8a0c2e7792aae3eb76af8909d30d9eab1f7309ac'],
    }),
    flow: Type.String({ examples: ['afe76fe60defa9000288e4ff'] }),
    flowstep: Type.String({ examples: ['FriendImpression'] }),
    flowtype: Type.String({ examples: ['Start'] }),
    impression: Type.String({ examples: ['Widget'] }),
    ip: Type.String({ examples: ['0.0.0.0'] }),
    latitude: Type.String({ examples: [51.4353] }),
    longitude: Type.String({ examples: [-0.3096] }),
    optin: Type.String({ examples: ['Redeal'] }),
    os: Type.String({ examples: ['iOS'] }),
    resolution: Type.String({ examples: ['360x760'] }),
    revenue: Type.Number({ examples: [10.5] }),
    role: Type.String({ examples: ['Ambassador'] }),
    session: Type.String({ examples: ['a909d7aff093c4423ccee7cc'] }),
    site: Type.String({ examples: ['a909d7aff093c4423ccee7cc'] }),
    'site name': Type.String({ examples: ['My site'] }),
    timestamp: Type.String({ format: 'date-time', examples: ['2016-08-29T09:12:33.001Z'] }),
    total: Type.Number({ examples: [12.6] }),
    user: Type.String({ examples: ['a909d7aff093c4423ccee7cc'] }),
    userlanguage: Type.String({ examples: ['de-DE'] }),
  },
  { ref: 'EventRecord' },
)

export type EventRecord = Static<typeof EventRecordSchema>
