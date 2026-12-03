import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  OrganizationInvitationPublicOrganizationDataSchema,
  OrganizationInvitationPublicUserDataSchema,
  OrganizationInvitationWithPublicOrganizationDataSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
} from '../../components/schemas'
import { OrganizationInvitationsModel } from './model'

export const organizationInvitations = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    OrganizationInvitationPublicOrganizationData:
      OrganizationInvitationPublicOrganizationDataSchema,
    OrganizationInvitationPublicUserData: OrganizationInvitationPublicUserDataSchema,
    OrganizationInvitationWithPublicOrganizationData:
      OrganizationInvitationWithPublicOrganizationDataSchema,
    OrganizationInvitationsWithPublicOrganizationData:
      OrganizationInvitationsWithPublicOrganizationDataSchema,
  })
  .get('/organization_invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationInvitationsModel.ListInstanceOrganizationInvitationsQuery,
    response: {
      200: 'OrganizationInvitationsWithPublicOrganizationData',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Get a list of organization invitations for the current instance',
      description:
        "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
      operationId: 'ListInstanceOrganizationInvitations',
    },
  })
