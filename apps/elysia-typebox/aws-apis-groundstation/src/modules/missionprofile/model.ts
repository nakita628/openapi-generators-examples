import { t, type UnwrapSchema } from 'elysia'
import {
  DataflowEdgeSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  StringSchema,
} from '../../components/schemas'

export const MissionprofileModel = {
  ListMissionProfilesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
  }),
  ListMissionProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMissionProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMissionProfileBody: t.Object({
    contactPostPassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 21600,
        description:
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      }),
    ),
    contactPrePassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 21600,
        description:
          'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
      }),
    ),
    dataflowEdges: t.Array(DataflowEdgeSchema, {
      minItems: 0,
      maxItems: 500,
      description:
        'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
    }),
    minimumViableContactDurationSeconds: t.Integer({
      minimum: 1,
      maximum: 21600,
      description:
        'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
    }),
    name: t.String({
      pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
      minLength: 1,
      maxLength: 256,
      description: 'Name of a mission profile.',
    }),
    streamsKmsKey: t.Optional(
      t.Object(
        {
          kmsAliasArn: t.Optional(t.Intersect([KeyAliasArnSchema, t.Unknown()])),
          kmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
        },
        { description: 'AWS Key Management Service (KMS) Key.' },
      ),
    ),
    streamsKmsRole: t.Optional(
      t.String({ description: 'Role to use for encrypting streams with KMS key.' }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Tags assigned to a mission profile.' }),
    ),
    trackingConfigArn: t.String({ description: 'ARN of a tracking <code>Config</code>.' }),
  }),
  GetMissionProfileParams: t.Object({
    missionProfileId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  GetMissionProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMissionProfileParams: t.Object({
    missionProfileId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdateMissionProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMissionProfileBody: t.Object({
    contactPostPassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 21600,
        description:
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      }),
    ),
    contactPrePassDurationSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 21600,
        description:
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
      }),
    ),
    dataflowEdges: t.Optional(
      t.Array(DataflowEdgeSchema, {
        minItems: 0,
        maxItems: 500,
        description:
          'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
      }),
    ),
    minimumViableContactDurationSeconds: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 21600,
        description:
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
        minLength: 1,
        maxLength: 256,
        description: 'Name of a mission profile.',
      }),
    ),
    streamsKmsKey: t.Optional(
      t.Object(
        {
          kmsAliasArn: t.Optional(t.Intersect([KeyAliasArnSchema, t.Unknown()])),
          kmsKeyArn: t.Optional(t.Intersect([KeyArnSchema, t.Unknown()])),
        },
        { description: 'AWS Key Management Service (KMS) Key.' },
      ),
    ),
    streamsKmsRole: t.Optional(
      t.String({ description: 'Role to use for encrypting streams with KMS key.' }),
    ),
    trackingConfigArn: t.Optional(
      t.String({ description: 'ARN of a tracking <code>Config</code>.' }),
    ),
  }),
  DeleteMissionProfileParams: t.Object({
    missionProfileId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteMissionProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type MissionprofileModel = {
  [k in keyof typeof MissionprofileModel]: UnwrapSchema<(typeof MissionprofileModel)[k]>
}
