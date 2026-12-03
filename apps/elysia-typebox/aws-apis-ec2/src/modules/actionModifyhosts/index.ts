import { Elysia, t } from 'elysia'
import { ActionModifyhostsModel } from './model'

export const actionModifyhosts = new Elysia()
  .get('/#Action=ModifyHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyhostsModel.GET_ModifyHostsQuery,
    headers: ActionModifyhostsModel.GET_ModifyHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of <code>host</code> but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled.</p> <p>You can also use this API action to modify a Dedicated Host to support either multiple instance types in an instance family, or to support a specific instance type only.</p>',
      operationId: 'GET_ModifyHosts',
    },
  })
  .post('/#Action=ModifyHosts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyhostsModel.POST_ModifyHostsQuery,
    headers: ActionModifyhostsModel.POST_ModifyHostsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify the auto-placement setting of a Dedicated Host. When auto-placement is enabled, any instances that you launch with a tenancy of <code>host</code> but without a specific host ID are placed onto any available Dedicated Host in your account that has auto-placement enabled. When auto-placement is disabled, you need to provide a host ID to have the instance launch onto a specific host. If no host ID is provided, the instance is launched onto a suitable host with auto-placement enabled.</p> <p>You can also use this API action to modify a Dedicated Host to support either multiple instance types in an instance family, or to support a specific instance type only.</p>',
      operationId: 'POST_ModifyHosts',
    },
  })
