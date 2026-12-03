import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StateElectionOfficeInfoPageSchema } from '../components'

export const stateElectionOfficeHandler = new Hono().get(
  '/state-election-office/',
  describeRoute({
    description:
      '\nState laws and procedures govern elections for state or local offices as well as\nhow candidates appear on election ballots.\nContact the appropriate state election office for more information.\n',
    responses: {
      default: {
        content: { 'application/json': { schema: resolver(StateElectionOfficeInfoPageSchema) } },
        description: '',
      },
    },
    tags: ['filer resources'],
  }),
  validator(
    'query',
    z.object({
      sort_null_only: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      state: z.string(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
