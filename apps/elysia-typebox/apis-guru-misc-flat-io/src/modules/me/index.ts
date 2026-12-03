import { Elysia } from 'elysia'
import {
  ClassRolesSchema,
  FlatErrorResponseSchema,
  FlatLocalesSchema,
  OrganizationRolesSchema,
  UserBasicsSchema,
  UserDetailsSchema,
  UserPublicSchema,
  UserPublicSummarySchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    ClassRoles: ClassRolesSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    FlatLocales: FlatLocalesSchema,
    OrganizationRoles: OrganizationRolesSchema,
    UserBasics: UserBasicsSchema,
    UserDetails: UserDetailsSchema,
    UserPublic: UserPublicSchema,
    UserPublicSummary: UserPublicSummarySchema,
  })
  .get('/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getAuthenticatedUserQuery,
    response: { 200: 'UserDetails', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get current user profile',
      description: 'Get details about the current authenticated User.\n',
      operationId: 'getAuthenticatedUser',
      security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
    },
  })
