import { t, type UnwrapSchema } from 'elysia'

export const ActionSwapenvironmentcnamesModel = {
  GET_SwapEnvironmentCNAMEsQuery: t.Object({
    SourceEnvironmentId: t.Optional(t.String()),
    SourceEnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    DestinationEnvironmentId: t.Optional(t.String()),
    DestinationEnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    Action: t.Literal('SwapEnvironmentCNAMEs'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SwapEnvironmentCNAMEsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SwapEnvironmentCNAMEsQuery: t.Object({
    Action: t.Literal('SwapEnvironmentCNAMEs'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SwapEnvironmentCNAMEsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSwapenvironmentcnamesModel = {
  [k in keyof typeof ActionSwapenvironmentcnamesModel]: UnwrapSchema<
    (typeof ActionSwapenvironmentcnamesModel)[k]
  >
}
