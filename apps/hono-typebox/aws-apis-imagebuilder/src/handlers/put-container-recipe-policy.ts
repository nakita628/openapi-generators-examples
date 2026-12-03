import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const putContainerRecipePolicyHandler = new Hono().put(
  '/PutContainerRecipePolicy',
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
      containerRecipeArn: Type.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe/[a-z0-9-_]+/[0-9]+\\.[0-9]+\\.[0-9]+$',
        description:
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
      }),
      policy: Type.String({
        minLength: 1,
        maxLength: 30000,
        description: 'The policy to apply to the container recipe.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
