import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ProjectCreateOrUpdateSchema,
  ProjectPatchSchema,
  ChargeTypeSchema,
  TaskCreateOrUpdateSchema,
  TimeEntryCreateOrUpdateSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/Projects',
    sValidator(
      'query',
      z.object({
        projectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        contactID: z.uuid().exactOptional(),
        states: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(50)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ProjectCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ProjectCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Projects/:projectId',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ProjectPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        taskIds: z.string().exactOptional(),
        chargeType: ChargeTypeSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Tasks',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', TaskCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks/:taskId',
    sValidator('param', z.object({ projectId: z.uuid(), taskId: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Tasks/:taskId',
    sValidator('param', z.object({ projectId: z.uuid(), taskId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', TaskCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Tasks/:taskId',
    sValidator('param', z.object({ projectId: z.uuid(), taskId: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        taskId: z.uuid().exactOptional(),
        invoiceId: z.uuid().exactOptional(),
        contactId: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        isChargeable: z.stringbool().exactOptional(),
        dateAfterUtc: z.iso.datetime({ offset: true }).exactOptional(),
        dateBeforeUtc: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Time',
    sValidator('param', z.object({ projectId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', TimeEntryCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time/:timeEntryId',
    sValidator('param', z.object({ projectId: z.uuid(), timeEntryId: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Time/:timeEntryId',
    sValidator('param', z.object({ projectId: z.uuid(), timeEntryId: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', TimeEntryCreateOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Time/:timeEntryId',
    sValidator('param', z.object({ projectId: z.uuid(), timeEntryId: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
