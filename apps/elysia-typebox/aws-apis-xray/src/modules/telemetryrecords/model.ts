import { t, type UnwrapSchema } from 'elysia'
import { TelemetryRecordSchema } from '../../components/schemas'

export const TelemetryrecordsModel = {
  PutTelemetryRecordsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutTelemetryRecordsBody: t.Object({
    TelemetryRecords: t.Array(TelemetryRecordSchema, { description: '<p/>' }),
    EC2InstanceId: t.Optional(t.String({ maxLength: 20, description: '<p/>' })),
    Hostname: t.Optional(t.String({ maxLength: 255, description: '<p/>' })),
    ResourceARN: t.Optional(t.String({ maxLength: 500, description: '<p/>' })),
  }),
} as const

export type TelemetryrecordsModel = {
  [k in keyof typeof TelemetryrecordsModel]: UnwrapSchema<(typeof TelemetryrecordsModel)[k]>
}
