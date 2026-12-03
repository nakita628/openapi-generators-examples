import { t, type UnwrapSchema } from 'elysia'
import { NonEmptyStringSchema } from '../../components/schemas'

export const ActiontargetsModel = {
  CreateActionTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateActionTargetBody: t.Object({
    Name: t.String({
      pattern: '.*\\S.*',
      description: 'The name of the custom action target. Can contain up to 20 characters.',
    }),
    Description: t.String({
      pattern: '.*\\S.*',
      description: 'The description for the custom action target.',
    }),
    Id: t.String({
      pattern: '.*\\S.*',
      description:
        'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
    }),
  }),
  DeleteActionTargetParams: t.Object({ ActionTargetArn: t.String({ pattern: '.*\\S.*' }) }),
  DeleteActionTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateActionTargetParams: t.Object({ ActionTargetArn: t.String({ pattern: '.*\\S.*' }) }),
  UpdateActionTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateActionTargetBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        description: 'The updated name of the custom action target.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        description: 'The updated description for the custom action target.',
      }),
    ),
  }),
  DescribeActionTargetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeActionTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeActionTargetsBody: t.Object({
    ActionTargetArns: t.Optional(
      t.Array(NonEmptyStringSchema, {
        description:
          'A list of custom action target ARNs for the custom action targets to retrieve.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return.',
      }),
    ),
  }),
} as const

export type ActiontargetsModel = {
  [k in keyof typeof ActiontargetsModel]: UnwrapSchema<(typeof ActiontargetsModel)[k]>
}
