import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const exportsHandler = new Hono().get(
  '/exports/#name&version&resourceType&exportType',
  tbValidator(
    'query',
    Type.Object({
      name: Type.String({ pattern: '[a-zA-Z_]+', minLength: 1, maxLength: 100 }),
      version: Type.String({ pattern: '[0-9]+', minLength: 1, maxLength: 64 }),
      resourceType: Type.Union([
        Type.Literal('BOT'),
        Type.Literal('INTENT'),
        Type.Literal('SLOT_TYPE'),
      ]),
      exportType: Type.Union([Type.Literal('ALEXA_SKILLS_KIT'), Type.Literal('LEX')]),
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
