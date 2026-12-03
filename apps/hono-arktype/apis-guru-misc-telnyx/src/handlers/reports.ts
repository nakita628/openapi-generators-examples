import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MdrPostDetailReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports/batch_mdr_reports',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/batch_mdr_reports',
    sValidator('json', MdrPostDetailReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reports/batch_mdr_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/reports/batch_mdr_reports/:id', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/cdr_usage_reports/sync',
    sValidator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'CONNECTION' | 'TAG' | 'BILLING_GROUP'",
        product_breakdown:
          "'NO_BREAKDOWN' | 'DID_VS_TOLL_FREE' | 'COUNTRY' | 'DID_VS_TOLL_FREE_PER_COUNTRY'",
        'connections?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdr_usage_reports',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/mdr_usage_reports', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/mdr_usage_reports/sync',
    sValidator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        aggregation_type: "'NO_AGGREGATION' | 'PROFILE' | 'TAGS'",
        'profiles?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reports/mdr_usage_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/reports/mdr_usage_reports/:id', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/mdrs',
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('Message uuid'),
        'direction?': type("'INBOUND' | 'OUTBOUND'").describe('Direction (inbound or outbound)'),
        'profile?': type('string').describe('Name of the profile'),
        'cld?': type('string').describe('Destination number'),
        'cli?': type('string').describe('Origination number'),
        'status?': type(
          "'GW_TIMEOUT' | 'DELIVERED' | 'DLR_UNCONFIRMED' | 'DLR_TIMEOUT' | 'RECEIVED' | 'GW_REJECT' | 'FAILED'",
        ).describe('Message status'),
        'message_type?': type("'SMS' | 'MMS'").describe('Type of message'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/wdrs',
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'id?': type('string').describe('WDR uuid'),
        'mcc?': type('string').describe('Mobile country code'),
        'mnc?': type('string').describe('Mobile network code'),
        'imsi?': type('string').describe('International mobile subscriber identity'),
        'sim_group_name?': type('string').describe('Sim group name'),
        'sim_group_id?': type('string').describe('Sim group unique identifier'),
        'sim_card_id?': type('string').describe('Sim card unique identifier'),
        'phone_number?': type('string').describe('Phone number'),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "Field used to order the data. If no field is specified, default value is 'created_at'",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
