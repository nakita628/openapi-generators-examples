import { t, type UnwrapSchema } from 'elysia'
import { S3ClassificationScopeExclusionUpdateSchema } from '../../components/schemas'

export const ClassificationScopesModel = {
  GetClassificationScopeParams: t.Object({ id: t.String() }),
  GetClassificationScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClassificationScopeParams: t.Object({ id: t.String() }),
  UpdateClassificationScopeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClassificationScopeBody: t.Object({
    s3: t.Optional(
      t.Object(
        {
          excludes: t.Optional(
            t.Intersect([S3ClassificationScopeExclusionUpdateSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
        },
      ),
    ),
  }),
  ListClassificationScopesQuery: t.Object({
    name: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListClassificationScopesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ClassificationScopesModel = {
  [k in keyof typeof ClassificationScopesModel]: UnwrapSchema<(typeof ClassificationScopesModel)[k]>
}
