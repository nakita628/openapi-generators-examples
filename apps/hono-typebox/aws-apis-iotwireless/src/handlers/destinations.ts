import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema } from '../components'

export const destinationsHandler = new Hono()
  .get(
    '/destinations',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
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
  .post(
    '/destinations',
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
        Name: Type.String({
          pattern: '[a-zA-Z0-9-_]+',
          maxLength: 128,
          description: 'The name of the new resource.',
        }),
        ExpressionType: Type.Union([Type.Literal('RuleName'), Type.Literal('MqttTopic')], {
          description: 'The type of value in <code>Expression</code>.',
        }),
        Expression: Type.String({
          maxLength: 2048,
          description: 'The rule name or topic rule to send messages to.',
        }),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        RoleArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description: 'The ARN of the IAM Role that authorizes the destination.',
        }),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/destinations/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }) }),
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
  .delete(
    '/destinations/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }) }),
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
  .patch(
    '/destinations/:Name',
    tbValidator(
      'param',
      Type.Object({ Name: Type.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 }) }),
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
        ExpressionType: Type.Optional(
          Type.Union([Type.Literal('RuleName'), Type.Literal('MqttTopic')], {
            description: 'The type of value in <code>Expression</code>.',
          }),
        ),
        Expression: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'The new rule name or topic rule to send messages to.',
          }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        RoleArn: Type.Optional(
          Type.String({
            minLength: 20,
            maxLength: 2048,
            description: 'The ARN of the IAM Role that authorizes the destination.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
