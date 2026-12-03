import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, GroupSchema, PolicySchema } from '../../components/schemas'
import { GroupsCreateModel } from './model'

export const groupsCreate = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Group: GroupSchema, Policy: PolicySchema })
  .post('/groups.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsCreateModel.groupsCreateBody,
    response: {
      200: GroupsCreateModel.groupsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: GroupsCreateModel.groupsCreateResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create a group',
      description:
        'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
      operationId: 'groupsCreate',
    },
  })
