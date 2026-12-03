import { Elysia, t } from 'elysia'
import { RolesModel } from './model'

export const roles = new Elysia()
  .get('/roles/:account/:kind/:identifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RolesModel.showRoleParams,
    query: RolesModel.showRoleQuery,
    headers: RolesModel.showRoleHeaders,
    response: {
      200: RolesModel.showRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['roles'],
      summary: 'Get role information',
      description:
        'Gets detailed information about a specific role, including the role members.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\n##### Listing members\n\nIf `members` is provided, you will get the members of a role.\n\nIf a `kind` query parameter is given, narrows results to only resources of that kind.\n\nIf a `limit` is given, returns no more than that number of results. Providing an `offset`\nskips a number of resources before returning the rest. In addition, providing an `offset`\nwill give limit a default value of 10 if none other is provided. These two parameters\ncan be combined to page through results.\n\nIf the parameter `count` is true, returns only the number of items in the list.\n\n##### Text search\n\nIf the search parameter is provided, narrows results to those pertaining to the search query.\nSearch works across resource IDs and the values of annotations. It weights results so that\nthose with matching id or a matching value of an annotation called name appear first, then\nthose with another matching annotation value, and finally those with a matching kind.\n\n##### Parameter Priority\n\nIf Conjur is given any combination of optional parameters, it responds with ONLY results\nfor the parameter of the highest priority.\n\n1. `graph`\n2. `all`\n3. `memberships`\n4. `members`\n',
      operationId: 'showRole',
      security: [{ conjurAuth: [] }],
    },
  })
  .post('/roles/:account/:kind/:identifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RolesModel.addMemberToRoleParams,
    query: RolesModel.addMemberToRoleQuery,
    headers: RolesModel.addMemberToRoleHeaders,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['roles'],
      summary: 'Update or modify an existing role membership',
      description:
        'Updates or modifies an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be added as a member of the role specified in the endpoint URI.\n',
      operationId: 'addMemberToRole',
      security: [{ conjurAuth: [] }],
    },
  })
  .delete('/roles/:account/:kind/:identifier', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RolesModel.removeMemberFromRoleParams,
    query: RolesModel.removeMemberFromRoleQuery,
    headers: RolesModel.removeMemberFromRoleHeaders,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['roles'],
      summary: 'Deletes an existing role membership',
      description:
        'Deletes an existing role membership.\n\nIf a role A is granted to a role B, then role A is said to have role B as a member.\nThese relationships are described in the “members” portion of the returned JSON.\n\nWhen the `members` query parameter is provided, you will get the members of a role.\n\nWhen the `members` and `member` query parameters are provided, the role specfified by\n`member` will be removed as a member of the role specified in the endpoint URI.\n',
      operationId: 'removeMemberFromRole',
      security: [{ conjurAuth: [] }],
    },
  })
