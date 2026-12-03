import { t, type UnwrapSchema } from 'elysia'
import { StateNameSchema, StatesSchema, TagSchema } from '../../components/schemas'

export const DetectorModelsModel = {
  ListDetectorModelsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDetectorModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDetectorModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDetectorModelBody: t.Object({
    detectorModelName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the detector model.',
    }),
    detectorModelDefinition: t.Object(
      {
        states: t.Optional(t.Intersect([StatesSchema, t.Unknown()])),
        initialStateName: t.Optional(t.Intersect([StateNameSchema, t.Unknown()])),
      },
      { description: 'Information that defines how a detector operates.' },
    ),
    detectorModelDescription: t.Optional(
      t.String({ maxLength: 128, description: 'A brief description of the detector model.' }),
    ),
    key: t.Optional(
      t.String({
        pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
        minLength: 1,
        maxLength: 128,
        description:
          'The input attribute key used to identify a device or system to create a detector (an instance of the detector model) and then to route each input received to the appropriate detector (instance). This parameter uses a JSON-path expression in the message payload of each input to specify the attribute-value pair that is used to identify the device associated with the input.',
      }),
    ),
    roleArn: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata that can be used to manage the detector model.',
      }),
    ),
    evaluationMethod: t.Optional(
      t.UnionEnum(['BATCH', 'SERIAL'], {
        description:
          'Information about the order in which events are evaluated and how actions are executed. ',
        default: undefined,
      }),
    ),
  }),
  DescribeDetectorModelParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeDetectorModelQuery: t.Object({
    version: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  DescribeDetectorModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDetectorModelParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  UpdateDetectorModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDetectorModelBody: t.Object({
    detectorModelDefinition: t.Object(
      {
        states: t.Optional(t.Intersect([StatesSchema, t.Unknown()])),
        initialStateName: t.Optional(t.Intersect([StateNameSchema, t.Unknown()])),
      },
      { description: 'Information that defines how a detector operates.' },
    ),
    detectorModelDescription: t.Optional(
      t.String({ maxLength: 128, description: 'A brief description of the detector model.' }),
    ),
    roleArn: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The ARN of the role that grants permission to AWS IoT Events to perform its operations.',
    }),
    evaluationMethod: t.Optional(
      t.UnionEnum(['BATCH', 'SERIAL'], {
        description:
          'Information about the order in which events are evaluated and how actions are executed. ',
        default: undefined,
      }),
    ),
  }),
  DeleteDetectorModelParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DeleteDetectorModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDetectorModelVersionsParams: t.Object({
    detectorModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  ListDetectorModelVersionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDetectorModelVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DetectorModelsModel = {
  [k in keyof typeof DetectorModelsModel]: UnwrapSchema<(typeof DetectorModelsModel)[k]>
}
