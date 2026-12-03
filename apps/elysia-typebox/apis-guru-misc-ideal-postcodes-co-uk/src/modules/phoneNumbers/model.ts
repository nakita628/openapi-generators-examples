import { t, type UnwrapSchema } from 'elysia'

export const PhoneNumbersModel = {
  PhoneNumberValidationQuery: t.Object({
    api_key: t.String({
      example: 'ak_test',
      title: 'API Key',
      description: 'Your API Key. Typically beings `ak_`.\n\nAvailable from your dashboard\n',
    }),
    query: t.String(),
  }),
} as const

export type PhoneNumbersModel = {
  [k in keyof typeof PhoneNumbersModel]: UnwrapSchema<(typeof PhoneNumbersModel)[k]>
}
