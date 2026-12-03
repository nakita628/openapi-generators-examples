import { Elysia, t } from 'elysia'
import { ActionActivateorganizationsaccessModel } from './model'

export const actionActivateorganizationsaccess = new Elysia()
  .get('/#Action=ActivateOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionActivateorganizationsaccessModel.GET_ActivateOrganizationsAccessQuery,
    headers: ActionActivateorganizationsaccessModel.GET_ActivateOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      operationId: 'GET_ActivateOrganizationsAccess',
    },
  })
  .post('/#Action=ActivateOrganizationsAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionActivateorganizationsaccessModel.POST_ActivateOrganizationsAccessQuery,
    headers: ActionActivateorganizationsaccessModel.POST_ActivateOrganizationsAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      operationId: 'POST_ActivateOrganizationsAccess',
    },
  })
