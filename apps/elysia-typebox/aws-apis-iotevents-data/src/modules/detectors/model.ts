import { t, type UnwrapSchema } from 'elysia'
import { DeleteDetectorRequestSchema, UpdateDetectorRequestSchema } from '../../components/schemas'

export const DetectorsModel = {
  BatchDeleteDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteDetectorBody: t.Object({
    detectors: t.Array(DeleteDetectorRequestSchema, {
      minItems: 1,
      description: 'The list of one or more detectors to be deleted.',
    }),
  }),
  BatchUpdateDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateDetectorBody: t.Object({
    detectors: t.Array(UpdateDetectorRequestSchema, {
      minItems: 1,
      description: 'The list of detectors (instances) to update, along with the values to update.',
    }),
  }),
  DescribeDetectorParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeDetectorQuery: t.Object({
    keyValue: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9\\-_:]+$', minLength: 1, maxLength: 128 }),
    ),
  }),
  DescribeDetectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDetectorsParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  ListDetectorsQuery: t.Object({
    stateName: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDetectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DetectorsModel = {
  [k in keyof typeof DetectorsModel]: UnwrapSchema<(typeof DetectorsModel)[k]>
}
