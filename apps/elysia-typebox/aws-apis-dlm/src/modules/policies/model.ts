import { t, type UnwrapSchema } from 'elysia'
import {
  ActionListSchema,
  EventSourceSchema,
  ParametersSchema,
  PolicyTypeValuesSchema,
  ResourceLocationListSchema,
  ResourceTypeValuesListSchema,
  ScheduleListSchema,
  TagValueSchema,
  TargetTagListSchema,
} from '../../components/schemas'

export const PoliciesModel = {
  GetLifecyclePoliciesQuery: t.Object({
    policyIds: t.Optional(
      t.Array(t.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 })),
    ),
    state: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED', 'ERROR'], { default: undefined })),
    resourceTypes: t.Optional(
      t.Array(t.UnionEnum(['VOLUME', 'INSTANCE'], { default: undefined }), {
        minItems: 1,
        maxItems: 1,
      }),
    ),
    targetTags: t.Optional(
      t.Array(t.String({ pattern: '[\\p{all}]*', minLength: 0, maxLength: 256 }), {
        minItems: 1,
        maxItems: 50,
      }),
    ),
    tagsToAdd: t.Optional(
      t.Array(t.String({ pattern: '[\\p{all}]*', minLength: 0, maxLength: 256 }), {
        minItems: 0,
        maxItems: 50,
      }),
    ),
  }),
  GetLifecyclePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLifecyclePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLifecyclePolicyBody: t.Object({
    ExecutionRoleArn: t.String({
      pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
      minLength: 0,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
    }),
    Description: t.String({
      pattern: '[0-9A-Za-z _-]+',
      minLength: 0,
      maxLength: 500,
      description:
        'A description of the lifecycle policy. The characters ^[0-9A-Za-z _-]+$ are supported.',
    }),
    State: t.UnionEnum(['ENABLED', 'DISABLED'], {
      description: 'The desired activation state of the lifecycle policy after creation.',
      default: undefined,
    }),
    PolicyDetails: t.Object(
      {
        PolicyType: t.Optional(t.Intersect([PolicyTypeValuesSchema, t.Unknown()])),
        ResourceTypes: t.Optional(t.Intersect([ResourceTypeValuesListSchema, t.Unknown()])),
        ResourceLocations: t.Optional(t.Intersect([ResourceLocationListSchema, t.Unknown()])),
        TargetTags: t.Optional(t.Intersect([TargetTagListSchema, t.Unknown()])),
        Schedules: t.Optional(t.Intersect([ScheduleListSchema, t.Unknown()])),
        Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
        EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
        Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
      },
      {
        description:
          ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
      },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'The tags to apply to the lifecycle policy during creation.',
      }),
    ),
  }),
  GetLifecyclePolicyParams: t.Object({
    policyId: t.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
  }),
  GetLifecyclePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLifecyclePolicyParams: t.Object({
    policyId: t.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
  }),
  DeleteLifecyclePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLifecyclePolicyParams: t.Object({
    policyId: t.String({ pattern: 'policy-[A-Za-z0-9]+', minLength: 0, maxLength: 64 }),
  }),
  UpdateLifecyclePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLifecyclePolicyBody: t.Object({
    ExecutionRoleArn: t.Optional(
      t.String({
        pattern: 'arn:aws(-[a-z]{1,3}){0,2}:iam::\\d+:role/.*',
        minLength: 0,
        maxLength: 2048,
        description:
          'The Amazon Resource Name (ARN) of the IAM role used to run the operations specified by the lifecycle policy.',
      }),
    ),
    State: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description: 'The desired activation state of the lifecycle policy after creation.',
        default: undefined,
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '[0-9A-Za-z _-]+',
        minLength: 0,
        maxLength: 500,
        description: 'A description of the lifecycle policy.',
      }),
    ),
    PolicyDetails: t.Optional(
      t.Object(
        {
          PolicyType: t.Optional(t.Intersect([PolicyTypeValuesSchema, t.Unknown()])),
          ResourceTypes: t.Optional(t.Intersect([ResourceTypeValuesListSchema, t.Unknown()])),
          ResourceLocations: t.Optional(t.Intersect([ResourceLocationListSchema, t.Unknown()])),
          TargetTags: t.Optional(t.Intersect([TargetTagListSchema, t.Unknown()])),
          Schedules: t.Optional(t.Intersect([ScheduleListSchema, t.Unknown()])),
          Parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
          EventSource: t.Optional(t.Intersect([EventSourceSchema, t.Unknown()])),
          Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
        },
        {
          description:
            ' <b>[All policy types]</b> Specifies the configuration of a lifecycle policy.',
        },
      ),
    ),
  }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
