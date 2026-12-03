import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        country: z.enum(['CA', 'US', 'UK']).meta({ examples: ['US'] }),
        state: z
          .enum([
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
          ])
          .exactOptional(),
        province: z
          .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
          .exactOptional(),
        city: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/fax_line/create', sValidator('json', FaxLineCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line',
    sValidator('query', z.object({ number: z.string().meta({ examples: ['123-123-1234'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fax_line', sValidator('json', FaxLineDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fax_line/list',
    sValidator(
      'query',
      z.object({
        account_id: z
          .string()
          .meta({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ examples: [20] })
          .exactOptional(),
        show_team_lines: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/fax_line/remove_user', sValidator('json', FaxLineRemoveUserRequestSchema), (c) => { throw new Error('Not implemented') })
