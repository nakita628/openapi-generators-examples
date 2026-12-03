import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SendFaxRequestSchema } from '../components'

export const faxesHandler = new Hono()
  .get(
    '/faxes',
    tbValidator(
      'query',
      Type.Object({
        'filter[created_at][gte]': Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
        'filter[created_at][gt]': Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
        'filter[created_at][lte]': Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
        'filter[created_at][lt]': Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-02-02T22:25:27.521992Z'] }),
        ),
        'filter[direction][eq]': Type.Optional(Type.String({ examples: ['inbound'] })),
        'filter[from][eq]': Type.Optional(Type.String({ examples: ['+13127367276'] })),
        'page[size]': Type.Optional(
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
        'page[number]': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes',
    tbValidator('json', SendFaxRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        connection_id: Type.String({
          description: 'The connection ID to send the fax with.',
          examples: ['234423'],
        }),
        contents: Type.String({
          description: 'The file you want to upload. The maximum allowed size is 20 MB.',
        }),
        from: Type.String({
          description: 'The phone number, in E.164 format, the fax will be sent from.',
          examples: ['+13125790015'],
        }),
        quality: Type.Optional(
          Type.String({
            description: 'The quality of the fax. Can be normal, high, very_high.',
            examples: ['high'],
            default: 'high',
          }),
        ),
        store_media: Type.Optional(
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
        to: Type.String({
          description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
          examples: ['+13127367276'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/faxes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faxes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes/:id/actions/refresh',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
