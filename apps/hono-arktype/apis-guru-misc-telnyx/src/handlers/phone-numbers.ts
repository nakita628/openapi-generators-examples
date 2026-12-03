import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PhoneNumberEnableEmergencyRequestSchema,
  PhoneNumbersJobDeletePhoneNumbersRequestSchema,
  PhoneNumbersJobUpdateEmergencySettingsRequestSchema,
  PhoneNumbersJobUpdatePhoneNumbersRequestSchema,
  UpdatePhoneNumberMessagingSettingsRequestSchema,
  UpdatePhoneNumberRequestSchema,
  UpdatePhoneNumberVoiceSettingsRequestSchema,
} from '../components'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone_numbers',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': 'string',
        'filter[phone_number]?': 'string',
        'filter[status]?':
          "'purchase_pending' | 'purchase_failed' | 'port_pending' | 'active' | 'deleted' | 'port_failed' | 'emergency_only' | 'ported_out' | 'port_out_pending'",
        'filter[voice.connection_name][contains]?': 'string',
        'filter[voice.connection_name][starts_with]?': 'string',
        'filter[voice.connection_name][ends_with]?': 'string',
        'filter[voice.connection_name][eq]?': 'string',
        'filter[usage_payment_method]?': "'pay-per-minute' | 'channel'",
        'filter[billing_group_id]?': 'string',
        'filter[emergency_address_id]?': 'string',
        'filter[customer_reference]?': 'string',
        'sort?': "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/csv_downloads',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/phone_numbers/csv_downloads', (c) => { throw new Error('Not implemented') })
  .get('/phone_numbers/csv_downloads/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/phone_numbers/inbound_channels', (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/inbound_channels',
    sValidator(
      'json',
      type({
        channels: type('number.integer').describe(
          'The new number of concurrent channels for the account',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/jobs',
    sValidator(
      'query',
      type({
        'filter[type]?': type(
          "'update_emergency_settings' | 'delete_phone_numbers' | 'update_phone_numbers'",
        ).describe('Identifies the type of the background job.'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': "'created_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/delete_phone_numbers',
    sValidator('json', PhoneNumbersJobDeletePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_emergency_settings',
    sValidator('json', PhoneNumbersJobUpdateEmergencySettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/jobs/update_phone_numbers',
    sValidator('json', PhoneNumbersJobUpdatePhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/jobs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/phone_numbers/messaging',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_numbers/voice',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[phone_number]?': 'string',
        'filter[connection_name][contains]?': 'string',
        'filter[customer_reference]?': 'string',
        'filter[usage_payment_method]?': "'pay-per-minute' | 'channel'",
        'sort?': "'purchased_at' | 'phone_number' | 'connection_name' | 'usage_payment_method'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/phone_numbers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdatePhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_numbers/:id/actions/enable_emergency',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PhoneNumberEnableEmergencyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/:id/messaging', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/:id/messaging',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdatePhoneNumberMessagingSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_numbers/:id/voice', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/phone_numbers/:id/voice',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdatePhoneNumberVoiceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
