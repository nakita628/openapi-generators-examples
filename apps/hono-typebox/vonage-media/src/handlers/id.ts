import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const idHandler = new Hono()
  .delete('/:id', (c) => { throw new Error('Not implemented') })
  .get('/:id/info', (c) => { throw new Error('Not implemented') })
  .put(
    '/:id/info',
    tbValidator(
      'form',
      Type.Object({
        description: Type.Optional(
          Type.String({
            description: 'A description of the media file.',
            examples: ['This is a very important recording. Do not delete.'],
          }),
        ),
        max_downloads_allowed: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata_primary: Type.Optional(
          Type.String({
            description: 'A string containing metadata about the media file.',
            examples: ['foo,bar'],
          }),
        ),
        metadata_secondary: Type.Optional(
          Type.String({
            description: 'A string containing further metadata about the media file.',
            examples: ['123'],
          }),
        ),
        mime_type: Type.Optional(
          Type.String({
            description: 'The MIME type of the media file.',
            examples: ['audio/vnd.wave'],
          }),
        ),
        public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        title: Type.Optional(
          Type.String({
            description: 'A string containing a title for the media file.',
            examples: ['Very important recording'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
