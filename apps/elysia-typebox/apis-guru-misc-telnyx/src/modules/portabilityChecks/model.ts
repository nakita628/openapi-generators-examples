import { t, type UnwrapSchema } from 'elysia'
import { PortabilityCheckDetailsSchema } from '../../components/schemas'

export const PortabilityChecksModel = {
  postPortabilityCheckBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(t.String(), {
        example: ['+13035550000', '+13035550001', '+13035550002'],
        description: 'The list of +E.164 formatted phone numbers to check for portability',
      }),
    ),
  }),
  postPortabilityCheckResponse201: t.Object({
    data: t.Optional(t.Array(PortabilityCheckDetailsSchema)),
  }),
} as const

export type PortabilityChecksModel = {
  [k in keyof typeof PortabilityChecksModel]: UnwrapSchema<(typeof PortabilityChecksModel)[k]>
}
