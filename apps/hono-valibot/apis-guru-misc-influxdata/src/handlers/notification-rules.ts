import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        orgID: v.string(),
        checkID: v.optional(v.string()),
        tag: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)),
            v.metadata({ examples: ['env:prod'] }),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notificationRules', sValidator('json', PostNotificationRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notificationRules/:ruleID',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationRules/:ruleID',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', NotificationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationRules/:ruleID',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', NotificationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/labels',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules/:ruleID/labels',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID/labels/:labelID',
    sValidator('param', v.object({ ruleID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/query',
    sValidator('param', v.object({ ruleID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
