import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  ShareSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { SharesUpdateModel } from './model'

export const sharesUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Share: ShareSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/shares.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: SharesUpdateModel.sharesUpdateBody,
    response: {
      200: SharesUpdateModel.sharesUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: SharesUpdateModel.sharesUpdateResponse429,
    },
    detail: {
      tags: ['Shares'],
      summary: 'Update a share',
      description:
        "Allows changing an existing share's published status, which removes authentication and makes it available to anyone with the link.",
      operationId: 'sharesUpdate',
    },
  })
