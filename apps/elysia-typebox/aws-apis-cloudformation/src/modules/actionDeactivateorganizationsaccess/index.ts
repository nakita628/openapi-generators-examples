import { Elysia, t } from 'elysia'
import { ActionDeactivateorganizationsaccessModel } from './model'

export const actionDeactivateorganizationsaccess = new Elysia()
  .get('/#Action=DeactivateOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivateorganizationsaccessModel.GET_DeactivateOrganizationsAccessQuery,
    headers: ActionDeactivateorganizationsaccessModel.GET_DeactivateOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      operationId: 'GET_DeactivateOrganizationsAccess',
    },
  })
  .post('/#Action=DeactivateOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivateorganizationsaccessModel.POST_DeactivateOrganizationsAccessQuery,
    headers: ActionDeactivateorganizationsaccessModel.POST_DeactivateOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      operationId: 'POST_DeactivateOrganizationsAccess',
    },
  })
