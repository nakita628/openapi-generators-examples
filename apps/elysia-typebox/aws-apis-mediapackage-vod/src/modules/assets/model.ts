import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const AssetsModel = {
  ListAssetsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    packagingGroupId: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAssetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssetBody: t.Object({
    id: t.String({ description: 'The unique identifier for the Asset.' }),
    packagingGroupId: t.String({ description: 'The ID of the PackagingGroup for the Asset.' }),
    resourceId: t.Optional(
      t.String({ description: 'The resource ID to include in SPEKE key requests.' }),
    ),
    sourceArn: t.String({ description: 'ARN of the source object in S3.' }),
    sourceRoleArn: t.String({
      description: 'The IAM role ARN used to access the source S3 bucket.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A collection of tags associated with a resource',
      }),
    ),
  }),
  DescribeAssetParams: t.Object({ id: t.String() }),
  DescribeAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAssetParams: t.Object({ id: t.String() }),
  DeleteAssetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
