import { t, type UnwrapSchema } from 'elysia'
import { SourceServerIDSchema } from '../../components/schemas'

export const DisassociatesourceserversModel = {
  DisassociateSourceServersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateSourceServersBody: t.Object({
    applicationID: t.String({
      pattern: '^app-[0-9a-zA-Z]{17}$',
      minLength: 21,
      maxLength: 21,
      description: 'Application ID.',
    }),
    sourceServerIDs: t.Array(SourceServerIDSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'Source server IDs list.',
    }),
  }),
} as const

export type DisassociatesourceserversModel = {
  [k in keyof typeof DisassociatesourceserversModel]: UnwrapSchema<
    (typeof DisassociatesourceserversModel)[k]
  >
}
