import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ContactdbSegmentsSchema, ContactdbSegmentsConditionsSchema } from '../components'

export const contactdbHandler = new Hono()
  .get(
    '/contactdb/custom_fields',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/custom_fields',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ 'name?': 'string', 'type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/custom_fields/:custom_field_id',
    sValidator(
      'param',
      type({
        custom_field_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/custom_fields/:custom_field_id',
    sValidator(
      'param',
      type({
        custom_field_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contactdb/lists', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/contactdb/lists',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('number.integer[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id',
    sValidator('param', type({ list_id: 'string' })),
    sValidator(
      'query',
      type({
        'list_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id',
    sValidator('param', type({ list_id: 'string' })),
    sValidator(
      'query',
      type({
        'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('unknown | null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/lists/:list_id',
    sValidator('param', type({ list_id: 'string' })),
    sValidator(
      'query',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ name: type('string').describe('The new name for your list. ') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id/recipients',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('number.integer[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        recipient_id: 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        recipient_id: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        recipient_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('unknown | null')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'age?': 'number.integer',
          email: type('string.email').describe('The email address of the recipient.'),
          'first_name?': type('string').describe('The first name of the recipient.'),
          'last_name?': type('string').describe('The last name of the recipient.'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/recipients',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          email: 'string.email',
          'first_name?': type('string').describe(
            'The first name of the recipient. This is one of the default custom fields.',
          ),
          'last_name?': type('string').describe(
            'The last name of the recipient. This is one of the default custom fields.',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/billable_count',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/count',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/search',
    sValidator('query', type({ '{field_name}?': 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients/search',
    sValidator(
      'json',
      type({
        conditions: 'unknown[]',
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id',
    sValidator('param', type({ recipient_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients/:recipient_id',
    sValidator('param', type({ recipient_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id/lists',
    sValidator('param', type({ recipient_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/reserved_fields',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contactdb/segments', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/contactdb/segments',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', ContactdbSegmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    sValidator(
      'query',
      type({
        segment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/segments/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    sValidator(
      'query',
      type({
        'delete_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type('unknown | null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/segments/:segment_id',
    sValidator('param', type({ segment_id: 'string' })),
    sValidator('query', type({ 'segment_id?': 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'conditions?': type(ContactdbSegmentsConditionsSchema)
          .array()
          .describe('The conditions by which this segment should be created.'),
        'list_id?': type('number').describe(
          'The list ID you would like this segment to be built from.',
        ),
        name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id/recipients',
    sValidator(
      'param',
      type({
        segment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contactdb/status', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
