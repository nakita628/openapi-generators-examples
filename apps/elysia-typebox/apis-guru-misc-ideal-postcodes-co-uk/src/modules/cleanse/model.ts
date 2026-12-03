import { t, type UnwrapSchema } from 'elysia'

export const CleanseModel = {
  AddressCleanseQuery: t.Object({
    api_key: t.Optional(
      t.String({
        example: 'ak_test',
        title: 'API Key',
        description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
      }),
    ),
  }),
  AddressCleanseBody: t.Object({
    query: t.String({
      example: '10 Downing Street, London, SW2A 2BN',
      description: 'Freeform address input to cleanse\n',
    }),
  }),
} as const

export type CleanseModel = {
  [k in keyof typeof CleanseModel]: UnwrapSchema<(typeof CleanseModel)[k]>
}
