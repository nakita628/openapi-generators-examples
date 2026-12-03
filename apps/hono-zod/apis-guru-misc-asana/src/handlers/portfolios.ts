import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  PortfolioAddItemRequestSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

export const portfoliosHandler = new Hono()
  .get(
    '/portfolios',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        owner: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: PortfolioRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/portfolios/:portfolio_gid',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: PortfolioRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/portfolios/:portfolio_gid',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addCustomFieldSetting',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    sValidator('json', z.object({ data: AddCustomFieldSettingRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addItem',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: PortfolioAddItemRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addMembers',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: AddMembersRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/custom_field_settings',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/items',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/portfolio_memberships',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeCustomFieldSetting',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    sValidator('json', z.object({ data: RemoveCustomFieldSettingRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeItem',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: PortfolioRemoveItemRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeMembers',
    sValidator('param', z.object({ portfolio_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: RemoveMembersRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
