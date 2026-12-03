import { t, type UnwrapSchema } from 'elysia'
import { BatchGetRecordIdentifierSchema } from '../../components/schemas'

export const BatchgetrecordModel = {
  BatchGetRecordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetRecordBody: t.Object({
    Identifiers: t.Array(BatchGetRecordIdentifierSchema, {
      minItems: 1,
      maxItems: 10,
      description:
        'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
    }),
  }),
} as const

export type BatchgetrecordModel = {
  [k in keyof typeof BatchgetrecordModel]: UnwrapSchema<(typeof BatchgetrecordModel)[k]>
}
