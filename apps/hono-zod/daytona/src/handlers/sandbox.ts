import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SandboxClassSchema,
  SandboxStateSchema,
  SandboxListSortFieldSchema,
  SandboxListSortDirectionSchema,
  CreateSandboxSchema,
  ResizeSandboxSchema,
  SandboxLabelsSchema,
  UpdateSandboxStateDtoSchema,
  CreateSandboxSnapshotSchema,
  ForkSandboxSchema,
  UpdateSandboxNetworkSettingsSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .get(
    '/sandbox',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sandboxClasses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxClassSchema),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isRecoverable: z.stringbool().exactOptional(),
        createdAtAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        createdAtBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: SandboxListSortFieldSchema.exactOptional(),
        order: SandboxListSortDirectionSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox',
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', CreateSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/paginated',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['abc123'] })
          .exactOptional(),
        labels: z
          .string()
          .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
          .exactOptional(),
        includeErroredDeleted: z.stringbool().default(false).exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'creating',
                'restoring',
                'destroying',
                'started',
                'stopped',
                'starting',
                'stopping',
                'error',
                'build_failed',
                'pending_build',
                'building_snapshot',
                'unknown',
                'pulling_snapshot',
                'archived',
                'archiving',
                'resizing',
                'snapshotting',
                'forking',
                'pausing',
                'paused',
                'resuming',
              ]),
            ),
          )
          .exactOptional(),
        snapshots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        regions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        minCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxCpu: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxMemoryGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        minDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        maxDiskGiB: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        lastEventAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-01-01T00:00:00Z'] })
          .exactOptional(),
        lastEventBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2024-12-31T23:59:59Z'] })
          .exactOptional(),
        sort: z
          .enum([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ])
          .default('createdAt')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/for-runner',
    sValidator(
      'query',
      z.object({
        states: z.string().exactOptional(),
        skipReconcilingSandboxes: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ verbose: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/recover',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ skipStart: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/start',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/stop',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/pause',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/resize',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', ResizeSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxIdOrName/labels',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', SandboxLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxId/state',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', UpdateSandboxStateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/backup',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/snapshot',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', CreateSandboxSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/fork',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', ForkSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/forks',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ includeDestroyed: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/parent',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ancestors',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/public/:isPublic',
    sValidator('param', z.object({ sandboxIdOrName: z.string(), isPublic: z.stringbool() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxId/last-activity',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autostop/:interval',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autoarchive/:interval',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autodelete/:interval',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        interval: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/network-settings',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', UpdateSandboxNetworkSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/archive',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/preview-url',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expiresInSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url/:token/expire',
    sValidator(
      'param',
      z.object({
        sandboxIdOrName: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        token: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ follow: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs-url',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ssh-access',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator(
      'query',
      z.object({
        expiresInMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName/ssh-access',
    sValidator('param', z.object({ sandboxIdOrName: z.string() })),
    sValidator('query', z.object({ token: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/ssh-access/validate',
    sValidator('query', z.object({ token: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/toolbox-proxy-url',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/organization',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/region-quota',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/logs',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces/:traceId',
    sValidator('param', z.object({ sandboxId: z.string(), traceId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/metrics',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        metricNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
