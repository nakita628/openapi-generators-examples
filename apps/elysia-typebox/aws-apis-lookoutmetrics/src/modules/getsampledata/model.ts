import { t, type UnwrapSchema } from 'elysia'
import {
  ArnSchema,
  FileFormatDescriptorSchema,
  HistoricalDataPathListSchema,
  TemplatedPathListSchema,
} from '../../components/schemas'

export const GetsampledataModel = {
  GetSampleDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSampleDataBody: t.Object({
    S3SourceConfig: t.Optional(
      t.Object(
        {
          RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
          TemplatedPathList: t.Optional(t.Intersect([TemplatedPathListSchema, t.Unknown()])),
          HistoricalDataPathList: t.Optional(
            t.Intersect([HistoricalDataPathListSchema, t.Unknown()]),
          ),
          FileFormatDescriptor: t.Optional(FileFormatDescriptorSchema),
        },
        { description: 'Contains information about the source configuration in Amazon S3.' },
      ),
    ),
  }),
} as const

export type GetsampledataModel = {
  [k in keyof typeof GetsampledataModel]: UnwrapSchema<(typeof GetsampledataModel)[k]>
}
