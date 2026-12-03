import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FaxSendRequestSchema } from '../components'

export const faxHandler = new Hono()
  .get('/fax/:fax_id', tbValidator('param', Type.Object({ fax_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/fax/:fax_id', tbValidator('param', Type.Object({ fax_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax/files/:fax_id',
    tbValidator('param', Type.Object({ fax_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    tbValidator('json', FaxSendRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        recipient: Type.String({
          description:
            'Recipient of the fax \nCan be a phone number in E.164 format or email address',
          examples: ['recipient@example.com'],
        }),
        sender: Type.Optional(
          Type.String({
            description: 'Fax Send From Sender (used only with fax number)',
            examples: ['sender@example.com'],
          }),
        ),
        files: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          }),
        ),
        file_urls: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          }),
        ),
        test_mode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cover_page_to: Type.Optional(
          Type.String({
            description: 'Fax cover page recipient information',
            examples: ['Recipient Name'],
          }),
        ),
        cover_page_from: Type.Optional(
          Type.String({
            description: 'Fax cover page sender information',
            examples: ['Sender Name'],
          }),
        ),
        cover_page_message: Type.Optional(
          Type.String({
            description: 'Fax Cover Page Message',
            examples: ['Please find the attached documents.'],
          }),
        ),
        title: Type.Optional(Type.String({ description: 'Fax Title', examples: ['Fax Title'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
