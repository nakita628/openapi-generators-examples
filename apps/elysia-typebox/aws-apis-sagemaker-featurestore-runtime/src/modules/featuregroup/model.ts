import { t, type UnwrapSchema } from 'elysia'
import { FeatureValueSchema, TargetStoreSchema } from '../../components/schemas'

export const FeaturegroupModel = {
  PutRecordParams: t.Object({
    FeatureGroupName: t.String({
      pattern: '^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}',
      minLength: 1,
      maxLength: 64,
    }),
  }),
  PutRecordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRecordBody: t.Object({
    Record: t.Array(FeatureValueSchema, {
      minItems: 1,
      description:
        '<p>List of FeatureValues to be inserted. This will be a full over-write. If you only want to update few of the feature values, do the following:</p> <ul> <li> <p>Use <code>GetRecord</code> to retrieve the latest record.</p> </li> <li> <p>Update the record returned from <code>GetRecord</code>. </p> </li> <li> <p>Use <code>PutRecord</code> to update feature values.</p> </li> </ul>',
    }),
    TargetStores: t.Optional(
      t.Array(TargetStoreSchema, {
        minItems: 1,
        maxItems: 2,
        description:
          "A list of stores to which you're adding the record. By default, Feature Store adds the record to all of the stores that you're using for the <code>FeatureGroup</code>.",
      }),
    ),
  }),
} as const

export type FeaturegroupModel = {
  [k in keyof typeof FeaturegroupModel]: UnwrapSchema<(typeof FeaturegroupModel)[k]>
}
