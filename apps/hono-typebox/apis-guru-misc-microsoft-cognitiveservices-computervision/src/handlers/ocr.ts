import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ImageUrlSchema } from '../components'

export const ocrHandler = new Hono().post(
  '/ocr',
  tbValidator(
    'query',
    Type.Object({
      detectOrientation: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'true',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      language: Type.Optional(
        Type.Union(
          [
            Type.Literal('unk'),
            Type.Literal('zh-Hans'),
            Type.Literal('zh-Hant'),
            Type.Literal('cs'),
            Type.Literal('da'),
            Type.Literal('nl'),
            Type.Literal('en'),
            Type.Literal('fi'),
            Type.Literal('fr'),
            Type.Literal('de'),
            Type.Literal('el'),
            Type.Literal('hu'),
            Type.Literal('it'),
            Type.Literal('ja'),
            Type.Literal('ko'),
            Type.Literal('nb'),
            Type.Literal('pl'),
            Type.Literal('pt'),
            Type.Literal('ru'),
            Type.Literal('es'),
            Type.Literal('sv'),
            Type.Literal('tr'),
            Type.Literal('ar'),
            Type.Literal('ro'),
            Type.Literal('sr-Cyrl'),
            Type.Literal('sr-Latn'),
            Type.Literal('sk'),
          ],
          { default: 'unk' },
        ),
      ),
    }),
  ),
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
