import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FaxLineAddUserRequestSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineRemoveUserRequestSchema,
} from '../components'

export const faxLineHandler = new Hono()
  .put('/fax_line/add_user', sValidator('json', FaxLineAddUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/area_codes',
    sValidator(
      'query',
      type({
        country: "'CA' | 'US' | 'UK'",
        'state?': type.enumerated(
          'AK',
          'AL',
          'AR',
          'AZ',
          'CA',
          'CO',
          'CT',
          'DC',
          'DE',
          'FL',
          'GA',
          'HI',
          'IA',
          'ID',
          'IL',
          'IN',
          'KS',
          'KY',
          'LA',
          'MA',
          'MD',
          'ME',
          'MI',
          'MN',
          'MO',
          'MS',
          'MT',
          'NC',
          'ND',
          'NE',
          'NH',
          'NJ',
          'NM',
          'NV',
          'NY',
          'OH',
          'OK',
          'OR',
          'PA',
          'RI',
          'SC',
          'SD',
          'TN',
          'TX',
          'UT',
          'VA',
          'VT',
          'WA',
          'WI',
          'WV',
          'WY',
        ),
        'province?':
          "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
        'city?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fax_line/create', sValidator('json', FaxLineCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/fax_line', sValidator('query', type({ number: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/fax_line', sValidator('json', FaxLineDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/list',
    sValidator(
      'query',
      type({
        'account_id?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'show_team_lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/fax_line/remove_user', sValidator('json', FaxLineRemoveUserRequestSchema), (c) => { throw new Error('Not implemented') })
