import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  OrganizationDomainSchema,
  OrganizationDomainVerificationSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationPublicOrganizationDataSchema,
} from '../../components/schemas'
import { OrganizationDomainsModel } from './model'

export const organizationDomains = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    OrganizationDomain: OrganizationDomainSchema,
    OrganizationDomainVerification: OrganizationDomainVerificationSchema,
    OrganizationDomains: OrganizationDomainsSchema,
    OrganizationInvitationPublicOrganizationData:
      OrganizationInvitationPublicOrganizationDataSchema,
  })
  .get('/organization_domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationDomainsModel.ListAllOrganizationDomainsQuery,
    response: {
      200: 'OrganizationDomains',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Domains'],
      summary: 'List all organization domains',
      description:
        'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
      operationId: 'ListAllOrganizationDomains',
    },
  })
