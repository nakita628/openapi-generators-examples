import { t, type UnwrapSchema } from 'elysia'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../../components/schemas'

export const VerificationsModel = {
  addVerificationBody: t.Union([
    AddEmailVerificationRequestSchema,
    AddSmsVerificationRequestSchema,
  ]),
  verifyParams: t.Object({ verification: t.String() }),
  verifyBody: t.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
} as const

export type VerificationsModel = {
  [k in keyof typeof VerificationsModel]: UnwrapSchema<(typeof VerificationsModel)[k]>
}
