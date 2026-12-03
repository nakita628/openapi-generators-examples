import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ regionId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/runners', sValidator('json', AdminCreateRunnerSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/runners/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/admin/runners/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/runners/:id/scheduling',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    sValidator('param', z.object({ sandboxId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .post('/admin/users', sValidator('json', CreateUserSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/:id/regenerate-key-pair',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/send',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', SendWebhookDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    sValidator('param', z.object({ organizationId: z.string(), messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/webhooks/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/initialize',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    sValidator('query', z.object({ imageName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/snapshots/:id/general',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SetSnapshotGeneralStatusDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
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
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organizations/:organizationId/quota/:regionId',
    sValidator('param', z.object({ organizationId: z.string(), regionId: z.string() })),
    sValidator('json', CreateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/organizations/:organizationId/quota/:regionId',
    sValidator('param', z.object({ organizationId: z.string(), regionId: z.string() })),
    sValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    sValidator(
      'param',
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    sValidator(
      'param',
      z.object({
        organizationId: z.string(),
        regionId: z.string(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
