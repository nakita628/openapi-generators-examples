import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DateFilterSchema, MetadataSchema, AdrIdSchema, AddressEditableSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    sValidator('json', AddressEditableSchema),
    sValidator('form', AddressEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/addresses/:adr_id', sValidator('param', type({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:adr_id', sValidator('param', type({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
