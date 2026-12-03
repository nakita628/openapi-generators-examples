import { Elysia } from 'elysia'
import {
  AuthSchema,
  ErrorSchema,
  PlanSchema,
  PlanFeatureSchema,
  TeamSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { AuthInfoModel } from './model'

export const authInfo = new Elysia()
  .model({
    Auth: AuthSchema,
    Error: ErrorSchema,
    Plan: PlanSchema,
    PlanFeature: PlanFeatureSchema,
    Team: TeamSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/auth.info', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthInfoModel.authInfoResponse200,
      401: 'Error',
      429: AuthInfoModel.authInfoResponse429,
    },
    detail: {
      tags: ['Auth'],
      summary: 'Retrieve auth',
      description: 'Retrieve authentication details for the current API key',
      operationId: 'authInfo',
    },
  })
