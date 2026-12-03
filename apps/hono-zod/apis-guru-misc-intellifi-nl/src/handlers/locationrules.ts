import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  LabelSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const locationrulesHandler = new Hono()
  .get(
    '/locationrules',
    sValidator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
        enabled: z
          .stringbool()
          .meta({
            description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/locationrules', sValidator('json', LocationRuleUpdateSchema), (c) => { throw new Error('Not implemented') })
  .get('/locationrules/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/locationrules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LocationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/locationrules/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
