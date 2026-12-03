import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  MembershipSchema,
  PermissionSchema,
  PolicySchema,
} from '../../components/schemas'
import { UsermembershipsUpdateModel } from './model'

export const usermembershipsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Membership: MembershipSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
  })
  .post('/userMemberships.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsermembershipsUpdateModel.userMembershipsUpdateBody,
    response: {
      200: UsermembershipsUpdateModel.userMembershipsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: UsermembershipsUpdateModel.userMembershipsUpdateResponse429,
    },
    detail: {
      tags: ['UserMemberships'],
      summary: 'Update a document membership',
      description:
        "Update the authenticated user's membership of a shared document, used to reorder documents in the sidebar.",
      operationId: 'userMembershipsUpdate',
    },
  })
