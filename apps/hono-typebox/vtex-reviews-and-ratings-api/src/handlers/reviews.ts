import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    tbValidator(
      'query',
      Type.Object({
        search_term: Type.String({ examples: ['search_term'] }),
        from: Type.String({ examples: ['0'] }),
        to: Type.String({ examples: ['3'] }),
        order_by: Type.String({ examples: [':asc'] }),
        status: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        product_id: Type.String({ examples: ['1'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', Type.Array(SaveMultipleReviewsRequestSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Optional(
        Type.Array(Type.String({ description: 'Review ID.' }), {
          description: 'Array of reviews IDs.',
          default: ['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
