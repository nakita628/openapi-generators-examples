import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { GetchatmemberscountModel } from './model'

export const getchatmemberscount = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/getChatMembersCount', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetchatmemberscountModel.postGetChatMembersCountBody,
    response: {
      200: GetchatmemberscountModel.postGetChatMembersCountResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to get the number of members in a chat. Returns *Int* on success.',
      operationId: 'postGetChatMembersCount',
    },
  })
