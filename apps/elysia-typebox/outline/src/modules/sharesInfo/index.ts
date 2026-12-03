import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  ShareSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { SharesInfoModel } from './model'

export const sharesInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Share: ShareSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/shares.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: SharesInfoModel.sharesInfoBody,
    response: {
      200: SharesInfoModel.sharesInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: SharesInfoModel.sharesInfoResponse429,
    },
    detail: {
      tags: ['Shares'],
      summary: 'Retrieve a share object',
      description:
        'Retrieve the details of a share link by its unique identifier or by the associated document ID. Shares allow documents to be accessed publicly or by specific users.',
      operationId: 'sharesInfo',
    },
  })
