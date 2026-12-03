import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ImageTypeSchema, ItemFieldsSchema } from '../components'

export const songsHandler = new Hono().get(
  '/Songs/:id/InstantMix',
  tbValidator(
    'param',
    Type.Object({ id: Type.String({ format: 'uuid', description: 'The item id.' }) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      userId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description: 'Optional. Filter by user id, and attach user data.',
          }),
          Type.Null(),
        ]),
      ),
      limit: Type.Optional(
        Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Null(),
        ]),
      ),
      fields: Type.Optional(
        Type.Union([
          Type.Array(ItemFieldsSchema, {
            description:
              'Optional. Specify additional fields of information to return in the output.',
          }),
          Type.Null(),
        ]),
      ),
      enableImages: Type.Optional(
        Type.Union([
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          Type.Null(),
        ]),
      ),
      enableUserData: Type.Optional(
        Type.Union([
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          Type.Null(),
        ]),
      ),
      imageTypeLimit: Type.Optional(
        Type.Union([
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.Null(),
        ]),
      ),
      enableImageTypes: Type.Optional(
        Type.Union([
          Type.Array(ImageTypeSchema, {
            description: 'Optional. The image types to include in the output.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
