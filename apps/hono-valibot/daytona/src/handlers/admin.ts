import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SandboxClassSchema,
  UpdateOrganizationRegionQuotaSchema,
  AdminCreateRunnerSchema,
  CreateUserSchema,
  SendWebhookDtoSchema,
  SetSnapshotGeneralStatusDtoSchema,
  CreateOrganizationRegionQuotaSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/runners',
    sValidator('query', v.partial(v.object({ regionId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/runners', sValidator('json', AdminCreateRunnerSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/runners/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/admin/runners/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/runners/:id/scheduling',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    sValidator('param', v.object({ sandboxId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .post('/admin/users', sValidator('json', CreateUserSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/:id/regenerate-key-pair',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/send',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', SendWebhookDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    sValidator('param', v.object({ organizationId: v.string(), messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/webhooks/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/initialize',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    sValidator('query', v.object({ imageName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/snapshots/:id/general',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SetSnapshotGeneralStatusDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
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
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organizations/:organizationId/quota/:regionId',
    sValidator('param', v.object({ organizationId: v.string(), regionId: v.string() })),
    sValidator('json', CreateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/organizations/:organizationId/quota/:regionId',
    sValidator('param', v.object({ organizationId: v.string(), regionId: v.string() })),
    sValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    sValidator(
      'param',
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    sValidator(
      'param',
      v.object({
        organizationId: v.string(),
        regionId: v.string(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
