import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema, AgentStatusTypeSchema } from '../components'

export const agentStatusHandler = new Hono()
  .get(
    '/agent-status/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        AgentStatusTypes: Type.Optional(Type.Array(AgentStatusTypeSchema, { maxItems: 3 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agent-status/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({ minLength: 1, maxLength: 127, description: 'The name of the status.' }),
        Description: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 250,
            description: 'The description of the status.',
          }),
        ),
        State: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
          description: 'The state of the status.',
        }),
        DisplayOrder: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The display order of the status.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent-status/:InstanceId/:AgentStatusId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AgentStatusId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent-status/:InstanceId/:AgentStatusId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        AgentStatusId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 127,
            description: 'The name of the agent status.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 250,
            description: 'The description of the agent status.',
          }),
        ),
        State: Type.Optional(
          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
            description: 'The state of the agent status.',
          }),
        ),
        DisplayOrder: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The display order of the agent status.',
          }),
        ),
        ResetOrderNumber: Type.Optional(
          Type.Boolean({ description: 'A number indicating the reset order of the agent status.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
