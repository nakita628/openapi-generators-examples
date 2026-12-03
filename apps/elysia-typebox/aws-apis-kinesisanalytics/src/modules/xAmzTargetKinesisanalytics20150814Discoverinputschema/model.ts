import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesisanalytics20150814DiscoverinputschemaModel = {
  DiscoverInputSchemaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('KinesisAnalytics_20150814.DiscoverInputSchema'),
  }),
} as const

export type XAmzTargetKinesisanalytics20150814DiscoverinputschemaModel = {
  [k in keyof typeof XAmzTargetKinesisanalytics20150814DiscoverinputschemaModel]: UnwrapSchema<
    (typeof XAmzTargetKinesisanalytics20150814DiscoverinputschemaModel)[k]
  >
}
