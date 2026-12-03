import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SourceServerIDSchema, TagValueSchema } from '../components'

export const startCutoverHandler = new Hono().post(
  '/StartCutover',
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
      sourceServerIDs: Type.Array(SourceServerIDSchema, {
        minItems: 1,
        maxItems: 200,
        description: 'Start Cutover by Source Server IDs.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, { description: 'Start Cutover by Tags.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
