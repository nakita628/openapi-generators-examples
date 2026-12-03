import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('query', Type.Object({ regionId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/runners', tbValidator('json', AdminCreateRunnerSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/runners/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/admin/runners/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/admin/runners/:id/scheduling',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .post('/admin/users', tbValidator('json', CreateUserSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/users/:id/regenerate-key-pair',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/send',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', SendWebhookDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    tbValidator('param', Type.Object({ organizationId: Type.String(), messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/webhooks/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/webhooks/organizations/:organizationId/initialize',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    tbValidator('query', Type.Object({ imageName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/snapshots/:id/general',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SetSnapshotGeneralStatusDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '100',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organizations/:organizationId/quota/:regionId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), regionId: Type.String() })),
    tbValidator('json', CreateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/organizations/:organizationId/quota/:regionId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), regionId: Type.String() })),
    tbValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        regionId: Type.String(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        regionId: Type.String(),
        sandboxClass: SandboxClassSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
