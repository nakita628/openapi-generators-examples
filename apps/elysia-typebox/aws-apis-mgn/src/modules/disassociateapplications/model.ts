import { t, type UnwrapSchema } from 'elysia'
import { ApplicationIDSchema } from '../../components/schemas'

export const DisassociateapplicationsModel = {
  DisassociateApplicationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateApplicationsBody: t.Object({
    applicationIDs: t.Array(ApplicationIDSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'Application IDs list.',
    }),
    waveID: t.String({
      pattern: '^wave-[0-9a-zA-Z]{17}$',
      minLength: 22,
      maxLength: 22,
      description: 'Wave ID.',
    }),
  }),
} as const

export type DisassociateapplicationsModel = {
  [k in keyof typeof DisassociateapplicationsModel]: UnwrapSchema<
    (typeof DisassociateapplicationsModel)[k]
  >
}
