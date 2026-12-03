import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        country: v.pipe(v.picklist(['CA', 'US', 'UK']), v.metadata({ examples: ['US'] })),
        state: v.optional(
          v.picklist([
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
          ]),
        ),
        province: v.optional(
          v.picklist([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NT',
            'NS',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]),
        ),
        city: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fax_line/create', sValidator('json', FaxLineCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line',
    sValidator(
      'query',
      v.object({ number: v.pipe(v.string(), v.metadata({ examples: ['123-123-1234'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fax_line', sValidator('json', FaxLineDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/list',
    sValidator(
      'query',
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ examples: [20], default: 20 }),
        ),
        show_team_lines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/fax_line/remove_user', sValidator('json', FaxLineRemoveUserRequestSchema), (c) => { throw new Error('Not implemented') })
