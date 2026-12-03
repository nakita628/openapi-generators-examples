import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectPortfolioSettingUpdateRequestSchema } from '../components'

export const projectPortfolioSettingsHandler = new Hono()
  .get(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    sValidator('param', z.object({ project_portfolio_setting_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    sValidator('param', z.object({ project_portfolio_setting_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'])),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: ProjectPortfolioSettingUpdateRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
