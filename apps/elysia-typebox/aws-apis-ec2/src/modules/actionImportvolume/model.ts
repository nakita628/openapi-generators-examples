import { t, type UnwrapSchema } from 'elysia'
import {
  DiskImageFormatSchema,
  ImportManifestUrlSchema,
  LongSchema,
} from '../../components/schemas'

export const ActionImportvolumeModel = {
  GET_ImportVolumeQuery: t.Object({
    AvailabilityZone: t.String(),
    Description: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Image: t.ObjectString(
      {
        Bytes: t.Intersect([LongSchema, t.Unknown()]),
        Format: t.Intersect([DiskImageFormatSchema, t.Unknown()]),
        ImportManifestUrl: t.Intersect([ImportManifestUrlSchema, t.Unknown()]),
      },
      { description: 'Describes a disk image.' },
    ),
    Volume: t.ObjectString(
      { Size: t.Intersect([LongSchema, t.Unknown()]) },
      { description: 'Describes an EBS volume.' },
    ),
    Action: t.Literal('ImportVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportVolumeQuery: t.Object({
    Action: t.Literal('ImportVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportvolumeModel = {
  [k in keyof typeof ActionImportvolumeModel]: UnwrapSchema<(typeof ActionImportvolumeModel)[k]>
}
