import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ReplicationConfigurationTemplateIDSchema } from '../components'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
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
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Request to describe Replication Configuration template by max results.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description: 'Request to describe Replication Configuration template by next token.',
        }),
      ),
      replicationConfigurationTemplateIDs: Type.Optional(
        Type.Array(ReplicationConfigurationTemplateIDSchema, {
          minItems: 0,
          maxItems: 200,
          description: 'Request to describe Replication Configuration template by template IDs.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
