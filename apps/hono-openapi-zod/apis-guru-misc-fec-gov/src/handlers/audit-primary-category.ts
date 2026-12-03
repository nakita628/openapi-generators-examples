import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AuditPrimaryCategoryPageSchema } from '../components'

export const auditPrimaryCategoryHandler = new Hono().get(
  '/audit-primary-category/',
  describeRoute({
    description:
      '\nThis lists the options for the primary categories available in the /audit-search/ endpoint.\n',
    responses: {
      default: {
        content: { 'application/json': { schema: resolver(AuditPrimaryCategoryPageSchema) } },
        description: '',
      },
    },
    tags: ['audit'],
  }),
  validator(
    'query',
    z.object({
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      primary_category_name: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      primary_category_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('primary_category_name').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
