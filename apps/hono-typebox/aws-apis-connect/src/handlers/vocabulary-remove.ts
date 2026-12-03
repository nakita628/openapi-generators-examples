import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const vocabularyRemoveHandler = new Hono().post(
  '/vocabulary-remove/:InstanceId/:VocabularyId',
  tbValidator(
    'param',
    Type.Object({
      InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      VocabularyId: Type.String({ minLength: 1, maxLength: 500 }),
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
