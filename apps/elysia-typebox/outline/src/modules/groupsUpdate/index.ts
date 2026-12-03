import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, GroupSchema, PolicySchema } from '../../components/schemas'
import { GroupsUpdateModel } from './model'

export const groupsUpdate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Group: GroupSchema, Policy: PolicySchema })
  .post('/groups.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsUpdateModel.groupsUpdateBody,
    response: {
      200: GroupsUpdateModel.groupsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsUpdateModel.groupsUpdateResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Update a group',
      description:
        "Update an existing group's name. The group is identified by its unique identifier.",
      operationId: 'groupsUpdate',
    },
  })
