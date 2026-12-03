import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const AgentStatusModel = {
  ListAgentStatusesParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListAgentStatusesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    AgentStatusTypes: t.Optional(
      t.Array(t.UnionEnum(['ROUTABLE', 'CUSTOM', 'OFFLINE'], { default: undefined }), {
        maxItems: 3,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAgentStatusesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAgentStatusParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateAgentStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAgentStatusBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 127, description: 'The name of the status.' }),
    Description: t.Optional(
      t.String({ minLength: 1, maxLength: 250, description: 'The description of the status.' }),
    ),
    State: t.UnionEnum(['ENABLED', 'DISABLED'], {
      description: 'The state of the status.',
      default: undefined,
    }),
    DisplayOrder: t.Optional(
      t.Integer({ minimum: 1, maximum: 50, description: 'The display order of the status.' }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeAgentStatusParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    AgentStatusId: t.String(),
  }),
  DescribeAgentStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAgentStatusParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    AgentStatusId: t.String(),
  }),
  UpdateAgentStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAgentStatusBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 1, maxLength: 127, description: 'The name of the agent status.' }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 250,
        description: 'The description of the agent status.',
      }),
    ),
    State: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description: 'The state of the agent status.',
        default: undefined,
      }),
    ),
    DisplayOrder: t.Optional(
      t.Integer({ minimum: 1, maximum: 50, description: 'The display order of the agent status.' }),
    ),
    ResetOrderNumber: t.Optional(
      t.Boolean({ description: 'A number indicating the reset order of the agent status.' }),
    ),
  }),
} as const

export type AgentStatusModel = {
  [k in keyof typeof AgentStatusModel]: UnwrapSchema<(typeof AgentStatusModel)[k]>
}
