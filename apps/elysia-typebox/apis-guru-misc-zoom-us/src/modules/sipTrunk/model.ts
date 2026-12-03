import { t, type UnwrapSchema } from 'elysia'

export const SipTrunkModel = {
  listSipTrunkNumbersResponse200: t.Object({
    phone_numbers: t.Optional(
      t.Array(
        t.Object({
          country: t.Optional(t.String({ description: 'Country ID (example: US)' })),
          number: t.Optional(t.String({ description: 'Phone number' })),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of records returned.' }),
    ),
  }),
} as const

export type SipTrunkModel = {
  [k in keyof typeof SipTrunkModel]: UnwrapSchema<(typeof SipTrunkModel)[k]>
}
