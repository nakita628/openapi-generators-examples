import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DistributionSchema } from '../components'

export const updateDistributionConfigurationHandler = new Hono().put(
  '/UpdateDistributionConfiguration',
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
      distributionConfigurationArn: Type.String({
        pattern:
          '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
      }),
      description: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The description of the distribution configuration.',
        }),
      ),
      distributions: Type.Array(DistributionSchema, {
        description: 'The distributions of the distribution configuration.',
      }),
      clientToken: Type.String({
        minLength: 1,
        maxLength: 36,
        description: 'The idempotency token of the distribution configuration.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
