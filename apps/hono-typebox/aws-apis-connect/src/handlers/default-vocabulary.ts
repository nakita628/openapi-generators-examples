import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const defaultVocabularyHandler = new Hono().put(
  '/default-vocabulary/:InstanceId/:LanguageCode',
  tbValidator(
    'param',
    Type.Object({
      InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      LanguageCode: Type.Union([
        Type.Literal('ar-AE'),
        Type.Literal('de-CH'),
        Type.Literal('de-DE'),
        Type.Literal('en-AB'),
        Type.Literal('en-AU'),
        Type.Literal('en-GB'),
        Type.Literal('en-IE'),
        Type.Literal('en-IN'),
        Type.Literal('en-US'),
        Type.Literal('en-WL'),
        Type.Literal('es-ES'),
        Type.Literal('es-US'),
        Type.Literal('fr-CA'),
        Type.Literal('fr-FR'),
        Type.Literal('hi-IN'),
        Type.Literal('it-IT'),
        Type.Literal('ja-JP'),
        Type.Literal('ko-KR'),
        Type.Literal('pt-BR'),
        Type.Literal('pt-PT'),
        Type.Literal('zh-CN'),
        Type.Literal('en-NZ'),
        Type.Literal('en-ZA'),
      ]),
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
      VocabularyId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description:
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
