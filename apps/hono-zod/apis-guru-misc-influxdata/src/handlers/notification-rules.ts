import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  LabelMappingSchema,
  NotificationRuleSchema,
  NotificationRuleUpdateSchema,
  PostNotificationRuleSchema,
} from '../components'

export const notificationRulesHandler = new Hono()
  .get(
    '/notificationRules',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
        checkID: z.string().exactOptional(),
        tag: z
          .string()
          .regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)
          .meta({ examples: ['env:prod'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notificationRules', sValidator('json', PostNotificationRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notificationRules/:ruleID',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationRules/:ruleID',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', NotificationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationRules/:ruleID',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', NotificationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/labels',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules/:ruleID/labels',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID/labels/:labelID',
    sValidator('param', z.object({ ruleID: z.string(), labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/query',
    sValidator('param', z.object({ ruleID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
