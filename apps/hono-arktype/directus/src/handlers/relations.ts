import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const relationsHandler = new Hono()
  .get('/relations', (c) => { throw new Error('Not implemented') })
  .post(
    '/relations',
    sValidator(
      'json',
      type({
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
