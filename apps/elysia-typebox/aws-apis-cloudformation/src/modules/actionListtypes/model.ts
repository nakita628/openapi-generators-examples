import { t, type UnwrapSchema } from 'elysia'
import { CategorySchema, PublisherIdSchema, TypeNamePrefixSchema } from '../../components/schemas'

export const ActionListtypesModel = {
  GET_ListTypesQuery: t.Object({
    Visibility: t.Optional(t.UnionEnum(['PUBLIC', 'PRIVATE'], { default: undefined })),
    ProvisioningType: t.Optional(
      t.UnionEnum(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE'], { default: undefined }),
    ),
    DeprecatedStatus: t.Optional(t.UnionEnum(['LIVE', 'DEPRECATED'], { default: undefined })),
    Type: t.Optional(t.UnionEnum(['RESOURCE', 'MODULE', 'HOOK'], { default: undefined })),
    Filters: t.Optional(
      t.ObjectString(
        {
          Category: t.Optional(t.Intersect([CategorySchema, t.Unknown()])),
          PublisherId: t.Optional(t.Intersect([PublisherIdSchema, t.Unknown()])),
          TypeNamePrefix: t.Optional(t.Intersect([TypeNamePrefixSchema, t.Unknown()])),
        },
        { description: 'Filter criteria to use in determining which extensions to return.' },
      ),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ListTypes'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ListTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListTypesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListTypes'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ListTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListtypesModel = {
  [k in keyof typeof ActionListtypesModel]: UnwrapSchema<(typeof ActionListtypesModel)[k]>
}
