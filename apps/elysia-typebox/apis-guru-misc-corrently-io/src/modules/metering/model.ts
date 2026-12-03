import { t, type UnwrapSchema } from 'elysia'

export const MeteringModel = {
  meteringGetQuery: t.Object({ account: t.Optional(t.String()) }),
  meteringGetResponse200: t.Object({
    '1.8.0': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Reading as provided as input in Wh' }),
    ),
    '1.8.1': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      }),
    ),
    '1.8.2': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      }),
    ),
    _processingTime: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
      }),
    ),
    account: t.Optional(
      t.String({ description: 'Stromkonto/Metering address allocated (this is not the MELOID!)' }),
    ),
    co2_g_oekostrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      }),
    ),
    co2_g_standard: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'CO2 Emission of metered energy in a standard mix',
      }),
    ),
    credits: t.Optional(t.Unknown()),
    timeStamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'API Consensus time this reading was fully received',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time to Live for this reader. If no update is provided it gets decommissioned.',
      }),
    ),
  }),
  meteringPostBody: t.Object({
    '1.8.0': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meter Reading (prefered in Wh)' }),
    ),
    account: t.Optional(
      t.String({ description: 'Stromkonto account (address) associated with this metering.' }),
    ),
    energy: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Alias for 1.8.0' })),
    secret: t.Optional(
      t.String({
        description:
          'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
      }),
    ),
    value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Alias for 1.8.0' })),
    zip: t.Optional(t.String({ description: 'Zipcode (Postleitzahl) of metered location' })),
  }),
  meteringPostResponse200: t.Object({
    '1.8.0': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Reading as provided as input in Wh' }),
    ),
    '1.8.1': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
      }),
    ),
    '1.8.2': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
      }),
    ),
    _processingTime: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time this reading got imported into consensus (e.q. signed timestamp).',
      }),
    ),
    account: t.Optional(
      t.String({ description: 'Stromkonto/Metering address allocated (this is not the MELOID!)' }),
    ),
    co2_g_oekostrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
      }),
    ),
    co2_g_standard: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'CO2 Emission of metered energy in a standard mix',
      }),
    ),
    timeStamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'API Consensus time this reading was fully received',
      }),
    ),
  }),
} as const

export type MeteringModel = {
  [k in keyof typeof MeteringModel]: UnwrapSchema<(typeof MeteringModel)[k]>
}
