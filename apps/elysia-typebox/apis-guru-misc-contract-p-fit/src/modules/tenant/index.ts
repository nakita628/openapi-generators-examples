import { Elysia, t } from 'elysia'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../../components/schemas'
import { TenantModel } from './model'

export const tenant = new Elysia()
  .model({ TenantModelGet: TenantModelGetSchema, TenantModelPatch: TenantModelPatchSchema })
  .delete('/tenant', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['tenant'], operationId: 'delete_tenant_resource' },
  })
  .patch('/tenant/activate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TenantModel.patch_activate_tenant_resourceHeaders,
    body: 'TenantModelPatch',
    response: { 200: 'TenantModelGet', 401: t.Void(), 404: t.Void(), 405: t.Void() },
    detail: { tags: ['tenant'], operationId: 'patch_activate_tenant_resource' },
  })
