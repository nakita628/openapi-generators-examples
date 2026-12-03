import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  OrganizationSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipPublicUserDataSchema,
  OrganizationMembershipsSchema,
} from '../../components/schemas'
import { OrganizationMembershipsModel } from './model'

export const organizationMemberships = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Organization: OrganizationSchema,
    OrganizationMembership: OrganizationMembershipSchema,
    OrganizationMembershipPublicUserData: OrganizationMembershipPublicUserDataSchema,
    OrganizationMemberships: OrganizationMembershipsSchema,
  })
  .get('/organization_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationMembershipsModel.InstanceGetOrganizationMembershipsQuery,
    response: {
      200: 'OrganizationMemberships',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Get a list of all organization memberships within an instance.',
      description: 'Retrieves all organization user memberships for the given instance.',
      operationId: 'InstanceGetOrganizationMemberships',
    },
  })
