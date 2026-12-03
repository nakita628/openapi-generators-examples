import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  APIKeyRequestSchema,
  ActionRequestSchema,
  ApplicationOAuthScopeRequestSchema,
  ApplicationRequestSchema,
  ApplicationSearchRequestSchema,
  AuditLogRequestSchema,
  AuditLogSearchRequestSchema,
  ChangePasswordRequestSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdDomainOAuthScopeRequestSchema,
  CimdDomainRequestSchema,
  CimdDomainSearchRequestSchema,
  ConnectorRequestSchema,
  ConsentRequestSchema,
  ConsentSearchRequestSchema,
  EmailTemplateRequestSchema,
  EmailTemplateSearchRequestSchema,
  EntityGrantRequestSchema,
  EntityGrantSearchRequestSchema,
  EntityRequestSchema,
  EntitySearchRequestSchema,
  EntityTypeRequestSchema,
  EntityTypeSearchRequestSchema,
  EventLogSearchRequestSchema,
  FamilyEmailRequestSchema,
  FamilyRequestSchema,
  ForgotPasswordRequestSchema,
  FormFieldRequestSchema,
  FormRequestSchema,
  GroupMemberSearchRequestSchema,
  GroupRequestSchema,
  GroupSearchRequestSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListSearchRequestSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderRequestSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderStartLoginRequestSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  JWTVendRequestSchema,
  KeyRequestSchema,
  KeySearchRequestSchema,
  LambdaRequestSchema,
  LambdaSearchRequestSchema,
  LoginPingRequestSchema,
  LoginRecordSearchRequestSchema,
  LoginRequestSchema,
  LogoutRequestSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MessageTemplateRequestSchema,
  MessengerRequestSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewRequestSchema,
  ReactorRequestSchema,
  RefreshRequestSchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenRevokeRequestSchema,
  RegistrationDeleteRequestSchema,
  RegistrationRequestSchema,
  ReindexRequestSchema,
  SearchRequestSchema,
  SendRequestSchema,
  SystemConfigurationRequestSchema,
  TenantDeleteRequestSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  TenantRequestSchema,
  TenantSearchRequestSchema,
  ThemeRequestSchema,
  ThemeSearchRequestSchema,
  TwoFactorDisableRequestSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorRequestSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorUpdateRequestSchema,
  UserActionReasonRequestSchema,
  UserActionRequestSchema,
  UserCommentRequestSchema,
  UserCommentSearchRequestSchema,
  UserConsentRequestSchema,
  UserDeleteRequestSchema,
  UserDeleteSingleRequestSchema,
  UserRequestSchema,
  VerifyCompleteRequestSchema,
  VerifyEmailRequestSchema,
  VerifyRegistrationRequestSchema,
  VerifyRequestSchema,
  VerifySendRequestSchema,
  VerifyStartRequestSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnStartRequestSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookRequestSchema,
  WebhookSearchRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post('/api/api-key', sValidator('json', APIKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/api-key/:keyId', sValidator('param', v.object({ keyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/api-key/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/api-key/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/api-key/:keyId', sValidator('param', v.object({ keyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/api-key/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', APIKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application',
    sValidator('query', v.partial(v.object({ inactive: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/application/search', sValidator('json', ApplicationSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/application/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator('query', v.partial(v.object({ reactivate: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator('query', v.partial(v.object({ hardDelete: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', v.object({ applicationId: v.string(), roleId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', v.object({ applicationId: v.string(), roleId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', v.object({ applicationId: v.string(), roleId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    sValidator('param', v.object({ applicationId: v.string(), roleId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope',
    sValidator('param', v.object({ applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', v.object({ applicationId: v.string(), scopeId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', v.object({ applicationId: v.string(), scopeId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', v.object({ applicationId: v.string(), scopeId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', v.object({ applicationId: v.string(), scopeId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    sValidator('param', v.object({ applicationId: v.string(), scopeId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ApplicationOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cimd/domain', (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain', sValidator('json', CimdDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/cimd/domain/search', sValidator('json', CimdDomainSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cimd/domain/:domainId',
    sValidator('param', v.object({ domainId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId',
    sValidator('param', v.object({ domainId: v.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId',
    sValidator('param', v.object({ domainId: v.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId',
    sValidator('param', v.object({ domainId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId',
    sValidator('param', v.object({ domainId: v.string() })),
    sValidator('json', CimdDomainRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    sValidator('param', v.object({ domainId: v.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', v.object({ domainId: v.string(), scopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', v.object({ domainId: v.string(), scopeId: v.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', v.object({ domainId: v.string(), scopeId: v.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', v.object({ domainId: v.string(), scopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    sValidator('param', v.object({ domainId: v.string(), scopeId: v.string() })),
    sValidator('json', CimdDomainOAuthScopeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/registration/search',
    sValidator('json', CimdClientRegistrationSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/registration/:registrationId',
    sValidator('param', v.object({ registrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    sValidator('param', v.object({ registrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/connector', (c) => { throw new Error('Not implemented') })
  .post('/api/connector', sValidator('json', ConnectorRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/connector/:connectorId',
    sValidator('param', v.object({ connectorId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/connector/:connectorId',
    sValidator('param', v.object({ connectorId: v.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector/:connectorId',
    sValidator('param', v.object({ connectorId: v.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/connector/:connectorId',
    sValidator('param', v.object({ connectorId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connector/:connectorId',
    sValidator('param', v.object({ connectorId: v.string() })),
    sValidator('json', ConnectorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/consent/search', sValidator('json', ConsentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/consent/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/consent/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent/:consentId',
    sValidator('param', v.object({ consentId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', ConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/send/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator('json', SendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/email/template/preview', sValidator('json', PreviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/email/template/search',
    sValidator('json', EmailTemplateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/email/template/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    sValidator('param', v.object({ emailTemplateId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EmailTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/grant/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          entityId: v.string(),
          name: v.string(),
          userId: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/grant/search', sValidator('json', EntityGrantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/search',
    sValidator('query', v.partial(v.object({ ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/entity/search', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/search', sValidator('json', EntitySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/entity/type', (c) => { throw new Error('Not implemented') })
  .post('/api/entity/type', sValidator('json', EntityTypeRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/entity/type/search', sValidator('json', EntityTypeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/entity/type/:entityTypeId',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    sValidator('param', v.object({ entityTypeId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', v.object({ entityTypeId: v.string(), permissionId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', v.object({ entityTypeId: v.string(), permissionId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', v.object({ entityTypeId: v.string(), permissionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    sValidator('param', v.object({ entityTypeId: v.string(), permissionId: v.string() })),
    sValidator('json', EntityTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId/grant',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator('query', v.partial(v.object({ recipientEntityId: v.string(), userId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId/grant',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', EntityGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId/grant',
    sValidator('param', v.object({ entityId: v.string() })),
    sValidator('query', v.partial(v.object({ recipientEntityId: v.string(), userId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form', (c) => { throw new Error('Not implemented') })
  .post('/api/form', sValidator('json', FormRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/form/field', (c) => { throw new Error('Not implemented') })
  .post('/api/form/field', sValidator('json', FormFieldRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/form/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', FormFieldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/form/:formId', sValidator('param', v.object({ formId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/form/:formId',
    sValidator('param', v.object({ formId: v.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/:formId',
    sValidator('param', v.object({ formId: v.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/form/:formId', sValidator('param', v.object({ formId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/form/:formId',
    sValidator('param', v.object({ formId: v.string() })),
    sValidator('json', FormRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/group/member', sValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member', sValidator('json', MemberRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/group/member', sValidator('json', MemberDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/member/search', sValidator('json', GroupMemberSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/group/search', sValidator('json', GroupSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/group/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/group/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', GroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider',
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity-provider', sValidator('json', IdentityProviderRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/identity-provider/link',
    sValidator(
      'query',
      v.partial(
        v.object({
          identityProviderId: v.string(),
          userId: v.string(),
          identityProviderUserId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/link',
    sValidator('json', IdentityProviderLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/link',
    sValidator(
      'query',
      v.partial(
        v.object({
          identityProviderId: v.string(),
          identityProviderUserId: v.string(),
          userId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    sValidator('param', v.object({ pendingLinkId: v.string() })),
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/login',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', IdentityProviderLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/lookup',
    sValidator('query', v.partial(v.object({ domain: v.string(), tenantId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          applicationId: v.string(),
          name: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
          tenantId: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/search',
    sValidator('json', IdentityProviderSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/start',
    sValidator('json', IdentityProviderStartLoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/test',
    sValidator('query', v.partial(v.object({ connectionTestId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/test',
    sValidator('json', IdentityProviderConnectionTestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', v.object({ identityProviderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', v.object({ identityProviderId: v.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', v.object({ identityProviderId: v.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', v.object({ identityProviderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    sValidator('param', v.object({ identityProviderId: v.string() })),
    sValidator('json', IdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/identity/verify', sValidator('json', VerifyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/complete', sValidator('json', VerifyCompleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/send', sValidator('json', VerifySendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/identity/verify/start', sValidator('json', VerifyStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/integration', (c) => { throw new Error('Not implemented') })
  .put('/api/integration', sValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/integration', sValidator('json', IntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/ip-acl', sValidator('json', IPAccessControlListRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ip-acl/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ip-acl/search', sValidator('json', IPAccessControlListSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', v.object({ accessControlListId: v.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', v.object({ accessControlListId: v.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    sValidator('param', v.object({ accessControlListId: v.string() })),
    sValidator('json', IPAccessControlListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator('param', v.object({ ipAccessControlListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    sValidator('param', v.object({ ipAccessControlListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/issue',
    sValidator(
      'query',
      v.partial(v.object({ applicationId: v.string(), refreshToken: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/public-key',
    sValidator('query', v.partial(v.object({ applicationId: v.string(), kid: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/reconcile', sValidator('json', IdentityProviderLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/jwt/refresh',
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/jwt/refresh', sValidator('json', RefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/jwt/refresh',
    sValidator(
      'query',
      v.partial(v.object({ userId: v.string(), applicationId: v.string(), token: v.string() })),
    ),
    sValidator('json', RefreshTokenRevokeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/jwt/validate', (c) => { throw new Error('Not implemented') })
  .post('/api/jwt/vend', sValidator('json', JWTVendRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key', (c) => { throw new Error('Not implemented') })
  .post('/api/key/generate', sValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/generate/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/import', sValidator('json', KeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/key/import/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          algorithm: v.string(),
          name: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/key/search', sValidator('json', KeySearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/key/:keyId', sValidator('param', v.object({ keyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/key/:keyId',
    sValidator('param', v.object({ keyId: v.string() })),
    sValidator('json', KeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/key/:keyId', sValidator('param', v.object({ keyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/lambda', sValidator('query', v.partial(v.object({ type: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/api/lambda', sValidator('json', LambdaRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/lambda/search', sValidator('json', LambdaSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/lambda/:lambdaId', sValidator('param', v.object({ lambdaId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/lambda/:lambdaId',
    sValidator('param', v.object({ lambdaId: v.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/:lambdaId',
    sValidator('param', v.object({ lambdaId: v.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/:lambdaId',
    sValidator('param', v.object({ lambdaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lambda/:lambdaId',
    sValidator('param', v.object({ lambdaId: v.string() })),
    sValidator('json', LambdaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', LoginPingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', LoginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login/:userId/:applicationId',
    sValidator('param', v.object({ userId: v.string(), applicationId: v.string() })),
    sValidator('query', v.partial(v.object({ ipAddress: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    sValidator('query', v.partial(v.object({ global: v.string(), refreshToken: v.string() }))),
    sValidator('json', LogoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/message/template', (c) => { throw new Error('Not implemented') })
  .post('/api/message/template', sValidator('json', MessageTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/message/template/preview',
    sValidator('json', PreviewMessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template/:messageTemplateId',
    sValidator('param', v.object({ messageTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/message/template/:messageTemplateId',
    sValidator('param', v.object({ messageTemplateId: v.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/:messageTemplateId',
    sValidator('param', v.object({ messageTemplateId: v.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    sValidator('param', v.object({ messageTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    sValidator('param', v.object({ messageTemplateId: v.string() })),
    sValidator('json', MessageTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/messenger', (c) => { throw new Error('Not implemented') })
  .post('/api/messenger', sValidator('json', MessengerRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/messenger/:messengerId',
    sValidator('param', v.object({ messengerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messenger/:messengerId',
    sValidator('param', v.object({ messengerId: v.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger/:messengerId',
    sValidator('param', v.object({ messengerId: v.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messenger/:messengerId',
    sValidator('param', v.object({ messengerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messenger/:messengerId',
    sValidator('param', v.object({ messengerId: v.string() })),
    sValidator('json', MessengerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/passwordless/login', sValidator('json', PasswordlessLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/send', sValidator('json', PasswordlessSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/passwordless/start', sValidator('json', PasswordlessStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/reactor', (c) => { throw new Error('Not implemented') })
  .put('/api/reactor', (c) => { throw new Error('Not implemented') })
  .post('/api/reactor', sValidator('json', ReactorRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/reactor', (c) => { throw new Error('Not implemented') })
  .get('/api/reactor/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/report/daily-active-user',
    sValidator(
      'query',
      v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/login',
    sValidator(
      'query',
      v.partial(
        v.object({
          applicationId: v.string(),
          loginId: v.string(),
          start: v.string(),
          end: v.string(),
          loginIdTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          userId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/monthly-active-user',
    sValidator(
      'query',
      v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/registration',
    sValidator(
      'query',
      v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/totals',
    sValidator(
      'query',
      v.partial(
        v.object({
          excludes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/status', (c) => { throw new Error('Not implemented') })
  .get('/api/system-configuration', (c) => { throw new Error('Not implemented') })
  .put('/api/system-configuration', sValidator('json', SystemConfigurationRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/system-configuration',
    sValidator('json', SystemConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/audit-log', sValidator('json', AuditLogRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/system/audit-log/search', sValidator('json', AuditLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/audit-log/:auditLogId',
    sValidator('param', v.object({ auditLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/event-log/search', sValidator('json', EventLogSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/event-log/:eventLogId',
    sValidator('param', v.object({ eventLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/login-record/search',
    sValidator('json', LoginRecordSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/reindex', (c) => { throw new Error('Not implemented') })
  .post('/api/system/reindex', sValidator('json', ReindexRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/system/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    sValidator('param', v.object({ webhookAttemptLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/webhook-event-log/search',
    sValidator('json', WebhookEventLogSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    sValidator('param', v.object({ webhookEventLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant-manager', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/tenant-manager',
    sValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager',
    sValidator('json', TenantManagerConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', v.object({ type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('json', TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/tenant/password-validation-rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/tenant/search', sValidator('json', TenantSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tenant/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    sValidator('query', v.partial(v.object({ async: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TenantDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant/:tenantId',
    sValidator('param', v.object({ tenantId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', TenantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/theme', (c) => { throw new Error('Not implemented') })
  .post('/api/theme', sValidator('json', ThemeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/theme/search', sValidator('json', ThemeSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/theme/:themeId', sValidator('param', v.object({ themeId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/theme/:themeId',
    sValidator('param', v.object({ themeId: v.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/:themeId',
    sValidator('param', v.object({ themeId: v.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/theme/:themeId', sValidator('param', v.object({ themeId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/theme/:themeId',
    sValidator('param', v.object({ themeId: v.string() })),
    sValidator('json', ThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/login', sValidator('json', TwoFactorLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/two-factor/secret', (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/send', sValidator('json', TwoFactorSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/two-factor/send/:twoFactorId',
    sValidator('param', v.object({ twoFactorId: v.string() })),
    sValidator('json', TwoFactorSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/two-factor/start', sValidator('json', TwoFactorStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/two-factor/status', sValidator('json', TwoFactorStatusRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    sValidator('param', v.object({ twoFactorTrustId: v.string() })),
    sValidator('query', v.partial(v.object({ userId: v.string(), applicationId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          verificationId: v.string(),
          username: v.string(),
          loginId: v.string(),
          loginIdTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          email: v.string(),
          changePasswordId: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action',
    sValidator('query', v.partial(v.object({ inactive: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-action-reason', (c) => { throw new Error('Not implemented') })
  .post('/api/user-action-reason', sValidator('json', UserActionReasonRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', v.object({ userActionReasonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', v.object({ userActionReasonId: v.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', v.object({ userActionReasonId: v.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', v.object({ userActionReasonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    sValidator('param', v.object({ userActionReasonId: v.string() })),
    sValidator('json', UserActionReasonRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action/:userActionId',
    sValidator('param', v.object({ userActionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action/:userActionId',
    sValidator('param', v.object({ userActionId: v.string() })),
    sValidator('query', v.partial(v.object({ reactivate: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action/:userActionId',
    sValidator('param', v.object({ userActionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action/:userActionId',
    sValidator('param', v.object({ userActionId: v.string() })),
    sValidator('query', v.partial(v.object({ hardDelete: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action/:userActionId',
    sValidator('param', v.object({ userActionId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action',
    sValidator(
      'query',
      v.partial(v.object({ userId: v.string(), active: v.string(), preventingLogin: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/action', sValidator('json', ActionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/action/:actionId',
    sValidator('param', v.object({ actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/action/:actionId',
    sValidator('param', v.object({ actionId: v.string() })),
    sValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/action/:actionId',
    sValidator('param', v.object({ actionId: v.string() })),
    sValidator('json', ActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/bulk',
    sValidator(
      'query',
      v.partial(v.object({ userId: v.string(), dryRun: v.string(), hardDelete: v.string() })),
    ),
    sValidator('json', UserDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password',
    sValidator(
      'query',
      v.partial(
        v.object({
          loginId: v.string(),
          loginIdTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ipAddress: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/change-password', sValidator('json', ChangePasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/change-password/:changePasswordId',
    sValidator('param', v.object({ changePasswordId: v.string() })),
    sValidator('query', v.partial(v.object({ ipAddress: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    sValidator('param', v.object({ changePasswordId: v.string() })),
    sValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserCommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/comment/search', sValidator('json', UserCommentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/comment/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent',
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/consent', sValidator('json', UserConsentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/consent/:userConsentId',
    sValidator('param', v.object({ userConsentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/consent/:userConsentId',
    sValidator('param', v.object({ userConsentId: v.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent/:userConsentId',
    sValidator('param', v.object({ userConsentId: v.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/consent/:userConsentId',
    sValidator('param', v.object({ userConsentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/consent/:userConsentId',
    sValidator('param', v.object({ userConsentId: v.string() })),
    sValidator('json', UserConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family',
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/pending',
    sValidator('query', v.partial(v.object({ parentEmail: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/family/request', sValidator('json', FamilyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/family/:familyId',
    sValidator('param', v.object({ familyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/family/:familyId',
    sValidator('param', v.object({ familyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/:familyId',
    sValidator('param', v.object({ familyId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', FamilyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    sValidator('param', v.object({ familyId: v.string(), userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/forgot-password', sValidator('json', ForgotPasswordRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/user/import', sValidator('json', ImportRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/recent-login',
    sValidator(
      'query',
      v.partial(v.object({ userId: v.string(), offset: v.string(), limit: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/refresh-token/import',
    sValidator('json', RefreshTokenImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/registration/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/registration/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', RegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    sValidator('param', v.object({ userId: v.string(), applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    sValidator('param', v.object({ userId: v.string(), applicationId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', RegistrationDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/search', sValidator('query', v.partial(v.object({ ids: v.string() }))), (c) => { throw new Error('Not implemented') })
  .put('/api/user/search', (c) => { throw new Error('Not implemented') })
  .post('/api/user/search', sValidator('json', SearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/two-factor/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', TwoFactorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', TwoFactorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/two-factor/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.partial(v.object({ methodId: v.string(), code: v.string() }))),
    sValidator('json', TwoFactorDisableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-email',
    sValidator(
      'query',
      v.partial(
        v.object({ applicationId: v.string(), email: v.string(), sendVerifyEmail: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/user/verify-email', sValidator('json', VerifyEmailRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user/verify-registration',
    sValidator(
      'query',
      v.partial(
        v.object({
          email: v.string(),
          applicationId: v.string(),
          sendVerifyPasswordEmail: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-registration',
    sValidator('json', VerifyRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.partial(v.object({ reactivate: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.partial(v.object({ hardDelete: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserDeleteSingleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-fusionauth-tenantid': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', UserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/webauthn', sValidator('query', v.partial(v.object({ userId: v.string() }))), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/webauthn',
    sValidator('query', v.partial(v.object({ userId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/assert', sValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/import',
    sValidator('json', WebAuthnCredentialImportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/login', sValidator('json', WebAuthnLoginRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/webauthn/register/complete',
    sValidator('json', WebAuthnRegisterCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/start',
    sValidator('json', WebAuthnRegisterStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webauthn/start', sValidator('json', WebAuthnStartRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/webauthn/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/webauthn/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/webhook', (c) => { throw new Error('Not implemented') })
  .post('/api/webhook', sValidator('json', WebhookRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          description: v.string(),
          numberOfResults: v.string(),
          orderBy: v.string(),
          startRow: v.string(),
          tenantId: v.string(),
          url: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/webhook/search', sValidator('json', WebhookSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/webhook/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhook/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhook/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhook/:webhookId',
    sValidator('param', v.object({ webhookId: v.string() })),
    sValidator('json', WebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
