import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const HarvestJobsModel = {
  ListHarvestJobsQuery: t.Object({
    includeChannelId: t.Optional(t.String()),
    includeStatus: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListHarvestJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateHarvestJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateHarvestJobBody: t.Object({
    endTime: t.String({ description: 'The end of the time-window which will be harvested\n' }),
    id: t.String({
      description:
        'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
    }),
    originEndpointId: t.String({
      description:
        'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
    }),
    s3Destination: t.Object(
      {
        BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        ManifestKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        RoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'Configuration parameters for where in an S3 bucket to place the harvested content\n',
      },
    ),
    startTime: t.String({ description: 'The start of the time-window which will be harvested\n' }),
  }),
  DescribeHarvestJobParams: t.Object({ id: t.String() }),
  DescribeHarvestJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type HarvestJobsModel = {
  [k in keyof typeof HarvestJobsModel]: UnwrapSchema<(typeof HarvestJobsModel)[k]>
}
