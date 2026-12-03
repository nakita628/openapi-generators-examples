import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const startImagePipelineExecutionHandler = new Hono().put(
  '/StartImagePipelineExecution',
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
      imagePipelineArn: Type.String({
        pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
      }),
      clientToken: Type.String({
        minLength: 1,
        maxLength: 36,
        description: 'The idempotency token used to make this request idempotent.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
