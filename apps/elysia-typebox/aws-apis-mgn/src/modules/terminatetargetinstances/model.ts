import { t, type UnwrapSchema } from 'elysia'
import { SourceServerIDSchema, TagValueSchema } from '../../components/schemas'

export const TerminatetargetinstancesModel = {
  TerminateTargetInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TerminateTargetInstancesBody: t.Object({
    sourceServerIDs: t.Array(SourceServerIDSchema, {
      minItems: 1,
      maxItems: 200,
      description: 'Terminate Target instance by Source Server IDs.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, { description: 'Terminate Target instance by Tags.' }),
    ),
  }),
} as const

export type TerminatetargetinstancesModel = {
  [k in keyof typeof TerminatetargetinstancesModel]: UnwrapSchema<
    (typeof TerminatetargetinstancesModel)[k]
  >
}
