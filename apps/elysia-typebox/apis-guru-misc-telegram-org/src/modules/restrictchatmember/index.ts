import { Elysia } from 'elysia'
import {
  ChatPermissionsSchema,
  ErrorSchema,
  ResponseParametersSchema,
} from '../../components/schemas'
import { RestrictchatmemberModel } from './model'

export const restrictchatmember = new Elysia()
  .model({
    ChatPermissions: ChatPermissionsSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/restrictChatMember', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestrictchatmemberModel.postRestrictChatMemberBody,
    response: { 200: RestrictchatmemberModel.postRestrictChatMemberResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to restrict a user in a supergroup. The bot must be an administrator in the supergroup for this to work and must have the appropriate admin rights. Pass *True* for all permissions to lift restrictions from a user. Returns *True* on success.',
      operationId: 'postRestrictChatMember',
    },
  })
