import { t, type UnwrapSchema } from 'elysia'
import { AMLSchema } from '../../components/schemas'

export const AmlModel = {
  GetAmlEntryQuery: t.Object({
    firstName: t.String(),
    lastName: t.String(),
    dob: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
  GetAmlEntryHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetAmlEntryResponse200: t.Array(AMLSchema),
} as const

export type AmlModel = { [k in keyof typeof AmlModel]: UnwrapSchema<(typeof AmlModel)[k]> }
