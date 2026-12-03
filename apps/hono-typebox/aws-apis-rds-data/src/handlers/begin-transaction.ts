import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const beginTransactionHandler = new Hono().post(
  '/BeginTransaction',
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
      resourceArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
      secretArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description: 'The name or ARN of the secret that enables access to the DB cluster.',
      }),
      database: Type.Optional(
        Type.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
      ),
      schema: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'The name of the database schema.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
