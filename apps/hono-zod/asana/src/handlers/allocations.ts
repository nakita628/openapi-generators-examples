import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AllocationRequestSchema } from '../components'

export const allocationsHandler = new Hono()
  .get(
    '/allocations/:allocation_gid',
    sValidator('param', z.object({ allocation_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/allocations/:allocation_gid',
    sValidator('param', z.object({ allocation_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: AllocationRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allocations/:allocation_gid',
    sValidator('param', z.object({ allocation_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/allocations',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        parent: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'resource_subtype',
                'start_date',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allocations',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        data: z
          .intersection(
            AllocationRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
