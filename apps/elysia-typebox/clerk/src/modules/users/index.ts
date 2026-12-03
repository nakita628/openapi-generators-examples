import { Elysia, t } from 'elysia'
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
  EmailAddressSchema,
  EnterpriseAccountSchema,
  EnterpriseAccountConnectionSchema,
  ExternalAccountWithVerificationSchema,
  FeatureResponseSchema,
  IdentificationLinkSchema,
  OAuthAccessTokenSchema,
  OrganizationSchema,
  OrganizationInvitationPublicOrganizationDataSchema,
  OrganizationInvitationPublicUserDataSchema,
  OrganizationInvitationWithPublicOrganizationDataSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipPublicUserDataSchema,
  OrganizationMembershipsSchema,
  PasskeySchema,
  PasswordHasherSchema,
  PhoneNumberSchema,
  SAMLAccountSchema,
  SAMLAccountConnectionSchema,
  SCIMUserMetadataSchema,
  TotalCountSchema,
  TrustedDeviceSchema,
  UserSchema,
  UserCursorPageSchema,
  Web3WalletSchema,
  VerificationAdminSchema,
  VerificationEmailLinkSchema,
  VerificationFromOauthSchema,
  VerificationGoogleOneTapSchema,
  VerificationOauthSchema,
  VerificationOtpSchema,
  VerificationPasskeySchema,
  VerificationSamlSchema,
  VerificationScimSchema,
  VerificationTicketSchema,
  VerificationWeb3Schema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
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
    EmailAddress: EmailAddressSchema,
    EnterpriseAccount: EnterpriseAccountSchema,
    EnterpriseAccountConnection: EnterpriseAccountConnectionSchema,
    ExternalAccountWithVerification: ExternalAccountWithVerificationSchema,
    FeatureResponse: FeatureResponseSchema,
    IdentificationLink: IdentificationLinkSchema,
    OAuthAccessToken: OAuthAccessTokenSchema,
    Organization: OrganizationSchema,
    OrganizationInvitationPublicOrganizationData:
      OrganizationInvitationPublicOrganizationDataSchema,
    OrganizationInvitationPublicUserData: OrganizationInvitationPublicUserDataSchema,
    OrganizationInvitationWithPublicOrganizationData:
      OrganizationInvitationWithPublicOrganizationDataSchema,
    OrganizationInvitationsWithPublicOrganizationData:
      OrganizationInvitationsWithPublicOrganizationDataSchema,
    OrganizationMembership: OrganizationMembershipSchema,
    OrganizationMembershipPublicUserData: OrganizationMembershipPublicUserDataSchema,
    OrganizationMemberships: OrganizationMembershipsSchema,
    Passkey: PasskeySchema,
    PasswordHasher: PasswordHasherSchema,
    PhoneNumber: PhoneNumberSchema,
    SAMLAccount: SAMLAccountSchema,
    SAMLAccountConnection: SAMLAccountConnectionSchema,
    SCIMUserMetadata: SCIMUserMetadataSchema,
    TotalCount: TotalCountSchema,
    TrustedDevice: TrustedDeviceSchema,
    User: UserSchema,
    UserCursorPage: UserCursorPageSchema,
    Web3Wallet: Web3WalletSchema,
    VerificationAdmin: VerificationAdminSchema,
    VerificationEmailLink: VerificationEmailLinkSchema,
    VerificationFromOauth: VerificationFromOauthSchema,
    VerificationGoogleOneTap: VerificationGoogleOneTapSchema,
    VerificationOauth: VerificationOauthSchema,
    VerificationOtp: VerificationOtpSchema,
    VerificationPasskey: VerificationPasskeySchema,
    VerificationSaml: VerificationSamlSchema,
    VerificationScim: VerificationScimSchema,
    VerificationTicket: VerificationTicketSchema,
    VerificationWeb3: VerificationWeb3Schema,
  })
  .put('/users/:user_id/email_address', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.ReplaceUserEmailAddressParams,
    body: UsersModel.ReplaceUserEmailAddressBody,
    response: {
      200: 'EmailAddress',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: "Replace a user's email address",
      description:
        "Replaces all of the user's email addresses with a single primary email address.\nBy default the new email address is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the address is\nneither usable for sign-in nor locked. Any existing email addresses are deleted.\nIf an existing email address is linked to a connected account, the request is rejected; remove\nthe connected account first.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified email address cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing email addresses leaves them unable to\nauthenticate — and unable to verify the new address, since that requires signing in. Recovery\nthen requires another admin API call.",
      operationId: 'ReplaceUserEmailAddress',
    },
  })
  .put('/users/:user_id/phone_number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.ReplaceUserPhoneNumberParams,
    body: UsersModel.ReplaceUserPhoneNumberBody,
    response: {
      200: 'PhoneNumber',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: "Replace a user's phone number",
      description:
        "Replaces all of the user's phone numbers with a single primary phone number.\nBy default the new phone number is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the phone number is\nneither usable for sign-in nor locked. The new phone number is never reserved for\nsecond factor. Any existing phone numbers are deleted; replacing a phone number that is reserved\nfor second factor disables the user's MFA.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified phone number cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing phone numbers leaves them unable to authenticate —\nand unable to verify the new number, since that requires signing in. Recovery then requires\nanother admin API call.",
      operationId: 'ReplaceUserPhoneNumber',
    },
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetUserListQuery,
    response: {
      200: UsersModel.GetUserListResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
      503: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'List all users',
      description:
        'Returns a list of all users.\nThe users are returned sorted by creation date, with the newest users appearing first.\n\nTo walk more than a few pages, paginate with `starting_after` rather than `offset`.\nA cursor page costs the same no matter how far into the list it sits, while a large `offset`\nhas to walk and discard every row before it, so it gets progressively slower and eventually\ntimes out. Cursor pagination requires the `created_at` ordering, which is the default.',
      operationId: 'GetUserList',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.CreateUserBody,
    response: {
      200: 'User',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a new user',
      description:
        'Creates a new user. Your user management settings determine how you should setup your user model.\n\nBy default, any email address and phone number created using this method is marked as verified. Use the `email_address_identification_status` and `phone_number_identification_status` arrays to instead create some or all of them as reserved (unverified but usable for sign-in and locked so no other user can claim them).\n\nNote: If you are performing a migration, check out our guide on [zero downtime migrations](https://clerk.com/docs/deployments/migrate-overview).\n\nThe following rate limit rules apply to this endpoint: 1000 requests per 10 seconds for production instances and 100 requests per 10 seconds for development instances',
      operationId: 'CreateUser',
    },
  })
  .get('/users/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetUsersCountQuery,
    response: { 200: 'TotalCount', 422: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Count users',
      description: 'Returns a total count of all users that match the given filtering criteria.',
      operationId: 'GetUsersCount',
    },
  })
  .get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserParams,
    response: { 200: 'User', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve the details of a user',
      operationId: 'GetUser',
    },
  })
  .delete('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserParams,
    response: { 200: 'DeletedObject', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description: 'Delete the specified user',
      operationId: 'DeleteUser',
    },
  })
  .patch('/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserParams,
    body: UsersModel.UpdateUserBody,
    response: {
      200: 'User',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description:
        "Update a user's attributes.\n\nYou can set the user's primary contact identifiers (email address and phone numbers) by updating the `primary_email_address_id` and `primary_phone_number_id` attributes respectively.\nBoth IDs should correspond to verified identifications that belong to the user.\n\nYou can remove a user's username by setting the username attribute to null or the blank string \"\".\nThis is a destructive action; the identification will be deleted forever.\nUsernames can be removed only if they are optional in your instance settings and there's at least one other identifier which can be used for authentication.\n\nThis endpoint allows changing a user's password. When passing the `password` parameter directly you have two further options.\nYou can ignore the password policy checks for your instance by setting the `skip_password_checks` parameter to `true`.\nYou can also choose to sign the user out of all their active sessions on any device once the password is updated. Just set `sign_out_of_other_sessions` to `true`.",
      operationId: 'UpdateUser',
    },
  })
  .post('/users/:user_id/ban', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.BanUserParams,
    response: { 200: 'User', 402: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Ban a user',
      description:
        'Marks the given user as banned, which means that all their sessions and OAuth grants are revoked and they are not allowed to sign in again. Revoked OAuth grants are not restored if the user is unbanned.',
      operationId: 'BanUser',
    },
  })
  .post('/users/:user_id/unban', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UnbanUserParams,
    response: { 200: 'User', 402: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Unban a user',
      description: 'Removes the ban mark from the given user.',
      operationId: 'UnbanUser',
    },
  })
  .post('/users/ban', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.UsersBanBody,
    response: { 200: UsersModel.UsersBanResponse200, 400: 'ClerkErrors', 402: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Ban multiple users',
      description:
        'Marks multiple users as banned, which means that all their sessions are revoked and they are not allowed to sign in again.',
      operationId: 'UsersBan',
    },
  })
  .post('/users/unban', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.UsersUnbanBody,
    response: { 200: UsersModel.UsersUnbanResponse200, 400: 'ClerkErrors', 402: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Unban multiple users',
      description: 'Removes the ban mark from multiple users.',
      operationId: 'UsersUnban',
    },
  })
  .post('/users/:user_id/lock', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.LockUserParams,
    response: { 200: 'User', 403: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Lock a user',
      description:
        "Marks the given user as locked, which means they are not allowed to sign in again until the lock expires.\nLock duration can be configured in the instance's restrictions settings.",
      operationId: 'LockUser',
    },
  })
  .post('/users/:user_id/unlock', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UnlockUserParams,
    response: { 200: 'User', 403: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Unlock a user',
      description: 'Removes the lock from the given user.',
      operationId: 'UnlockUser',
    },
  })
  .post('/users/:user_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.MergeUserParams,
    body: UsersModel.MergeUserBody,
    response: {
      200: UsersModel.MergeUserResponse200,
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Merge another user into this user',
      description:
        "Moves the identifications, connected accounts, passkeys, TOTP, backup codes, organization\nmemberships, membership requests, suggestions and metadata of the user in `from_user_id` onto the\nuser in the path, then deletes the `from_user_id` user.\nWhere both users have a value, the user in the path keeps its own. First and last name, profile\nimage, `external_id`, and the password are taken from the `from_user_id` user only where the user in\nthe path has none, so if it has no password, the `from_user_id` user's password signs in to it\nafterwards. When both users have the same\nidentifier, the verified copy is kept. The `from_user_id` user's sessions are revoked.\nWith `dry_run`, the merge is computed and returned but nothing is changed.\n\nA merge cannot be undone. The response's `deleted_user` is the `from_user_id` user as it was before\nthe merge, so store it if you may need it. It does not include passwords, TOTP secrets, backup codes,\npasskeys or connected-account tokens, which cannot be restored. Use `dry_run` to preview a merge.\n\nThe merge sends a `user.merged` webhook alongside `user.updated` and `user.deleted`. Webhooks are not\ndelivered in order, so `user.updated` (the user now owning the `from_user_id` user's emails) can arrive\nbefore `user.deleted`; handle `user.merged` by moving the `from_user_id` user's data to the user rather\nthan relying on that order. Moved organization memberships keep their ID, so their\n`organizationMembership.updated` webhook carries the same membership ID with a different user.\n\nSome users cannot be merged. The request then fails with a 409 `user_merge_not_allowed` error whose\n`meta.reasons` lists every reason that applies:\n- `user_banned`, `from_user_banned`: either user is banned.\n- `user_directory_managed`, `from_user_directory_managed`: either user is linked to a SCIM directory.\n- `from_user_enterprise_account`: the `from_user_id` user has a SAML or enterprise SSO account.\n- `from_user_billing_payer`: the `from_user_id` user is a billing payer.\n- `from_user_student_pack`: the `from_user_id` user has claimed a student pack.\n- `too_many_resources`: the users have too many identifications and organization memberships, requests\n  and suggestions combined to merge in one request. This reason is returned on its own.\n- `same_user`: `from_user_id` is the user in the path.",
      operationId: 'MergeUser',
    },
  })
  .post('/users/:user_id/profile_image', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.SetUserProfileImageParams,
    body: UsersModel.SetUserProfileImageBody,
    response: { 200: 'User', 400: 'ClerkErrors', 401: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Set user profile image',
      description: "Update a user's profile image",
      operationId: 'SetUserProfileImage',
    },
  })
  .delete('/users/:user_id/profile_image', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserProfileImageParams,
    response: { 200: 'User', 404: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Delete user profile image',
      description: "Delete a user's profile image",
      operationId: 'DeleteUserProfileImage',
    },
  })
  .put('/users/:user_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.ReplaceUserMetadataParams,
    body: UsersModel.ReplaceUserMetadataBody,
    response: {
      200: 'User',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: "Replace a user's metadata",
      description:
        "Replace a user's metadata attributes with the provided values.\n\nUnlike `PATCH /v1/users/{user_id}/metadata` (merge semantics), this endpoint\nreplaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are\nleft unchanged.\n\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you\nexplicitly intend to overwrite a metadata field wholesale.",
      operationId: 'ReplaceUserMetadata',
    },
  })
  .patch('/users/:user_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserMetadataParams,
    body: UsersModel.UpdateUserMetadataBody,
    response: {
      200: 'User',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: "Merge and update a user's metadata",
      description:
        "Update a user's metadata attributes by merging existing values with the provided parameters.\n\nThis endpoint behaves differently than the *Update a user* endpoint.\nMetadata values will not be replaced entirely.\nInstead, a deep merge will be performed.\nDeep means that any nested JSON objects will be merged as well.\n\nYou can remove metadata keys at any level by setting their value to `null`.",
      operationId: 'UpdateUserMetadata',
    },
  })
  .get('/users/:user_id/billing/subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserBillingSubscriptionParams,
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
      tags: ['Users', 'Billing'],
      summary: "Retrieve a user's billing subscription",
      description:
        'Retrieves the billing subscription for the specified user.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the user is subscribed to.',
      operationId: 'GetUserBillingSubscription',
    },
  })
  .get('/users/:user_id/billing/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserBillingCreditBalanceParams,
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
      tags: ['Users', 'Billing'],
      summary: "Retrieve a user's credit balance",
      description:
        'Retrieves the current credit balance for the specified user.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges',
      operationId: 'GetUserBillingCreditBalance',
    },
  })
  .post('/users/:user_id/billing/credits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.AdjustUserBillingCreditBalanceParams,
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
      tags: ['Users', 'Billing'],
      summary: "Adjust a user's credit balance",
      description:
        'Increases or decreases the credit balance for the specified user.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      operationId: 'AdjustUserBillingCreditBalance',
    },
  })
  .get('/users/:user_id/oauth_access_tokens/:provider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetOAuthAccessTokenParams,
    query: UsersModel.GetOAuthAccessTokenQuery,
    response: {
      200: 'OAuthAccessToken',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve the OAuth access token of a user',
      description:
        'Fetch the corresponding OAuth access token for a user that has previously authenticated with a particular OAuth provider.\nFor OAuth 2.0, if the access token has expired and we have a corresponding refresh token, the access token will be refreshed transparently the new one will be returned.\nIf another request is still refreshing the token, this endpoint may return HTTP 409 with the `resource_locked` error code. Retry the request after a short delay.',
      operationId: 'GetOAuthAccessToken',
    },
  })
  .get('/users/:user_id/organization_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UsersGetOrganizationMembershipsParams,
    query: UsersModel.UsersGetOrganizationMembershipsQuery,
    response: { 200: 'OrganizationMemberships', 403: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve all memberships for a user',
      description: "Retrieve a paginated list of the user's organization memberships",
      operationId: 'UsersGetOrganizationMemberships',
    },
  })
  .get('/users/:user_id/organization_invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UsersGetOrganizationInvitationsParams,
    query: UsersModel.UsersGetOrganizationInvitationsQuery,
    response: {
      200: 'OrganizationInvitationsWithPublicOrganizationData',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Retrieve all invitations for a user',
      description: "Retrieve a paginated list of the user's organization invitations",
      operationId: 'UsersGetOrganizationInvitations',
    },
  })
  .post('/users/:user_id/remove_password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.RemoveUserPasswordParams,
    body: UsersModel.RemoveUserPasswordBody,
    response: {
      200: 'User',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: "Remove a user's password",
      description:
        "Removes the password credential from the given user. This is a privileged operation and does not require the user's current password. Password removal is allowed even when the user has no other sign-in method configured.\n\nIf the user does not have a password, the user is returned unchanged and no password-deletion or user-update event is emitted. By default, existing sessions remain active. Set `sign_out_of_other_sessions` to `true` to revoke sessions active when the request is processed.",
      operationId: 'RemoveUserPassword',
    },
  })
  .post('/users/:user_id/verify_password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.VerifyPasswordParams,
    body: UsersModel.VerifyPasswordBody,
    response: {
      200: UsersModel.VerifyPasswordResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Verify the password of a user',
      description:
        "Check that the user's password matches the supplied input.\nUseful for custom auth flows and re-verification.",
      operationId: 'VerifyPassword',
    },
  })
  .post('/users/:user_id/verify_totp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.VerifyTOTPParams,
    body: UsersModel.VerifyTOTPBody,
    response: {
      200: UsersModel.VerifyTOTPResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Verify a TOTP or backup code for a user',
      description:
        'Verify that the provided TOTP or backup code is valid for the user.\nVerifying a backup code will result it in being consumed (i.e. it will\nbecome invalid).\nUseful for custom auth flows and re-verification.',
      operationId: 'VerifyTOTP',
    },
  })
  .delete('/users/:user_id/mfa', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DisableMFAParams,
    response: { 200: UsersModel.DisableMFAResponse200, 404: 'ClerkErrors', 500: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: "Disable a user's MFA methods",
      description:
        "Disable all of a user's MFA methods (e.g. OTP sent via SMS, TOTP on their authenticator app) at once.",
      operationId: 'DisableMFA',
    },
  })
  .delete('/users/:user_id/backup_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteBackupCodeParams,
    response: {
      200: UsersModel.DeleteBackupCodeResponse200,
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: "Disable all user's Backup codes",
      description: "Disable all of a user's backup codes.",
      operationId: 'DeleteBackupCode',
    },
  })
  .delete('/users/:user_id/passkeys/:passkey_identification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserPasskeyDeleteParams,
    response: { 200: 'DeletedObject', 403: 'ClerkErrors', 404: 'ClerkErrors', 500: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user passkey',
      description:
        'Delete the passkey identification for a given user. The user is notified through email or SMS unless the passkey registration was never completed.',
      operationId: 'UserPasskeyDelete',
    },
  })
  .get('/users/:user_id/trusted_devices', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.ListUserTrustedDevicesParams,
    response: {
      200: UsersModel.ListUserTrustedDevicesResponse200,
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: "List a user's trusted devices",
      description: 'Returns the active trusted devices enrolled by the user.',
      operationId: 'ListUserTrustedDevices',
    },
  })
  .delete('/users/:user_id/trusted_devices/:trusted_device_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.RevokeUserTrustedDeviceParams,
    response: { 200: 'TrustedDevice', 403: 'ClerkErrors', 404: 'ClerkErrors', 500: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: "Revoke a user's trusted device",
      description: 'Revokes an active trusted device enrolled by the user.',
      operationId: 'RevokeUserTrustedDevice',
    },
  })
  .delete('/users/:user_id/web3_wallets/:web3_wallet_identification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UserWeb3WalletDeleteParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user web3 wallet',
      description: 'Delete the web3 wallet identification for a given user.',
      operationId: 'UserWeb3WalletDelete',
    },
  })
  .delete('/users/:user_id/totp', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteTOTPParams,
    response: { 200: UsersModel.DeleteTOTPResponse200, 404: 'ClerkErrors', 500: 'ClerkErrors' },
    detail: {
      tags: ['Users'],
      summary: "Delete all the user's TOTPs",
      description: "Deletes all of the user's TOTPs.",
      operationId: 'DeleteTOTP',
    },
  })
  .delete('/users/:user_id/external_accounts/:external_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteExternalAccountParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete External Account',
      description: 'Delete an external account by ID.',
      operationId: 'DeleteExternalAccount',
    },
  })
