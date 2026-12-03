import { Elysia } from 'elysia'
import { AbilitySchema, ErrorSchema, GroupSchema, PolicySchema } from '../../components/schemas'
import { GroupsInfoModel } from './model'

export const groupsInfo = new Elysia()
  .model({ Ability: AbilitySchema, Error: ErrorSchema, Group: GroupSchema, Policy: PolicySchema })
  .post('/groups.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsInfoModel.groupsInfoBody,
    response: {
      200: GroupsInfoModel.groupsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsInfoModel.groupsInfoResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Retrieve a group',
      description:
        'Retrieve the details of a group by its unique identifier, including its name and member count.',
      operationId: 'groupsInfo',
    },
  })
