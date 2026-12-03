import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IssueTypeSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
} from '../components'

export const issueTriggersHandler = new Hono()
  .get(
    '/issue-triggers',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ description: 'Filter by issue trigger name' })
          .exactOptional(),
        type: z
          .union([
            IssueTypeSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IssueTypeSchema),
            ),
          ])
          .exactOptional(),
        disabled_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Date when the issue trigger was disabled' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'type']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['created_at', 'type'])).length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers',
    sValidator(
      'json',
      z.strictObject({
        type: IssueTypeSchema,
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema,
        name: z
          .string()
          .max(255)
          .meta({ description: 'Required unique name to use as reference when using the API' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-triggers',
    sValidator(
      'json',
      z.strictObject({
        type: IssueTypeSchema,
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema,
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Optional unique name to use as reference when using the API' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-triggers/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) })),
    sValidator(
      'json',
      z.strictObject({
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema.exactOptional(),
        disabled_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Date when the issue trigger was disabled' })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Optional unique name to use as reference when using the API' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-triggers/:id',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/disable',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/enable',
    sValidator('param', z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
