import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const PackagingGroupsModel = {
  ConfigureLogsParams: t.Object({ id: t.String() }),
  ConfigureLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ConfigureLogsBody: t.Object({
    egressAccessLogs: t.Optional(
      t.Object(
        { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Configure egress access logging.' },
      ),
    ),
  }),
  ListPackagingGroupsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPackagingGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePackagingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePackagingGroupBody: t.Object({
    authorization: t.Optional(
      t.Object(
        {
          CdnIdentifierSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'CDN Authorization credentials' },
      ),
    ),
    egressAccessLogs: t.Optional(
      t.Object(
        { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Configure egress access logging.' },
      ),
    ),
    id: t.String({ description: 'The ID of the PackagingGroup.' }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A collection of tags associated with a resource',
      }),
    ),
  }),
  DescribePackagingGroupParams: t.Object({ id: t.String() }),
  DescribePackagingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePackagingGroupParams: t.Object({ id: t.String() }),
  UpdatePackagingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePackagingGroupBody: t.Object({
    authorization: t.Optional(
      t.Object(
        {
          CdnIdentifierSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          SecretsRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'CDN Authorization credentials' },
      ),
    ),
  }),
  DeletePackagingGroupParams: t.Object({ id: t.String() }),
  DeletePackagingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PackagingGroupsModel = {
  [k in keyof typeof PackagingGroupsModel]: UnwrapSchema<(typeof PackagingGroupsModel)[k]>
}
