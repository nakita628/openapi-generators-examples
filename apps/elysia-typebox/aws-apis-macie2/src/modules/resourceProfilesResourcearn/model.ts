import { t, type UnwrapSchema } from 'elysia'

export const ResourceProfilesResourcearnModel = {
  GetResourceProfileQuery: t.Object({ resourceArn: t.String() }),
  GetResourceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceProfileQuery: t.Object({ resourceArn: t.String() }),
  UpdateResourceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceProfileBody: t.Object({
    sensitivityScoreOverride: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
      }),
    ),
  }),
} as const

export type ResourceProfilesResourcearnModel = {
  [k in keyof typeof ResourceProfilesResourcearnModel]: UnwrapSchema<
    (typeof ResourceProfilesResourcearnModel)[k]
  >
}
