import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const notesHandler = new Hono()
  .get(
    '/notes',
    tbValidator(
      'query',
      Type.Object({
        'target.id': Type.String({
          description: 'ID of the order.',
          examples: ['1172452900788-01'],
        }),
        perPage: Type.Optional(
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
        page: Type.Optional(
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
        reason: Type.Optional(Type.String({ examples: ['data-validation'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.String({
          description: 'Note description. Maximum number of characters: 2000.',
          examples: ['Order ID in the marketplace is 786-09.'],
        }),
        domain: Type.String({ description: 'Note domain.', examples: ['oms'] }),
        target: Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: 'Target ID.', examples: ['v964735bdev-01'] }),
            ),
            type: Type.Optional(Type.String({ description: 'Target type.', examples: ['order'] })),
            url: Type.Optional(
              Type.String({
                description: 'Target URL.',
                examples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              }),
            ),
          },
          { description: 'Target.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    tbValidator(
      'param',
      Type.Object({ noteId: Type.String({ description: "Note's ID.", examples: ['654321cba'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ reason: Type.Optional(Type.String({ examples: ['data-validation'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
