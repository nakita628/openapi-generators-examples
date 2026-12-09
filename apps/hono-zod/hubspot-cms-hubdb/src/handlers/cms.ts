import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputHubDbTableRowBatchCloneRequestSchema,
  BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  BatchInputHubDbTableRowV3RequestSchema,
  BatchInputStringSchema,
  HubDbTableCloneRequestSchema,
  HubDbTableRowV3RequestSchema,
  HubDbTableV3RequestSchema,
} from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/hubdb/2026-09/tables',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        contentType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cms/hubdb/2026-09/tables', sValidator('json', HubDbTableV3RequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/cms/hubdb/2026-09/tables/draft',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        contentType: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        isGetLocalizedSchema: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', HubDbTableV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/clone',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', HubDbTableCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/export',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        format: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/import',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'form',
      z
        .object({
          config: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/publish',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/reset',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/export',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        format: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/batch/read',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/clone',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputHubDbTableRowBatchCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/create',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputHubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/purge',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/read',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/replace',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/update',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator('json', HubDbTableRowV3RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft/clone',
    sValidator(
      'param',
      z.object({
        rowId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
        tableIdOrName: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/unpublish',
    sValidator('param', z.object({ tableIdOrName: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeForeignIds: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/versions/:versionId',
    sValidator(
      'param',
      z.object({
        tableIdOrName: z.string().meta({ examples: [null] }),
        versionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
