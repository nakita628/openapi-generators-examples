import { t, type UnwrapSchema } from 'elysia'
import {
  UpdateCloudFormationCollectionFilterSchema,
  UpdateTagCollectionFiltersSchema,
} from '../../components/schemas'

export const ResourceCollectionsModel = {
  GetResourceCollectionParams: t.Object({
    ResourceCollectionType: t.UnionEnum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS'], {
      default: undefined,
    }),
  }),
  GetResourceCollectionQuery: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
  }),
  GetResourceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceCollectionBody: t.Object({
    Action: t.UnionEnum(['ADD', 'REMOVE'], {
      description:
        ' Specifies if the resource collection in the request is added or deleted to the resource collection. ',
      default: undefined,
    }),
    ResourceCollection: t.Object(
      {
        CloudFormation: t.Optional(
          t.Intersect([UpdateCloudFormationCollectionFilterSchema, t.Unknown()]),
        ),
        Tags: t.Optional(t.Intersect([UpdateTagCollectionFiltersSchema, t.Unknown()])),
      },
      {
        description:
          ' Contains information used to update a collection of Amazon Web Services resources. ',
      },
    ),
  }),
} as const

export type ResourceCollectionsModel = {
  [k in keyof typeof ResourceCollectionsModel]: UnwrapSchema<(typeof ResourceCollectionsModel)[k]>
}
