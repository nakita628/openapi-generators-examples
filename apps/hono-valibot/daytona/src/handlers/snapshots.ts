import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateSnapshotSchema } from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
        sort: v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    sValidator('json', CreateSnapshotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          follow: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs-url',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/activate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/deactivate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
