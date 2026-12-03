import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, DistributionSchema } from '../components'

export const createDistributionConfigurationHandler = new Hono().put(
  '/CreateDistributionConfiguration',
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
      name: Type.String({
        pattern: '^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$',
        description: 'The name of the distribution configuration.',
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
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 1,
          maxProperties: 50,
          description: 'The tags of the distribution configuration.',
        }),
      ),
      clientToken: Type.String({
        minLength: 1,
        maxLength: 36,
        description: 'The idempotency token of the distribution configuration.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
