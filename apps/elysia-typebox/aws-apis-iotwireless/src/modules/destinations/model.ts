import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const DestinationsModel = {
  ListDestinationsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDestinationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDestinationBody: t.Object({
    Name: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      maxLength: 128,
      description: 'The name of the new resource.',
    }),
    ExpressionType: t.UnionEnum(['RuleName', 'MqttTopic'], {
      description: 'The type of value in <code>Expression</code>.',
      default: undefined,
    }),
    Expression: t.String({
      maxLength: 2048,
      description: 'The rule name or topic rule to send messages to.',
    }),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    RoleArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The ARN of the IAM Role that authorizes the destination.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
  }),
  GetDestinationParams: t.Object({ Name: t.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }) }),
  GetDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDestinationParams: t.Object({
    Name: t.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }),
  }),
  DeleteDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDestinationParams: t.Object({
    Name: t.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }),
  }),
  UpdateDestinationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDestinationBody: t.Object({
    ExpressionType: t.Optional(
      t.UnionEnum(['RuleName', 'MqttTopic'], {
        description: 'The type of value in <code>Expression</code>.',
        default: undefined,
      }),
    ),
    Expression: t.Optional(
      t.String({
        maxLength: 2048,
        description: 'The new rule name or topic rule to send messages to.',
      }),
    ),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    RoleArn: t.Optional(
      t.String({
        minLength: 20,
        maxLength: 2048,
        description: 'The ARN of the IAM Role that authorizes the destination.',
      }),
    ),
  }),
} as const

export type DestinationsModel = {
  [k in keyof typeof DestinationsModel]: UnwrapSchema<(typeof DestinationsModel)[k]>
}
