import { t, type UnwrapSchema } from 'elysia'

export const PayoutsModel = {
  PostPayoutHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type PayoutsModel = {
  [k in keyof typeof PayoutsModel]: UnwrapSchema<(typeof PayoutsModel)[k]>
}
