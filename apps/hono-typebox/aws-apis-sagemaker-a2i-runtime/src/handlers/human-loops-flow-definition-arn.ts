import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const humanLoopsFlowDefinitionArnHandler = new Hono().get(
  '/human-loops#FlowDefinitionArn',
  tbValidator(
    'query',
    Type.Object({
      CreationTimeAfter: Type.Optional(Type.String({ format: 'date-time' })),
      CreationTimeBefore: Type.Optional(Type.String({ format: 'date-time' })),
      FlowDefinitionArn: Type.String({
        pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
        maxLength: 1024,
      }),
      SortOrder: Type.Optional(Type.Union([Type.Literal('Ascending'), Type.Literal('Descending')])),
      NextToken: Type.Optional(Type.String({ pattern: '.*', maxLength: 8192 })),
      MaxResults: Type.Optional(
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
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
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
