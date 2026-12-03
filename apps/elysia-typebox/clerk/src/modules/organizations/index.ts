import { Elysia } from 'elysia'
import {
  AdjustCreditBalanceRequestSchema,
  ClerkErrorSchema,
  ClerkErrorsSchema,
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceCreditsResponseSchema,
  CommerceDiscountsResponseSchema,
  CommerceMoneyResponseSchema,
  CommercePayerCreditResponseSchema,
  CommercePayerResponseSchema,
  CommercePaymentSourceResponseSchema,
  CommercePerUnitTotalSchema,
  CommercePerUnitTotalTierSchema,
  CommercePlanSchema,
  CommerceProrationCreditDetailResponseSchema,
  CommerceProrationDiscountResponseSchema,
  CommerceSubscriptionSchema,
  CommerceSubscriptionCreditResponseSchema,
  CommerceSubscriptionItemSchema,
  CommerceSubscriptionItemNextPaymentResponseSchema,
  CommerceSubscriptionNextPaymentSchema,
  CommerceTotalsResponseSchema,
  DeletedObjectSchema,
  FeatureResponseSchema,
  OrganizationSchema,
  OrganizationDomainSchema,
  OrganizationDomainVerificationSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationPublicOrganizationDataSchema,
  OrganizationInvitationPublicUserDataSchema,
  OrganizationInvitationsSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipPublicUserDataSchema,
  OrganizationMembershipsSchema,
  OrganizationWithLogoSchema,
  OrganizationsSchema,
  ReassignmentMappingsSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    AdjustCreditBalanceRequest: AdjustCreditBalanceRequestSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    CommerceCreditBalanceResponse: CommerceCreditBalanceResponseSchema,
    CommerceCreditLedgerResponse: CommerceCreditLedgerResponseSchema,
    CommerceCreditsResponse: CommerceCreditsResponseSchema,
    CommerceDiscountsResponse: CommerceDiscountsResponseSchema,
    CommerceMoneyResponse: CommerceMoneyResponseSchema,
    CommercePayerCreditResponse: CommercePayerCreditResponseSchema,
    CommercePayerResponse: CommercePayerResponseSchema,
    CommercePaymentSourceResponse: CommercePaymentSourceResponseSchema,
    CommercePerUnitTotal: CommercePerUnitTotalSchema,
    CommercePerUnitTotalTier: CommercePerUnitTotalTierSchema,
    CommercePlan: CommercePlanSchema,
    CommerceProrationCreditDetailResponse: CommerceProrationCreditDetailResponseSchema,
    CommerceProrationDiscountResponse: CommerceProrationDiscountResponseSchema,
    CommerceSubscription: CommerceSubscriptionSchema,
    CommerceSubscriptionCreditResponse: CommerceSubscriptionCreditResponseSchema,
    CommerceSubscriptionItem: CommerceSubscriptionItemSchema,
    CommerceSubscriptionItemNextPaymentResponse: CommerceSubscriptionItemNextPaymentResponseSchema,
    CommerceSubscriptionNextPayment: CommerceSubscriptionNextPaymentSchema,
    CommerceTotalsResponse: CommerceTotalsResponseSchema,
    DeletedObject: DeletedObjectSchema,
    FeatureResponse: FeatureResponseSchema,
    Organization: OrganizationSchema,
    OrganizationDomain: OrganizationDomainSchema,
    OrganizationDomainVerification: OrganizationDomainVerificationSchema,
    OrganizationDomains: OrganizationDomainsSchema,
    OrganizationInvitation: OrganizationInvitationSchema,
    OrganizationInvitationPublicOrganizationData:
      OrganizationInvitationPublicOrganizationDataSchema,
    OrganizationInvitationPublicUserData: OrganizationInvitationPublicUserDataSchema,
    OrganizationInvitations: OrganizationInvitationsSchema,
    OrganizationMembership: OrganizationMembershipSchema,
    OrganizationMembershipPublicUserData: OrganizationMembershipPublicUserDataSchema,
    OrganizationMemberships: OrganizationMembershipsSchema,
    OrganizationWithLogo: OrganizationWithLogoSchema,
    Organizations: OrganizationsSchema,
    ReassignmentMappings: ReassignmentMappingsSchema,
  })
  .get('/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.ListOrganizationsQuery,
    response: { 200: 'Organizations', 400: 'ClerkErrors', 403: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get a list of organizations for an instance',
      description:
        'This request returns the list of organizations for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organizations are ordered by descending creation date.\nMost recent organizations will be returned first.',
      operationId: 'ListOrganizations',
    },
  })
  .post('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrganizationsModel.CreateOrganizationBody,
    response: {
      200: 'Organization',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        'Creates a new organization with the given name for an instance.\nYou can specify an optional slug for the new organization.\nIf provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-".\nOrganization slugs must be unique for the instance.\nYou can provide additional metadata for the organization and set any custom attribute you want.\nOrganizations support private and public metadata.\nPrivate metadata can only be accessed from the Backend API.\nPublic metadata can be accessed from the Backend API, and are read-only from the Frontend API.\nThe `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don\'t explicitly set a different organization as active before then.',
      operationId: 'CreateOrganization',
    },
  })
  .get('/organizations/:organization_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.GetOrganizationParams,
    query: OrganizationsModel.GetOrganizationQuery,
    response: { 200: 'Organization', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve an organization by ID or slug',
      description:
        'Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.',
      operationId: 'GetOrganization',
    },
  })
  .delete('/organizations/:organization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.DeleteOrganizationParams,
    response: { 200: 'DeletedObject', 404: 'ClerkErrors', 409: 'ClerkErrors' },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "Deletes the given organization.\nPlease note that deleting an organization will also delete all memberships and invitations.\nThis is not reversible.\n\nAfter the organization is deleted, any user's active sessions that contain the deleted\norganization will be cleared.",
      operationId: 'DeleteOrganization',
    },
  })
  .patch('/organizations/:organization_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.UpdateOrganizationParams,
    body: OrganizationsModel.UpdateOrganizationBody,
    response: {
      200: 'Organization',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an organization',
      description: 'Updates an existing organization',
      operationId: 'UpdateOrganization',
    },
  })
  .put('/organizations/:organization_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.ReplaceOrganizationMetadataParams,
    body: OrganizationsModel.ReplaceOrganizationMetadataBody,
    response: {
      200: 'Organization',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Replace metadata for an organization',
      description:
        "Replace an organization's metadata attributes with the provided values.\nUnlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this\nendpoint replaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are left unchanged.\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly\nintend to overwrite a metadata field wholesale.",
      operationId: 'ReplaceOrganizationMetadata',
    },
  })
  .patch('/organizations/:organization_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.MergeOrganizationMetadataParams,
    body: OrganizationsModel.MergeOrganizationMetadataBody,
    response: {
      200: 'Organization',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Merge and update metadata for an organization',
      description:
        'Update organization metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge.\nDeep meaning that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.',
      operationId: 'MergeOrganizationMetadata',
    },
  })
  .put('/organizations/:organization_id/logo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.UploadOrganizationLogoParams,
    body: OrganizationsModel.UploadOrganizationLogoBody,
    response: {
      200: 'OrganizationWithLogo',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      413: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Upload a logo for the organization',
      description:
        "Set or replace an organization's logo, by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.",
      operationId: 'UploadOrganizationLogo',
    },
  })
  .delete('/organizations/:organization_id/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.DeleteOrganizationLogoParams,
    response: { 200: 'Organization', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organizations'],
      summary: "Delete the organization's logo.",
      description: "Delete the organization's logo.",
      operationId: 'DeleteOrganizationLogo',
    },
  })
  .get('/organizations/:organization_id/billing/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.GetOrganizationBillingSubscriptionParams,
    response: {
      200: 'CommerceSubscription',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations', 'Billing'],
      summary: "Retrieve an organization's billing subscription",
      description:
        'Retrieves the billing subscription for the specified organization.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the organization is subscribed to.',
      operationId: 'GetOrganizationBillingSubscription',
    },
  })
  .get('/organizations/:organization_id/billing/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.GetOrganizationBillingCreditBalanceParams,
    response: {
      200: 'CommerceCreditBalanceResponse',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations', 'Billing'],
      summary: "Retrieve an organization's credit balance",
      description:
        'Retrieves the current credit balance for the specified organization.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.',
      operationId: 'GetOrganizationBillingCreditBalance',
    },
  })
  .post('/organizations/:organization_id/billing/credits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.AdjustOrganizationBillingCreditBalanceParams,
    body: 'AdjustCreditBalanceRequest',
    response: {
      200: 'CommerceCreditLedgerResponse',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Organizations', 'Billing'],
      summary: "Adjust an organization's credit balance",
      description:
        'Increases or decreases the credit balance for the specified organization.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      operationId: 'AdjustOrganizationBillingCreditBalance',
    },
  })
  .get('/organizations/:organization_id/invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.ListOrganizationInvitationsParams,
    query: OrganizationsModel.ListOrganizationInvitationsQuery,
    response: {
      200: 'OrganizationInvitations',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Get a list of organization invitations',
      description:
        "This request returns the list of organization invitations.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.",
      operationId: 'ListOrganizationInvitations',
    },
  })
  .post('/organizations/:organization_id/invitations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.CreateOrganizationInvitationParams,
    body: OrganizationsModel.CreateOrganizationInvitationBody,
    response: {
      200: 'OrganizationInvitation',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Create and send an organization invitation',
      description:
        'Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization.\nYou can specify the `role` for the invited organization member.\n\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\n\nThe request body supports passing an optional `redirect_url` parameter.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the URL provided.\nUse this parameter to implement a custom invitation acceptance flow.\n\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter.\nThat user must be a member with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\n\nYou can optionally provide public and private metadata for the organization invitation.\nThe public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      operationId: 'CreateOrganizationInvitation',
    },
  })
  .post('/organizations/:organization_id/invitations/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.CreateOrganizationInvitationBulkParams,
    body: OrganizationsModel.CreateOrganizationInvitationBulkBody,
    response: {
      200: 'OrganizationInvitations',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Bulk create and send organization invitations',
      description:
        'Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.\n\nYou can specify a different `role` for each invited organization member.\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\nThe request body supports passing an optional `redirect_url` parameter for each invitation.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the provided URL.\nUse this parameter to implement a custom invitation acceptance flow.\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation\ncan have a different inviter user.\nInviter users must be members with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\nYou can optionally provide public and private metadata for each organization invitation. The public metadata are visible\nby both the Frontend and the Backend, whereas the private metadata are only visible by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      operationId: 'CreateOrganizationInvitationBulk',
    },
  })
  .get('/organizations/:organization_id/invitations/pending', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.ListPendingOrganizationInvitationsParams,
    query: OrganizationsModel.ListPendingOrganizationInvitationsQuery,
    response: { 200: 'OrganizationInvitations', 400: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Get a list of pending organization invitations',
      description:
        'This request returns the list of organization invitations with "pending" status.\nThese are the organization invitations that can still be used to join the organization, but have not been accepted by the invited user yet.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.',
      operationId: 'ListPendingOrganizationInvitations',
    },
  })
  .get('/organizations/:organization_id/invitations/:invitation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.GetOrganizationInvitationParams,
    response: {
      200: 'OrganizationInvitation',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Invitations'],
      summary: 'Retrieve an organization invitation by ID',
      description: 'Use this request to get an existing organization invitation by ID.',
      operationId: 'GetOrganizationInvitation',
    },
  })
  .post(
    '/organizations/:organization_id/invitations/:invitation_id/revoke',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.RevokeOrganizationInvitationParams,
      body: OrganizationsModel.RevokeOrganizationInvitationBody,
      response: {
        200: 'OrganizationInvitation',
        400: 'ClerkErrors',
        403: 'ClerkErrors',
        404: 'ClerkErrors',
      },
      detail: {
        tags: ['Organization Invitations'],
        summary: 'Revoke a pending organization invitation',
        description:
          'Use this request to revoke a previously issued organization invitation.\nRevoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation.\nOnly organization invitations with "pending" status can be revoked.\nThe request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation.\nOnly users with "admin" role can revoke invitations.',
        operationId: 'RevokeOrganizationInvitation',
      },
    },
  )
  .get('/organizations/:organization_id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.ListOrganizationMembershipsParams,
    query: OrganizationsModel.ListOrganizationMembershipsQuery,
    response: { 200: 'OrganizationMemberships', 401: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Get a list of all members of an organization',
      description: 'Retrieves all user memberships for the given organization',
      operationId: 'ListOrganizationMemberships',
    },
  })
  .post('/organizations/:organization_id/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.CreateOrganizationMembershipParams,
    body: OrganizationsModel.CreateOrganizationMembershipBody,
    response: {
      200: 'OrganizationMembership',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Create a new organization membership',
      description:
        "Adds a user as a member to the given organization.\nOnly users in the same instance as the organization can be added as members.\n\nThis organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don't explicitly set a\ndifferent organization as active before then.",
      operationId: 'CreateOrganizationMembership',
    },
  })
  .delete('/organizations/:organization_id/memberships/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.DeleteOrganizationMembershipParams,
    response: {
      200: 'OrganizationMembership',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Remove a member from an organization',
      description: 'Removes the given membership from the organization',
      operationId: 'DeleteOrganizationMembership',
    },
  })
  .patch('/organizations/:organization_id/memberships/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.UpdateOrganizationMembershipParams,
    body: OrganizationsModel.UpdateOrganizationMembershipBody,
    response: { 200: 'OrganizationMembership', 404: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Update an organization membership',
      description: 'Updates the properties of an existing organization membership',
      operationId: 'UpdateOrganizationMembership',
    },
  })
  .patch(
    '/organizations/:organization_id/memberships/:user_id/metadata',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.UpdateOrganizationMembershipMetadataParams,
      body: OrganizationsModel.UpdateOrganizationMembershipMetadataBody,
      response: {
        200: 'OrganizationMembership',
        400: 'ClerkErrors',
        404: 'ClerkErrors',
        422: 'ClerkErrors',
      },
      detail: {
        tags: ['Organization Memberships'],
        summary: 'Merge and update organization membership metadata',
        description:
          "Update an organization membership's metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.",
        operationId: 'UpdateOrganizationMembershipMetadata',
      },
    },
  )
  .get('/organizations/:organization_id/domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.ListOrganizationDomainsParams,
    query: OrganizationsModel.ListOrganizationDomainsQuery,
    response: { 200: 'OrganizationDomains', 401: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Organization Domains'],
      summary: 'Get a list of all domains of an organization.',
      description: 'Get a list of all domains of an organization.',
      operationId: 'ListOrganizationDomains',
    },
  })
  .post('/organizations/:organization_id/domains', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.CreateOrganizationDomainParams,
    body: OrganizationsModel.CreateOrganizationDomainBody,
    response: {
      200: 'OrganizationDomain',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Domains'],
      summary: 'Create a new organization domain.',
      description:
        'Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.',
      operationId: 'CreateOrganizationDomain',
    },
  })
  .delete('/organizations/:organization_id/domains/:domain_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.DeleteOrganizationDomainParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Domains'],
      summary: 'Remove a domain from an organization.',
      description: 'Removes the given domain from the organization.',
      operationId: 'DeleteOrganizationDomain',
    },
  })
  .patch('/organizations/:organization_id/domains/:domain_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.UpdateOrganizationDomainParams,
    body: OrganizationsModel.UpdateOrganizationDomainBody,
    response: {
      200: 'OrganizationDomain',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Domains'],
      summary: 'Update an organization domain.',
      description: 'Updates the properties of an existing organization domain.',
      operationId: 'UpdateOrganizationDomain',
    },
  })
  .post('/organizations/:organization_id/domains/:domain_id/verify_ownership', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.VerifyOrganizationDomainOwnershipParams,
    response: {
      200: 'OrganizationDomain',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Organization Domains'],
      summary: "Mark an organization domain's ownership as verified",
      description:
        "Flips the organization domain's ownership state to verified via the\nmanual override path, bypassing the self-serve TXT DNS challenge. The\ndomain row records strategy=`manual_override` and an\n`organization_domain.ownership_verified` audit event is emitted with the\nsame strategy.\n\nIdempotent: re-calling on an already-verified domain returns the current\nownership state without re-emitting the audit event.",
      operationId: 'VerifyOrganizationDomainOwnership',
    },
  })
