import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator('json', type({ list_name: type('string').describe('Your contact list name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:from_list_id/contacts/:contact_id/:to_list_id',
    sValidator(
      'param',
      type({
        from_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        to_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ 'list_name?': type('string').describe('Your new contact list name.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/contacts',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Your organization name.'),
        phone_number: type('string').describe('Contact phone number in E.164 format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'address_city?': type('string').describe('Contact city.'),
        'address_country?': type('string').describe(
          'Contact two-letter country code defined in ISO 3166.',
        ),
        'address_line_1?': type('string').describe('Contact address line 1.'),
        'address_line_2?': type('string').describe('Contact address line 2.'),
        'address_postal_code?': type('string').describe('Contact postal code.'),
        'address_state?': type('string').describe('Contact state.'),
        'custom_1?': type('string').describe('Contact custom 1 text.'),
        'custom_2?': type('string').describe('Contact custom 2 text.'),
        'custom_3?': type('string').describe('Contact custom 3 text.'),
        'custom_4?': type('string').describe('Contact custom 4 text.'),
        'email?': type('string').describe('Contact email.'),
        'fax_number?': type('string').describe('Contact fax number.'),
        'first_name?': type('string').describe('Contact firstname.'),
        'last_name?': type('string').describe('Contact lastname.'),
        'organization_name?': type('string').describe('Contact organization name.'),
        'phone_number?': type('string').describe('Contact phone number in E.164 format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id/contacts/:contact_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        contact_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id/export?filename=:filename',
    sValidator('param', type({ filename: 'string', list_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        field_order: type('unknown[]').describe('Your field order for your contact import file.'),
        file_url: type('string').describe('Path to your CSV import file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:list_id/import-csv-preview',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({ file_url: type('string').describe('Path to your CSV import file.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:list_id/import-fields', sValidator('param', type({ list_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lists/:list_id/remove-duplicates',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        fields: type('unknown[]').describe("List of Contact's fields to be used for checking."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id/remove-opted-out-contacts/:opt_out_list_id',
    sValidator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        opt_out_list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
