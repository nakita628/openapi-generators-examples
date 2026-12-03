import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  APIKeyRequestSchema,
  APIKeyResponseSchema,
  ActionRequestSchema,
  ActionResponseSchema,
  ApplicationOAuthScopeRequestSchema,
  ApplicationOAuthScopeResponseSchema,
  ApplicationRequestSchema,
  ApplicationResponseSchema,
  ApplicationSearchRequestSchema,
  ApplicationSearchResponseSchema,
  AuditLogRequestSchema,
  AuditLogResponseSchema,
  AuditLogSearchRequestSchema,
  AuditLogSearchResponseSchema,
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  CimdClientRegistrationResponseSchema,
  CimdClientRegistrationSearchRequestSchema,
  CimdClientRegistrationSearchResponseSchema,
  CimdDomainOAuthScopeRequestSchema,
  CimdDomainOAuthScopeResponseSchema,
  CimdDomainRequestSchema,
  CimdDomainResponseSchema,
  CimdDomainSearchRequestSchema,
  CimdDomainSearchResponseSchema,
  ConnectorRequestSchema,
  ConnectorResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  ConsentSearchRequestSchema,
  ConsentSearchResponseSchema,
  DailyActiveUserReportResponseSchema,
  EmailTemplateRequestSchema,
  EmailTemplateResponseSchema,
  EmailTemplateSearchRequestSchema,
  EmailTemplateSearchResponseSchema,
  EntityGrantRequestSchema,
  EntityGrantResponseSchema,
  EntityGrantSearchRequestSchema,
  EntityGrantSearchResponseSchema,
  EntityRequestSchema,
  EntityResponseSchema,
  EntitySearchRequestSchema,
  EntitySearchResponseSchema,
  EntityTypeRequestSchema,
  EntityTypeResponseSchema,
  EntityTypeSearchRequestSchema,
  EntityTypeSearchResponseSchema,
  ErrorsSchema,
  EventLogResponseSchema,
  EventLogSearchRequestSchema,
  EventLogSearchResponseSchema,
  FamilyEmailRequestSchema,
  FamilyRequestSchema,
  FamilyResponseSchema,
  ForgotPasswordRequestSchema,
  ForgotPasswordResponseSchema,
  FormFieldRequestSchema,
  FormFieldResponseSchema,
  FormRequestSchema,
  FormResponseSchema,
  GroupMemberSearchRequestSchema,
  GroupMemberSearchResponseSchema,
  GroupRequestSchema,
  GroupResponseSchema,
  GroupSearchRequestSchema,
  GroupSearchResponseSchema,
  IPAccessControlListRequestSchema,
  IPAccessControlListResponseSchema,
  IPAccessControlListSearchRequestSchema,
  IPAccessControlListSearchResponseSchema,
  IdentityProviderConnectionTestRequestSchema,
  IdentityProviderConnectionTestResponseSchema,
  IdentityProviderLinkRequestSchema,
  IdentityProviderLinkResponseSchema,
  IdentityProviderLoginRequestSchema,
  IdentityProviderPendingLinkResponseSchema,
  IdentityProviderRequestSchema,
  IdentityProviderResponseSchema,
  IdentityProviderSearchRequestSchema,
  IdentityProviderSearchResponseSchema,
  IdentityProviderStartLoginRequestSchema,
  IdentityProviderStartLoginResponseSchema,
  ImportRequestSchema,
  IntegrationRequestSchema,
  IntegrationResponseSchema,
  IssueResponseSchema,
  JWTRefreshResponseSchema,
  JWTVendRequestSchema,
  JWTVendResponseSchema,
  KeyRequestSchema,
  KeyResponseSchema,
  KeySearchRequestSchema,
  KeySearchResponseSchema,
  LambdaRequestSchema,
  LambdaResponseSchema,
  LambdaSearchRequestSchema,
  LambdaSearchResponseSchema,
  LoginPingRequestSchema,
  LoginRecordSearchRequestSchema,
  LoginRecordSearchResponseSchema,
  LoginReportResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LogoutRequestSchema,
  LookupResponseSchema,
  MemberDeleteRequestSchema,
  MemberRequestSchema,
  MemberResponseSchema,
  MessageTemplateRequestSchema,
  MessageTemplateResponseSchema,
  MessengerRequestSchema,
  MessengerResponseSchema,
  MonthlyActiveUserReportResponseSchema,
  OAuthConfigurationResponseSchema,
  PasswordValidationRulesResponseSchema,
  PasswordlessLoginRequestSchema,
  PasswordlessSendRequestSchema,
  PasswordlessStartRequestSchema,
  PasswordlessStartResponseSchema,
  PendingResponseSchema,
  PreviewMessageTemplateRequestSchema,
  PreviewMessageTemplateResponseSchema,
  PreviewRequestSchema,
  PreviewResponseSchema,
  PublicKeyResponseSchema,
  ReactorMetricsResponseSchema,
  ReactorRequestSchema,
  ReactorResponseSchema,
  RecentLoginResponseSchema,
  RefreshRequestSchema,
  RefreshTokenImportRequestSchema,
  RefreshTokenResponseSchema,
  RefreshTokenRevokeRequestSchema,
  RegistrationDeleteRequestSchema,
  RegistrationReportResponseSchema,
  RegistrationRequestSchema,
  RegistrationResponseSchema,
  ReindexRequestSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SecretResponseSchema,
  SendRequestSchema,
  SendResponseSchema,
  StatusResponseSchema,
  SystemConfigurationRequestSchema,
  SystemConfigurationResponseSchema,
  TenantDeleteRequestSchema,
  TenantManagerConfigurationRequestSchema,
  TenantManagerConfigurationResponseSchema,
  TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
  TenantRequestSchema,
  TenantResponseSchema,
  TenantSearchRequestSchema,
  TenantSearchResponseSchema,
  ThemeRequestSchema,
  ThemeResponseSchema,
  ThemeSearchRequestSchema,
  ThemeSearchResponseSchema,
  TotalsReportResponseSchema,
  TwoFactorDisableRequestSchema,
  TwoFactorLoginRequestSchema,
  TwoFactorRecoveryCodeResponseSchema,
  TwoFactorRequestSchema,
  TwoFactorResponseSchema,
  TwoFactorSendRequestSchema,
  TwoFactorStartRequestSchema,
  TwoFactorStartResponseSchema,
  TwoFactorStatusRequestSchema,
  TwoFactorStatusResponseSchema,
  TwoFactorUpdateRequestSchema,
  UserActionReasonRequestSchema,
  UserActionReasonResponseSchema,
  UserActionRequestSchema,
  UserActionResponseSchema,
  UserCommentRequestSchema,
  UserCommentResponseSchema,
  UserCommentSearchRequestSchema,
  UserCommentSearchResponseSchema,
  UserConsentRequestSchema,
  UserConsentResponseSchema,
  UserDeleteRequestSchema,
  UserDeleteResponseSchema,
  UserDeleteSingleRequestSchema,
  UserRequestSchema,
  UserResponseSchema,
  ValidateResponseSchema,
  VerifyCompleteRequestSchema,
  VerifyCompleteResponseSchema,
  VerifyEmailRequestSchema,
  VerifyEmailResponseSchema,
  VerifyRegistrationRequestSchema,
  VerifyRegistrationResponseSchema,
  VerifyRequestSchema,
  VerifySendRequestSchema,
  VerifyStartRequestSchema,
  VerifyStartResponseSchema,
  VersionResponseSchema,
  WebAuthnAssertResponseSchema,
  WebAuthnCredentialImportRequestSchema,
  WebAuthnCredentialResponseSchema,
  WebAuthnLoginRequestSchema,
  WebAuthnRegisterCompleteRequestSchema,
  WebAuthnRegisterCompleteResponseSchema,
  WebAuthnRegisterStartRequestSchema,
  WebAuthnRegisterStartResponseSchema,
  WebAuthnStartRequestSchema,
  WebAuthnStartResponseSchema,
  WebhookAttemptLogResponseSchema,
  WebhookEventLogResponseSchema,
  WebhookEventLogSearchRequestSchema,
  WebhookEventLogSearchResponseSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookSearchRequestSchema,
  WebhookSearchResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/api-key',
    describeRoute({
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      operationId: 'createAPIKey',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/api-key/:keyId',
    describeRoute({
      description: 'Retrieves an authentication API key for the given Id.',
      operationId: 'retrieveAPIKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/api-key/:keyId',
    describeRoute({
      description: 'Updates an API key with the given Id.',
      operationId: 'updateAPIKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/api-key/:keyId',
    describeRoute({
      description:
        'Creates an API key. You can optionally specify a unique Id for the key, if not provided one will be generated. an API key can only be created with equal or lesser authority. An API key cannot create another API key unless it is granted  to that API key.  If an API key is locked to a tenant, it can only create API Keys for that same tenant.',
      operationId: 'createAPIKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/api-key/:keyId',
    describeRoute({
      description: 'Deletes the API key for the given Id.',
      operationId: 'deleteAPIKeyWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/api-key/:keyId',
    describeRoute({
      description: 'Updates an API key with the given Id.',
      operationId: 'patchAPIKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIKeyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(APIKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application',
    describeRoute({
      description:
        'Retrieves all the applications that are currently inactive. OR Retrieves the application for the given Id or all the applications if the Id is null.',
      operationId: 'retrieveApplication',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application',
    describeRoute({
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      operationId: 'createApplication',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/search',
    describeRoute({
      description: 'Searches applications with the specified criteria and pagination.',
      operationId: 'searchApplicationsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ApplicationSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId',
    describeRoute({
      description:
        'Retrieves the application for the given Id or all the applications if the Id is null.',
      operationId: 'retrieveApplicationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId',
    describeRoute({
      description:
        'Updates the application with the given Id. OR Reactivates the application with the given Id.',
      operationId: 'updateApplicationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId',
    describeRoute({
      description:
        'Creates an application. You can optionally specify an Id for the application, if not provided one will be generated.',
      operationId: 'createApplicationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId',
    describeRoute({
      description:
        'Hard deletes an application. This is a dangerous operation and should not be used in most circumstances. This will delete the application, any registrations for that application, metrics and reports for the application, all the roles for the application, and any other data associated with the application. This operation could take a very long time, depending on the amount of data in your database. OR Deactivates the application with the given Id.',
      operationId: 'deleteApplicationWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId',
    describeRoute({
      description: 'Updates, via PATCH, the application with the given Id.',
      operationId: 'patchApplicationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/oauth-configuration',
    describeRoute({
      description:
        'Retrieves the Oauth2 configuration for the application for the given Application Id.',
      operationId: 'retrieveOauthConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthConfigurationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role',
    describeRoute({
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      operationId: 'createApplicationRole',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/role/:roleId',
    describeRoute({
      description: 'Updates the application role with the given Id for the application.',
      operationId: 'updateApplicationRoleWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/role/:roleId',
    describeRoute({
      description:
        'Creates a new role for an application. You must specify the Id of the application you are creating the role for. You can optionally specify an Id for the role inside the ApplicationRole object itself, if not provided one will be generated.',
      operationId: 'createApplicationRoleWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/role/:roleId',
    describeRoute({
      description:
        'Hard deletes an application role. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given role from all users that had it.',
      operationId: 'deleteApplicationRoleWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/role/:roleId',
    describeRoute({
      description:
        'Updates, via PATCH, the application role with the given Id for the application.',
      operationId: 'patchApplicationRoleWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope',
    describeRoute({
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createOAuthScope',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/application/:applicationId/scope/:scopeId',
    describeRoute({
      description: 'Retrieves a custom OAuth scope.',
      operationId: 'retrieveOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/application/:applicationId/scope/:scopeId',
    describeRoute({
      description: 'Updates the OAuth scope with the given Id for the application.',
      operationId: 'updateOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/application/:applicationId/scope/:scopeId',
    describeRoute({
      description:
        'Creates a new custom OAuth scope for an application. You must specify the Id of the application you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:applicationId/scope/:scopeId',
    describeRoute({
      description:
        "Hard deletes a custom OAuth scope. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the application's unknown scope policy.",
      operationId: 'deleteOAuthScopeWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/application/:applicationId/scope/:scopeId',
    describeRoute({
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the application.',
      operationId: 'patchOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationId: Schema.String, scopeId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplicationOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain',
    describeRoute({
      description: 'Retrieves all the CIMD domains for the tenant in context.',
      operationId: 'retrieveCimdDomainsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain',
    describeRoute({
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      operationId: 'createCimdDomain',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/search',
    describeRoute({
      description: 'Searches the CIMD domains with the specified criteria and pagination.',
      operationId: 'searchCimdDomainsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CimdDomainSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId',
    describeRoute({
      description: 'Retrieves the CIMD domain for the given Id.',
      operationId: 'retrieveCimdDomainWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId',
    describeRoute({
      description: 'Updates the CIMD domain with the given Id.',
      operationId: 'updateCimdDomainWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId',
    describeRoute({
      description:
        'Creates a CIMD domain. You can optionally provide an Id for the CIMD domain, if not provided one will be generated.',
      operationId: 'createCimdDomainWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId',
    describeRoute({
      description: 'Deletes the CIMD domain for the given Id.',
      operationId: 'deleteCimdDomainWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId',
    describeRoute({
      description: 'Updates, via PATCH, the CIMD domain with the given Id.',
      operationId: 'patchCimdDomainWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CimdDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope',
    describeRoute({
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createCimdDomainOAuthScope',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    describeRoute({
      description: 'Retrieves a custom OAuth scope for a CIMD Domain.',
      operationId: 'retrieveCimdDomainOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    describeRoute({
      description: 'Updates the OAuth scope with the given Id for the CIMD domain.',
      operationId: 'updateCimdDomainOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    describeRoute({
      description:
        'Creates a new custom OAuth scope for a CIMD Domain. You must specify the Id of the CIMD domain you are creating the scope for. You can optionally specify an Id for the OAuth scope on the URL, if not provided one will be generated.',
      operationId: 'createCimdDomainOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    describeRoute({
      description:
        "Hard deletes a custom OAuth scope for a CIMD Domain. OAuth workflows that are still requesting the deleted OAuth scope may fail depending on the CIMD domain's unknown scope policy.",
      operationId: 'deleteCimdDomainOAuthScopeWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/cimd/domain/:domainId/scope/:scopeId',
    describeRoute({
      description:
        'Updates, via PATCH, the custom OAuth scope with the given Id for the CIMD domain.',
      operationId: 'patchCimdDomainOAuthScopeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdDomainOAuthScopeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ domainId: Schema.String, scopeId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CimdDomainOAuthScopeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cimd/registration/search',
    describeRoute({
      description:
        'Searches the CIMD client registrations with the specified criteria and pagination.',
      operationId: 'searchCimdClientRegistrationsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CimdClientRegistrationSearchResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CimdClientRegistrationSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cimd/registration/:registrationId',
    describeRoute({
      description: 'Retrieves the CIMD client registration for the given Id.',
      operationId: 'retrieveCimdClientRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CimdClientRegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/cimd/registration/:registrationId',
    describeRoute({
      description:
        'Deletes the CIMD client registration for the given Id, along with its refresh tokens.',
      operationId: 'deleteCimdClientRegistrationWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ registrationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connector',
    describeRoute({
      description: 'Retrieves all the connectors.',
      operationId: 'retrieveConnectorsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector',
    describeRoute({
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      operationId: 'createConnector',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connector/:connectorId',
    describeRoute({
      description: 'Retrieves the connector with the given Id.',
      operationId: 'retrieveConnectorWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/connector/:connectorId',
    describeRoute({
      description: 'Updates the connector with the given Id.',
      operationId: 'updateConnectorWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connector/:connectorId',
    describeRoute({
      description:
        'Creates a connector.  You can optionally specify an Id for the connector, if not provided one will be generated.',
      operationId: 'createConnectorWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/connector/:connectorId',
    describeRoute({
      description: 'Deletes the connector for the given Id.',
      operationId: 'deleteConnectorWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connector/:connectorId',
    describeRoute({
      description: 'Updates, via PATCH, the connector with the given Id.',
      operationId: 'patchConnectorWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectorResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectorId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConnectorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent',
    describeRoute({
      description: 'Retrieves all the consent.',
      operationId: 'retrieveConsentsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent',
    describeRoute({
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      operationId: 'createConsent',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/search',
    describeRoute({
      description: 'Searches consents with the specified criteria and pagination.',
      operationId: 'searchConsentsByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/search',
    describeRoute({
      description: 'Searches consents with the specified criteria and pagination.',
      operationId: 'searchConsentsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConsentSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consent/:consentId',
    describeRoute({
      description: 'Retrieves the Consent for the given Id.',
      operationId: 'retrieveConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/consent/:consentId',
    describeRoute({
      description: 'Updates the consent with the given Id.',
      operationId: 'updateConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consent/:consentId',
    describeRoute({
      description:
        'Creates a user consent type. You can optionally specify an Id for the consent type, if not provided one will be generated.',
      operationId: 'createConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/consent/:consentId',
    describeRoute({
      description: 'Deletes the consent for the given Id.',
      operationId: 'deleteConsentWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/consent/:consentId',
    describeRoute({
      description: 'Updates, via PATCH, the consent with the given Id.',
      operationId: 'patchConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ consentId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/send/:emailTemplateId',
    describeRoute({
      description:
        'Send an email using an email template Id. You can optionally provide <code>requestData</code> to access key value pairs in the email template.',
      operationId: 'sendEmailWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SendResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(SendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template',
    describeRoute({
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      operationId: 'retrieveEmailTemplate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template',
    describeRoute({
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createEmailTemplate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/preview',
    describeRoute({
      description:
        "Creates a preview of the email template provided in the request. This allows you to preview an email template that hasn't been saved to the database yet. The entire email template does not need to be provided on the request. This will create the preview based on whatever is given.",
      operationId: 'retrieveEmailTemplatePreviewWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/search',
    describeRoute({
      description: 'Searches email templates with the specified criteria and pagination.',
      operationId: 'searchEmailTemplatesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmailTemplateSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/email/template/:emailTemplateId',
    describeRoute({
      description:
        "Retrieves the email template for the given Id. If you don't specify the Id, this will return all the email templates.",
      operationId: 'retrieveEmailTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/email/template/:emailTemplateId',
    describeRoute({
      description: 'Updates the email template with the given Id.',
      operationId: 'updateEmailTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/email/template/:emailTemplateId',
    describeRoute({
      description:
        'Creates an email template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createEmailTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/email/template/:emailTemplateId',
    describeRoute({
      description: 'Deletes the email template for the given Id.',
      operationId: 'deleteEmailTemplateWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/email/template/:emailTemplateId',
    describeRoute({
      description: 'Updates, via PATCH, the email template with the given Id.',
      operationId: 'patchEmailTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmailTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ emailTemplateId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity',
    describeRoute({
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      operationId: 'createEntity',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/grant/search',
    describeRoute({
      description: 'Searches entity grants with the specified criteria and pagination.',
      operationId: 'searchEntityGrantsByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityGrantSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/grant/search',
    describeRoute({
      description: 'Searches Entity Grants with the specified criteria and pagination.',
      operationId: 'searchEntityGrantsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityGrantSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EntityGrantSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/search',
    describeRoute({
      description: 'Retrieves the entities for the given Ids. If any Id is invalid, it is ignored.',
      operationId: 'searchEntitiesByIdsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntitySearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/search',
    describeRoute({
      description:
        'Request a refresh of the Entity search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a Entity Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
      operationId: 'refreshEntitySearchIndexWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/search',
    describeRoute({
      description: 'Searches entities with the specified criteria and pagination.',
      operationId: 'searchEntitiesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntitySearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EntitySearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/type',
    describeRoute({
      description: 'Retrieves all the Entity Types.',
      operationId: 'retrieveEntityTypesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type',
    describeRoute({
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      operationId: 'createEntityType',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/type/search',
    describeRoute({
      description: 'Searches entity types with the specified criteria and pagination.',
      operationId: 'searchEntityTypesByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/search',
    describeRoute({
      description: 'Searches the entity types with the specified criteria and pagination.',
      operationId: 'searchEntityTypesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EntityTypeSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/type/:entityTypeId',
    describeRoute({
      description: 'Retrieves the Entity Type for the given Id.',
      operationId: 'retrieveEntityTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId',
    describeRoute({
      description: 'Updates the Entity Type with the given Id.',
      operationId: 'updateEntityTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId',
    describeRoute({
      description:
        'Creates a Entity Type. You can optionally specify an Id for the Entity Type, if not provided one will be generated.',
      operationId: 'createEntityTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId',
    describeRoute({
      description: 'Deletes the Entity Type for the given Id.',
      operationId: 'deleteEntityTypeWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId',
    describeRoute({
      description: 'Updates, via PATCH, the Entity Type with the given Id.',
      operationId: 'patchEntityTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission',
    describeRoute({
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      operationId: 'createEntityTypePermission',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityTypeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    describeRoute({
      description: 'Updates the permission with the given Id for the entity type.',
      operationId: 'updateEntityTypePermissionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    describeRoute({
      description:
        'Creates a new permission for an entity type. You must specify the Id of the entity type you are creating the permission for. You can optionally specify an Id for the permission inside the EntityTypePermission object itself, if not provided one will be generated.',
      operationId: 'createEntityTypePermissionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    describeRoute({
      description:
        'Hard deletes a permission. This is a dangerous operation and should not be used in most circumstances. This permanently removes the given permission from all grants that had it.',
      operationId: 'deleteEntityTypePermissionWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/type/:entityTypeId/permission/:permissionId',
    describeRoute({
      description: 'Patches the permission with the given Id for the entity type.',
      operationId: 'patchEntityTypePermissionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityTypeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ entityTypeId: Schema.String, permissionId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId',
    describeRoute({
      description: 'Retrieves the Entity for the given Id.',
      operationId: 'retrieveEntityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/entity/:entityId',
    describeRoute({
      description: 'Updates the Entity with the given Id.',
      operationId: 'updateEntityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId',
    describeRoute({
      description:
        'Creates an Entity. You can optionally specify an Id for the Entity. If not provided one will be generated.',
      operationId: 'createEntityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId',
    describeRoute({
      description: 'Deletes the Entity for the given Id.',
      operationId: 'deleteEntityWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/entity/:entityId',
    describeRoute({
      description: 'Updates, via PATCH, the Entity with the given Id.',
      operationId: 'patchEntityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entity/:entityId/grant',
    describeRoute({
      description: 'Retrieves an Entity Grant for the given Entity and User/Entity.',
      operationId: 'retrieveEntityGrantWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntityGrantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/entity/:entityId/grant',
    describeRoute({
      description:
        'Creates or updates an Entity Grant. This is when a User/Entity is granted permissions to an Entity.',
      operationId: 'upsertEntityGrantWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntityGrantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/entity/:entityId/grant',
    describeRoute({
      description: 'Deletes an Entity Grant for the given User or Entity.',
      operationId: 'deleteEntityGrantWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipientEntityId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form',
    describeRoute({
      description: 'Retrieves all the forms.',
      operationId: 'retrieveFormsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form',
    describeRoute({
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createForm',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form/field',
    describeRoute({
      description: 'Retrieves all the forms fields',
      operationId: 'retrieveFormFieldsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field',
    describeRoute({
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormField',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form/field/:fieldId',
    describeRoute({
      description: 'Retrieves the form field with the given Id.',
      operationId: 'retrieveFormFieldWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/field/:fieldId',
    describeRoute({
      description: 'Updates the form field with the given Id.',
      operationId: 'updateFormFieldWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/field/:fieldId',
    describeRoute({
      description:
        'Creates a form field.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormFieldWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/field/:fieldId',
    describeRoute({
      description: 'Deletes the form field for the given Id.',
      operationId: 'deleteFormFieldWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/field/:fieldId',
    describeRoute({
      description: 'Patches the form field with the given Id.',
      operationId: 'patchFormFieldWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormFieldResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormFieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/form/:formId',
    describeRoute({
      description: 'Retrieves the form with the given Id.',
      operationId: 'retrieveFormWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/form/:formId',
    describeRoute({
      description: 'Updates the form with the given Id.',
      operationId: 'updateFormWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/form/:formId',
    describeRoute({
      description:
        'Creates a form.  You can optionally specify an Id for the form, if not provided one will be generated.',
      operationId: 'createFormWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/form/:formId',
    describeRoute({
      description: 'Deletes the form for the given Id.',
      operationId: 'deleteFormWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/form/:formId',
    describeRoute({
      description: 'Patches the form with the given Id.',
      operationId: 'patchFormWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FormResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(FormRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group',
    describeRoute({
      description: 'Retrieves all the groups.',
      operationId: 'retrieveGroupsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group',
    describeRoute({
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      operationId: 'createGroup',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/member',
    describeRoute({
      description: 'Creates a member in a group.',
      operationId: 'updateGroupMembersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/member',
    describeRoute({
      description: 'Creates a member in a group.',
      operationId: 'createGroupMembersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/member',
    describeRoute({
      description: 'Removes users as members of a group.',
      operationId: 'deleteGroupMembersWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MemberDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/member/search',
    describeRoute({
      description: 'Searches group members with the specified criteria and pagination.',
      operationId: 'searchGroupMembersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupMemberSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupMemberSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/search',
    describeRoute({
      description: 'Searches groups with the specified criteria and pagination.',
      operationId: 'searchGroupsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GroupSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/group/:groupId',
    describeRoute({
      description: 'Retrieves the group for the given Id.',
      operationId: 'retrieveGroupWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/group/:groupId',
    describeRoute({
      description: 'Updates the group with the given Id.',
      operationId: 'updateGroupWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/group/:groupId',
    describeRoute({
      description:
        'Creates a group. You can optionally specify an Id for the group, if not provided one will be generated.',
      operationId: 'createGroupWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/group/:groupId',
    describeRoute({
      description: 'Deletes the group for the given Id.',
      operationId: 'deleteGroupWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/group/:groupId',
    describeRoute({
      description: 'Updates, via PATCH, the group with the given Id.',
      operationId: 'patchGroupWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health',
    describeRoute({
      description:
        'Retrieves the FusionAuth system health. This API will return 200 if the system is healthy, and 500 if the system is un-healthy.',
      operationId: 'retrieveSystemHealthWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider',
    describeRoute({
      description:
        'Retrieves one or more identity provider for the given type. For types such as Google, Facebook, Twitter and LinkedIn, only a single  identity provider can exist. For types such as OpenID Connect and SAMLv2 more than one identity provider can be configured so this request  may return multiple identity providers.',
      operationId: 'retrieveIdentityProviderByTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider',
    describeRoute({
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      operationId: 'createIdentityProvider',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link',
    describeRoute({
      description:
        'Retrieve all Identity Provider users (links) for the user. Specify the optional identityProviderId to retrieve links for a particular IdP. OR Retrieve a single Identity Provider user (link).',
      operationId: 'retrieveIdentityProviderLink',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/link',
    describeRoute({
      description: 'Link an external user from a 3rd party identity provider to a FusionAuth user.',
      operationId: 'createUserLinkWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/link',
    describeRoute({
      description:
        'Remove an existing link that has been made from a 3rd party identity provider to a FusionAuth user.',
      operationId: 'deleteUserLinkWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderLinkResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identityProviderId: Schema.optionalKey(Schema.String),
          identityProviderUserId: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/link/pending/:pendingLinkId',
    describeRoute({
      description:
        'Retrieve a pending identity provider link. This is useful to validate a pending link and retrieve meta-data about the identity provider link.',
      operationId: 'retrievePendingLinkWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IdentityProviderPendingLinkResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pendingLinkId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/login',
    describeRoute({
      description:
        'Handles login via third-parties including Social login, external OAuth and OpenID Connect, and other login systems.',
      operationId: 'identityProviderLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/lookup',
    describeRoute({
      description:
        'Retrieves the identity provider for the given domain and tenantId. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed. OR Retrieves any global identity providers for the given domain. A 200 response code indicates the domain is managed by a registered identity provider. A 404 indicates the domain is not managed.',
      operationId: 'retrieveIdentityProviderLookup',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LookupResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/search',
    describeRoute({
      description: 'Searches identity providers with the specified criteria and pagination.',
      operationId: 'searchIdentityProvidersByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/search',
    describeRoute({
      description: 'Searches identity providers with the specified criteria and pagination.',
      operationId: 'searchIdentityProvidersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/start',
    describeRoute({
      description:
        'Begins a login request for a 3rd party login that requires user interaction such as HYPR.',
      operationId: 'startIdentityProviderLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderStartLoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderStartLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/test',
    describeRoute({
      description: 'Retrieves the results for an identity provider connection test.',
      operationId: 'retrieveIdentityProviderConnectionTestResultsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IdentityProviderConnectionTestResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionTestId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/test',
    describeRoute({
      description: 'Begins an identity provider connection test.',
      operationId: 'startIdentityProviderConnectionTestWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IdentityProviderConnectionTestResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderConnectionTestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-provider/:identityProviderId',
    describeRoute({
      description:
        'Retrieves the identity provider for the given Id or all the identity providers if the Id is null.',
      operationId: 'retrieveIdentityProviderWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/identity-provider/:identityProviderId',
    describeRoute({
      description: 'Updates the identity provider with the given Id.',
      operationId: 'updateIdentityProviderWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-provider/:identityProviderId',
    describeRoute({
      description:
        'Creates an identity provider. You can optionally specify an Id for the identity provider, if not provided one will be generated.',
      operationId: 'createIdentityProviderWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-provider/:identityProviderId',
    describeRoute({
      description: 'Deletes the identity provider for the given Id.',
      operationId: 'deleteIdentityProviderWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-provider/:identityProviderId',
    describeRoute({
      description: 'Updates, via PATCH, the identity provider with the given Id.',
      operationId: 'patchIdentityProviderWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IdentityProviderResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ identityProviderId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify',
    describeRoute({
      description: 'Administratively verify a user identity.',
      operationId: 'verifyIdentityWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/complete',
    describeRoute({
      description:
        'Completes verification of an identity using verification codes from the Verify Start API.',
      operationId: 'completeVerifyIdentityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyCompleteResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifyCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/send',
    describeRoute({
      description:
        'Send a verification code using the appropriate transport for the identity type being verified.',
      operationId: 'sendVerifyIdentityWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifySendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity/verify/start',
    describeRoute({
      description:
        'Start a verification of an identity by generating a code. This code can be sent to the User using the Verify Send API Verification Code API or using a mechanism outside of FusionAuth. The verification is completed by using the Verify Complete API with this code.',
      operationId: 'startVerifyIdentityWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyStartResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifyStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/integration',
    describeRoute({
      description: 'Retrieves the available integrations.',
      operationId: 'retrieveIntegrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/integration',
    describeRoute({
      description: 'Updates the available integrations.',
      operationId: 'updateIntegrationsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/integration',
    describeRoute({
      description: 'Updates, via PATCH, the available integrations.',
      operationId: 'patchIntegrationsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl',
    describeRoute({
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      operationId: 'createIPAccessControlList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/search',
    describeRoute({
      description: 'Searches IP access control lists with the specified criteria and pagination.',
      operationId: 'searchIPAccessControlListsByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/search',
    describeRoute({
      description:
        'Searches the IP Access Control Lists with the specified criteria and pagination.',
      operationId: 'searchIPAccessControlListsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IPAccessControlListSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ip-acl/:accessControlListId',
    describeRoute({
      description: 'Updates the IP Access Control List with the given Id.',
      operationId: 'updateIPAccessControlListWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ip-acl/:accessControlListId',
    describeRoute({
      description:
        'Creates an IP Access Control List. You can optionally specify an Id on this create request, if one is not provided one will be generated.',
      operationId: 'createIPAccessControlListWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ip-acl/:accessControlListId',
    describeRoute({
      description: 'Update the IP Access Control List with the given Id.',
      operationId: 'patchIPAccessControlListWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accessControlListId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(IPAccessControlListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ip-acl/:ipAccessControlListId',
    describeRoute({
      description: 'Retrieves the IP Access Control List with the given Id.',
      operationId: 'retrieveIPAccessControlListWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAccessControlListResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ip-acl/:ipAccessControlListId',
    describeRoute({
      description: 'Deletes the IP Access Control List for the given Id.',
      operationId: 'deleteIPAccessControlListWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAccessControlListId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/issue',
    describeRoute({
      description:
        'Issue a new access token (JWT) for the requested Application after ensuring the provided JWT is valid. A valid access token is properly signed and not expired. <p> This API may be used in an SSO configuration to issue new tokens for another application after the user has obtained a valid token from authentication.',
      operationId: 'issueJWTWithId',
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IssueResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/public-key',
    describeRoute({
      description:
        'Retrieves the Public Key configured for verifying the JSON Web Tokens (JWT) issued by the Login API by the Application Id. OR Retrieves the Public Key configured for verifying JSON Web Tokens (JWT) by the key Id (kid).',
      operationId: 'retrieveJwtPublicKey',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicKeyResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          kid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jwt/reconcile',
    describeRoute({
      description:
        'Reconcile a User to FusionAuth using JWT issued from another Identity Provider.',
      operationId: 'reconcileJWTWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityProviderLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh',
    describeRoute({
      description: 'Retrieves the refresh tokens that belong to the user with the given Id.',
      operationId: 'retrieveRefreshTokensWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefreshTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jwt/refresh',
    describeRoute({
      description: 'Exchange a refresh token for a new JWT.',
      operationId: 'exchangeRefreshTokenForJWTWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JWTRefreshResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh',
    describeRoute({
      description:
        "Revokes refresh tokens using the information in the JSON body. The handling for this method is the same as the revokeRefreshToken method and is based on the information you provide in the RefreshDeleteRequest object. See that method for additional information. OR Revoke all refresh tokens that belong to a user by user Id for a specific application by applicationId. OR Revoke all refresh tokens that belong to a user by user Id. OR Revoke all refresh tokens that belong to an application by applicationId. OR Revokes a single refresh token by using the actual refresh token value. This refresh token value is sensitive, so  be careful with this API request. OR Revokes refresh tokens.  Usage examples:   - Delete a single refresh token, pass in only the token.       revokeRefreshToken(token)    - Delete all refresh tokens for a user, pass in only the userId.       revokeRefreshToken(null, userId)    - Delete all refresh tokens for a user for a specific application, pass in both the userId and the applicationId.       revokeRefreshToken(null, userId, applicationId)    - Delete all refresh tokens for an application       revokeRefreshToken(null, null, applicationId)  Note: <code>null</code> may be handled differently depending upon the programming language.  See also: (method names may vary by language... but you'll figure it out)   - revokeRefreshTokenById  - revokeRefreshTokenByToken  - revokeRefreshTokensByUserId  - revokeRefreshTokensByApplicationId  - revokeRefreshTokensByUserIdForApplication",
      operationId: 'deleteJwtRefresh',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RefreshTokenRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/refresh/:tokenId',
    describeRoute({
      description:
        'Retrieves a single refresh token by unique Id. This is not the same thing as the string value of the refresh token. If you have that, you already have what you need.',
      operationId: 'retrieveRefreshTokenByIdWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RefreshTokenResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jwt/refresh/:tokenId',
    describeRoute({
      description:
        'Revokes a single refresh token by the unique Id. The unique Id is not sensitive as it cannot be used to obtain another JWT.',
      operationId: 'revokeRefreshTokenByIdWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jwt/validate',
    describeRoute({
      description:
        'Validates the provided JWT (encoded JWT string) to ensure the token is valid. A valid access token is properly signed and not expired. <p> This API may be used to verify the JWT as well as decode the encoded JWT into human readable identity claims.',
      operationId: 'validateJWTWithId',
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidateResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jwt/vend',
    describeRoute({
      description:
        "It's a JWT vending machine!  Issue a new access token (JWT) with the provided claims in the request. This JWT is not scoped to a tenant or user, it is a free form  token that will contain what claims you provide. <p> The iat, exp and jti claims will be added by FusionAuth, all other claims must be provided by the caller.  If a TTL is not provided in the request, the TTL will be retrieved from the default Tenant or the Tenant specified on the request either  by way of the X-FusionAuth-TenantId request header, or a tenant scoped API key.",
      operationId: 'vendJWTWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JWTVendResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(JWTVendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key',
    describeRoute({
      description: 'Retrieves all the keys.',
      operationId: 'retrieveKeysWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/generate',
    describeRoute({
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      operationId: 'generateKey',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/generate/:keyId',
    describeRoute({
      description: 'Generate a new RSA or EC key pair or an HMAC secret.',
      operationId: 'generateKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/import',
    describeRoute({
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      operationId: 'importKey',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/import/:keyId',
    describeRoute({
      description: 'Import an existing RSA or EC key pair or an HMAC secret.',
      operationId: 'importKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/search',
    describeRoute({
      description: 'Searches keys with the specified criteria and pagination.',
      operationId: 'searchKeysByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeySearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          algorithm: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/key/search',
    describeRoute({
      description: 'Searches keys with the specified criteria and pagination.',
      operationId: 'searchKeysWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KeySearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(KeySearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/key/:keyId',
    describeRoute({
      description: 'Retrieves the key for the given Id.',
      operationId: 'retrieveKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/key/:keyId',
    describeRoute({
      description: 'Updates the key with the given Id.',
      operationId: 'updateKeyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeyResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(KeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/key/:keyId',
    describeRoute({
      description: 'Deletes the key for the given Id.',
      operationId: 'deleteKeyWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ keyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda',
    describeRoute({
      description: 'Retrieves all the lambdas for the provided type.',
      operationId: 'retrieveLambdasByTypeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda',
    describeRoute({
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      operationId: 'createLambda',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/search',
    describeRoute({
      description: 'Searches lambdas with the specified criteria and pagination.',
      operationId: 'searchLambdasWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LambdaSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/:lambdaId',
    describeRoute({
      description: 'Retrieves the lambda for the given Id.',
      operationId: 'retrieveLambdaWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/lambda/:lambdaId',
    describeRoute({
      description: 'Updates the lambda with the given Id.',
      operationId: 'updateLambdaWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/:lambdaId',
    describeRoute({
      description:
        'Creates a Lambda. You can optionally specify an Id for the lambda, if not provided one will be generated.',
      operationId: 'createLambdaWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/:lambdaId',
    describeRoute({
      description: 'Deletes the lambda for the given Id.',
      operationId: 'deleteLambdaWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/lambda/:lambdaId',
    describeRoute({
      description: 'Updates, via PATCH, the lambda with the given Id.',
      operationId: 'patchLambdaWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LambdaResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ lambdaId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LambdaRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login',
    describeRoute({
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      operationId: 'loginPingWithRequestWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LoginPingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/login',
    describeRoute({
      description:
        'Authenticates a user to FusionAuth.   This API optionally requires an API key. See <code>Application.loginConfiguration.requireAuthentication</code>.',
      operationId: 'loginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/login/:userId/:applicationId',
    describeRoute({
      description:
        "Sends a ping to FusionAuth indicating that the user was automatically logged into an application. When using FusionAuth's SSO or your own, you should call this if the user is already logged in centrally, but accesses an application where they no longer have a session. This helps correctly track login counts, times and helps with reporting.",
      operationId: 'loginPingWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAddress: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logout',
    describeRoute({
      description:
        'The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API takes the refresh token in the JSON body. OR The Logout API is intended to be used to remove the refresh token and access token cookies if they exist on the client and revoke the refresh token stored. This API does nothing if the request does not contain an access token or refresh token cookies.',
      operationId: 'createLogout',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global: Schema.optionalKey(Schema.String),
          refreshToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LogoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template',
    describeRoute({
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      operationId: 'retrieveMessageTemplate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template',
    describeRoute({
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createMessageTemplate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/preview',
    describeRoute({
      description:
        'Creates a preview of the message template provided in the request, normalized to a given locale.',
      operationId: 'retrieveMessageTemplatePreviewWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreviewMessageTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PreviewMessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/message/template/:messageTemplateId',
    describeRoute({
      description:
        "Retrieves the message template for the given Id. If you don't specify the Id, this will return all the message templates.",
      operationId: 'retrieveMessageTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/message/template/:messageTemplateId',
    describeRoute({
      description: 'Updates the message template with the given Id.',
      operationId: 'updateMessageTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/message/template/:messageTemplateId',
    describeRoute({
      description:
        'Creates an message template. You can optionally specify an Id for the template, if not provided one will be generated.',
      operationId: 'createMessageTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/message/template/:messageTemplateId',
    describeRoute({
      description: 'Deletes the message template for the given Id.',
      operationId: 'deleteMessageTemplateWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/message/template/:messageTemplateId',
    describeRoute({
      description: 'Updates, via PATCH, the message template with the given Id.',
      operationId: 'patchMessageTemplateWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageTemplateResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ messageTemplateId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MessageTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messenger',
    describeRoute({
      description: 'Retrieves all the messengers.',
      operationId: 'retrieveMessengersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger',
    describeRoute({
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      operationId: 'createMessenger',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/messenger/:messengerId',
    describeRoute({
      description: 'Retrieves the messenger with the given Id.',
      operationId: 'retrieveMessengerWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/messenger/:messengerId',
    describeRoute({
      description: 'Updates the messenger with the given Id.',
      operationId: 'updateMessengerWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/messenger/:messengerId',
    describeRoute({
      description:
        'Creates a messenger.  You can optionally specify an Id for the messenger, if not provided one will be generated.',
      operationId: 'createMessengerWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/messenger/:messengerId',
    describeRoute({
      description: 'Deletes the messenger for the given Id.',
      operationId: 'deleteMessengerWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/messenger/:messengerId',
    describeRoute({
      description: 'Updates, via PATCH, the messenger with the given Id.',
      operationId: 'patchMessengerWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messengerId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MessengerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/login',
    describeRoute({
      description: 'Complete a login request using a passwordless code',
      operationId: 'passwordlessLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordlessLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/send',
    describeRoute({
      description: 'Send a passwordless authentication code in an email to complete login.',
      operationId: 'sendPasswordlessCodeWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordlessSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/passwordless/start',
    describeRoute({
      description:
        'Start a passwordless login request by generating a passwordless code. This code can be sent to the User using the Send Passwordless Code API or using a mechanism outside of FusionAuth. The passwordless login is completed by using the Passwordless Login API with this code.',
      operationId: 'startPasswordlessLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordlessStartResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordlessStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reactor',
    describeRoute({
      description: 'Retrieves the FusionAuth Reactor status.',
      operationId: 'retrieveReactorStatusWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReactorResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/reactor',
    describeRoute({
      description: 'Regenerates any keys that are used by the FusionAuth Reactor.',
      operationId: 'regenerateReactorKeysWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactor',
    describeRoute({
      description:
        'Activates the FusionAuth Reactor using a license Id and optionally a license text (for air-gapped deployments)',
      operationId: 'activateReactorWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ReactorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reactor',
    describeRoute({
      description: 'Deactivates the FusionAuth Reactor.',
      operationId: 'deactivateReactorWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reactor/metrics',
    describeRoute({
      description: 'Retrieves the FusionAuth Reactor metrics.',
      operationId: 'retrieveReactorMetricsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReactorMetricsResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/daily-active-user',
    describeRoute({
      description:
        'Retrieves the daily active user report between the two instants. If you specify an application Id, it will only return the daily active counts for that application.',
      operationId: 'retrieveDailyActiveReportWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DailyActiveUserReportResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/login',
    describeRoute({
      description:
        'Retrieves the login report between the two instants for a particular user by login Id, using specific loginIdTypes. If you specify an application id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by login Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants for a particular user by Id. If you specify an application Id, it will only return the login counts for that application. OR Retrieves the login report between the two instants. If you specify an application Id, it will only return the login counts for that application.',
      operationId: 'retrieveReportLogin',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginReportResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/monthly-active-user',
    describeRoute({
      description:
        'Retrieves the monthly active user report between the two instants. If you specify an application Id, it will only return the monthly active counts for that application.',
      operationId: 'retrieveMonthlyActiveReportWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonthlyActiveUserReportResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/registration',
    describeRoute({
      description:
        'Retrieves the registration report between the two instants. If you specify an application Id, it will only return the registration counts for that application.',
      operationId: 'retrieveRegistrationReportWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationReportResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report/totals',
    describeRoute({
      description:
        'Retrieves the totals report. This allows excluding applicationTotals from the report. An empty list will include the applicationTotals.',
      operationId: 'retrieveTotalReportWithExcludesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TotalsReportResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          excludes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/status',
    describeRoute({
      description:
        'Retrieves the FusionAuth system status. This request is anonymous and does not require an API key. When an API key is not provided the response will contain a single value in the JSON response indicating the current health check.',
      operationId: 'retrieveSystemStatusWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system-configuration',
    describeRoute({
      description: 'Retrieves the system configuration.',
      operationId: 'retrieveSystemConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/system-configuration',
    describeRoute({
      description: 'Updates the system configuration.',
      operationId: 'updateSystemConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/system-configuration',
    describeRoute({
      description: 'Updates, via PATCH, the system configuration.',
      operationId: 'patchSystemConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/audit-log',
    describeRoute({
      description:
        'Creates an audit log with the message and user name (usually an email). Audit logs should be written anytime you make changes to the FusionAuth database. When using the FusionAuth App web interface, any changes are automatically written to the audit log. However, if you are accessing the API, you must write the audit logs yourself.',
      operationId: 'createAuditLogWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditLogResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AuditLogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/audit-log/search',
    describeRoute({
      description: 'Searches the audit logs with the specified criteria and pagination.',
      operationId: 'searchAuditLogsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditLogSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AuditLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/audit-log/:auditLogId',
    describeRoute({
      description: 'Retrieves a single audit log for the given Id.',
      operationId: 'retrieveAuditLogWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuditLogResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ auditLogId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/event-log/search',
    describeRoute({
      description: 'Searches the event logs with the specified criteria and pagination.',
      operationId: 'searchEventLogsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventLogSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/event-log/:eventLogId',
    describeRoute({
      description: 'Retrieves a single event log for the given Id.',
      operationId: 'retrieveEventLogWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventLogResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventLogId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/login-record/search',
    describeRoute({
      description: 'Searches the login records with the specified criteria and pagination.',
      operationId: 'searchLoginRecordsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginRecordSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LoginRecordSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/reindex',
    describeRoute({
      description:
        'Retrieve the status of a re-index process. A status code of 200 indicates the re-index is in progress, a status code of   404 indicates no re-index is in progress.',
      operationId: 'retrieveReindexStatusWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/reindex',
    describeRoute({
      description:
        'Requests Elasticsearch to delete and rebuild the index for FusionAuth users or entities. Be very careful when running this request as it will  increase the CPU and I/O load on your database until the operation completes. Generally speaking you do not ever need to run this operation unless  instructed by FusionAuth support, or if you are migrating a database another system and you are not brining along the Elasticsearch index.   You have been warned.',
      operationId: 'reindexWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ReindexRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/version',
    describeRoute({
      description: 'Retrieves the FusionAuth version string.',
      operationId: 'retrieveVersionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-attempt-log/:webhookAttemptLogId',
    describeRoute({
      description: 'Retrieves a single webhook attempt log for the given Id.',
      operationId: 'retrieveWebhookAttemptLogWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookAttemptLogResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookAttemptLogId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/webhook-event-log/search',
    describeRoute({
      description: 'Searches the webhook event logs with the specified criteria and pagination.',
      operationId: 'searchWebhookEventLogsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookEventLogSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookEventLogSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/webhook-event-log/:webhookEventLogId',
    describeRoute({
      description: 'Retrieves a single webhook event log for the given Id.',
      operationId: 'retrieveWebhookEventLogWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookEventLogResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookEventLogId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant',
    describeRoute({
      description: 'Retrieves all the tenants.',
      operationId: 'retrieveTenantsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant',
    describeRoute({
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      operationId: 'createTenant',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant-manager',
    describeRoute({
      description: 'Retrieves the Tenant Manager configuration.',
      operationId: 'retrieveTenantManagerConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager',
    describeRoute({
      description: 'Updates the Tenant Manager configuration.',
      operationId: 'updateTenantManagerConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager',
    describeRoute({
      description: 'Updates, via PATCH, the Tenant Manager configuration.',
      operationId: 'patchTenantManagerConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantManagerConfigurationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TenantManagerConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant-manager/identity-provider/:type',
    describeRoute({
      description:
        'Updates the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'updateTenantManagerIdentityProviderTypeConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant-manager/identity-provider/:type',
    describeRoute({
      description:
        'Creates a tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'createTenantManagerIdentityProviderTypeConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant-manager/identity-provider/:type',
    describeRoute({
      description:
        'Deletes the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'deleteTenantManagerIdentityProviderTypeConfigurationWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant-manager/identity-provider/:type',
    describeRoute({
      description:
        'Patches the tenant manager identity provider type configuration for the given identity provider type.',
      operationId: 'patchTenantManagerIdentityProviderTypeConfigurationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  TenantManagerIdentityProviderTypeConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(TenantManagerIdentityProviderTypeConfigurationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant/password-validation-rules',
    describeRoute({
      description:
        'Retrieves the password validation rules for a specific tenant. This method requires a tenantId to be provided  through the use of a Tenant scoped API key or an HTTP header X-FusionAuth-TenantId to specify the Tenant Id.  This API does not require an API key.',
      operationId: 'retrievePasswordValidationRulesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordValidationRulesResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant/password-validation-rules/:tenantId',
    describeRoute({
      description:
        'Retrieves the password validation rules for a specific tenant.  This API does not require an API key.',
      operationId: 'retrievePasswordValidationRulesWithTenantIdWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PasswordValidationRulesResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/search',
    describeRoute({
      description: 'Searches tenants with the specified criteria and pagination.',
      operationId: 'searchTenantsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TenantSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tenant/:tenantId',
    describeRoute({
      description: 'Retrieves the tenant for the given Id.',
      operationId: 'retrieveTenantWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tenant/:tenantId',
    describeRoute({
      description: 'Updates the tenant with the given Id.',
      operationId: 'updateTenantWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tenant/:tenantId',
    describeRoute({
      description:
        'Creates a tenant. You can optionally specify an Id for the tenant, if not provided one will be generated.',
      operationId: 'createTenantWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tenant/:tenantId',
    describeRoute({
      description:
        'Deletes the tenant based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc). OR Deletes the tenant for the given Id asynchronously. This method is helpful if you do not want to wait for the delete operation to complete. OR Deletes the tenant based on the given Id on the URL. This permanently deletes all information, metrics, reports and data associated with the tenant and everything under the tenant (applications, users, etc).',
      operationId: 'deleteTenantWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TenantDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/tenant/:tenantId',
    describeRoute({
      description: 'Updates, via PATCH, the tenant with the given Id.',
      operationId: 'patchTenantWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TenantResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TenantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/theme',
    describeRoute({
      description: 'Retrieves all the themes.',
      operationId: 'retrieveThemesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme',
    describeRoute({
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      operationId: 'createTheme',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/search',
    describeRoute({
      description: 'Searches themes with the specified criteria and pagination.',
      operationId: 'searchThemesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ThemeSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/theme/:themeId',
    describeRoute({
      description: 'Retrieves the theme for the given Id.',
      operationId: 'retrieveThemeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/theme/:themeId',
    describeRoute({
      description: 'Updates the theme with the given Id.',
      operationId: 'updateThemeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/theme/:themeId',
    describeRoute({
      description:
        'Creates a Theme. You can optionally specify an Id for the theme, if not provided one will be generated.',
      operationId: 'createThemeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/theme/:themeId',
    describeRoute({
      description: 'Deletes the theme for the given Id.',
      operationId: 'deleteThemeWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/theme/:themeId',
    describeRoute({
      description: 'Updates, via PATCH, the theme with the given Id.',
      operationId: 'patchThemeWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/login',
    describeRoute({
      description: 'Complete login using a 2FA challenge',
      operationId: 'twoFactorLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/two-factor/secret',
    describeRoute({
      description:
        'Generate a Two Factor secret that can be used to enable Two Factor authentication for a User. The response will contain both the secret and a Base32 encoded form of the secret which can be shown to a User when using a 2 Step Authentication application such as Google Authenticator.',
      operationId: 'generateTwoFactorSecretUsingJWTWithId',
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/send',
    describeRoute({
      description:
        'Send a Two Factor authentication code to assist in setting up Two Factor authentication or disabling.',
      operationId: 'sendTwoFactorCodeForEnableDisableWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/send/:twoFactorId',
    describeRoute({
      description:
        'Send a Two Factor authentication code to allow the completion of Two Factor authentication.',
      operationId: 'sendTwoFactorCodeForLoginUsingMethodWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ twoFactorId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TwoFactorSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/start',
    describeRoute({
      description:
        'Start a Two-Factor login request by generating a two-factor identifier. This code can then be sent to the Two Factor Send  API (/api/two-factor/send)in order to send a one-time use code to a user. You can also use one-time use code returned  to send the code out-of-band. The Two-Factor login is completed by making a request to the Two-Factor Login  API (/api/two-factor/login). with the two-factor identifier and the one-time use code.  This API is intended to allow you to begin a Two-Factor login outside a normal login that originated from the Login API (/api/login).',
      operationId: 'startTwoFactorLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorStartResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/two-factor/status',
    describeRoute({
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications. This operation provides more payload options than retrieveTwoFactorStatus.",
      operationId: 'retrieveTwoFactorStatusWithRequestWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/two-factor/status/:twoFactorTrustId',
    describeRoute({
      description:
        "Retrieve a user's two-factor status.  This can be used to see if a user will need to complete a two-factor challenge to complete a login, and optionally identify the state of the two-factor trust across various applications.",
      operationId: 'retrieveTwoFactorStatusWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ twoFactorTrustId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    describeRoute({
      description:
        "Retrieves the user by a verificationId. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username. OR Retrieves the user for the given username. OR Retrieves the user for the loginId, using specific loginIdTypes. OR Retrieves the user for the loginId. The loginId can be either the username or the email. OR Retrieves the user for the given email. OR Retrieves the user by a change password Id. The intended use of this API is to retrieve a user after the forgot password workflow has been initiated and you may not know the user's email or username.",
      operationId: 'retrieveUser',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verificationId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          email: Schema.optionalKey(Schema.String),
          changePasswordId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user',
    describeRoute({
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      operationId: 'createUser',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action',
    describeRoute({
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions. OR Retrieves all the user actions that are currently inactive.',
      operationId: 'retrieveUserAction',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ inactive: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action',
    describeRoute({
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      operationId: 'createUserAction',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action-reason',
    describeRoute({
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      operationId: 'retrieveUserActionReason',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason',
    describeRoute({
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      operationId: 'createUserActionReason',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action-reason/:userActionReasonId',
    describeRoute({
      description:
        'Retrieves the user action reason for the given Id. If you pass in null for the Id, this will return all the user action reasons.',
      operationId: 'retrieveUserActionReasonWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action-reason/:userActionReasonId',
    describeRoute({
      description: 'Updates the user action reason with the given Id.',
      operationId: 'updateUserActionReasonWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action-reason/:userActionReasonId',
    describeRoute({
      description:
        'Creates a user reason. This user action reason cannot be used when actioning a user until this call completes successfully. Anytime after that the user action reason can be used.',
      operationId: 'createUserActionReasonWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action-reason/:userActionReasonId',
    describeRoute({
      description: 'Deletes the user action reason for the given Id.',
      operationId: 'deleteUserActionReasonWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action-reason/:userActionReasonId',
    describeRoute({
      description: 'Updates, via PATCH, the user action reason with the given Id.',
      operationId: 'patchUserActionReasonWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionReasonResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userActionReasonId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionReasonRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-action/:userActionId',
    describeRoute({
      description:
        'Retrieves the user action for the given Id. If you pass in null for the Id, this will return all the user actions.',
      operationId: 'retrieveUserActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-action/:userActionId',
    describeRoute({
      description:
        'Updates the user action with the given Id. OR Reactivates the user action with the given Id.',
      operationId: 'updateUserActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user-action/:userActionId',
    describeRoute({
      description:
        'Creates a user action. This action cannot be taken on a user until this call successfully returns. Anytime after that the user action can be applied to any user.',
      operationId: 'createUserActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user-action/:userActionId',
    describeRoute({
      description:
        'Deletes the user action for the given Id. This permanently deletes the user action and also any history and logs of the action being applied to any users. OR Deactivates the user action with the given Id.',
      operationId: 'deleteUserActionWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user-action/:userActionId',
    describeRoute({
      description: 'Updates, via PATCH, the user action with the given Id.',
      operationId: 'patchUserActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userActionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action',
    describeRoute({
      description:
        'Retrieves all the actions for the user with the given Id that are currently inactive. An inactive action means one that is time based and has been canceled or has expired, or is not time based. OR Retrieves all the actions for the user with the given Id that are currently active. An active action means one that is time based and has not been canceled, and has not ended. OR Retrieves all the actions for the user with the given Id that are currently preventing the User from logging in. OR Retrieves all the actions for the user with the given Id. This will return all time based actions that are active, and inactive as well as non-time based actions.',
      operationId: 'retrieveUserActioning',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.String),
          preventingLogin: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/action',
    describeRoute({
      description:
        'Takes an action on a user. The user being actioned is called the "actionee" and the user taking the action is called the "actioner". Both user ids are required in the request object.',
      operationId: 'actionUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/action/:actionId',
    describeRoute({
      description:
        'Retrieves a single action log (the log of a user action that was taken on a user previously) for the given Id.',
      operationId: 'retrieveActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/action/:actionId',
    describeRoute({
      description:
        'Modifies a temporal user action by changing the expiration of the action and optionally adding a comment to the action.',
      operationId: 'modifyActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/action/:actionId',
    describeRoute({
      description: 'Cancels the user action.',
      operationId: 'cancelActionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/bulk',
    describeRoute({
      description:
        'Deletes the users with the given Ids, or users matching the provided JSON query or queryString. The order of preference is Ids, query and then queryString, it is recommended to only provide one of the three for the request.  This method can be used to deactivate or permanently delete (hard-delete) users based upon the hardDelete boolean in the request body. Using the dryRun parameter you may also request the result of the action without actually deleting or deactivating any users. OR Deactivates the users with the given Ids.',
      operationId: 'deleteUserBulk',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserDeleteResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          hardDelete: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password',
    describeRoute({
      description:
        'Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Request Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Request Id by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      operationId: 'retrieveUserChangePassword',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginId: Schema.optionalKey(Schema.String),
          loginIdTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ipAddress: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password',
    describeRoute({
      description:
        "Changes a user's password using their access token (JWT) instead of the changePasswordId A common use case for this method will be if you want to allow the user to change their own password.  Remember to send refreshToken in the request body if you want to get a new refresh token when login using the returned oneTimePassword. OR Changes a user's password using their identity (loginId and password). Using a loginId instead of the changePasswordId bypasses the email verification and allows a password to be changed directly without first calling the #forgotPassword method.",
      operationId: 'createUserChangePassword',
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChangePasswordResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/change-password/:changePasswordId',
    describeRoute({
      description:
        'Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API. OR Check to see if the user must obtain a Trust Token Id in order to complete a change password request. When a user has enabled Two-Factor authentication, before you are allowed to use the Change Password API to change your password, you must obtain a Trust Token by completing a Two-Factor Step-Up authentication.  An HTTP status code of 400 with a general error code of [TrustTokenRequired] indicates that a Trust Token is required to make a POST request to this API.',
      operationId: 'retrieveUserChangePasswordWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changePasswordId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ipAddress: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/change-password/:changePasswordId',
    describeRoute({
      description:
        "Changes a user's password using the change password Id. This usually occurs after an email has been sent to the user and they clicked on a link to reset their password.  As of version 1.32.2, prefer sending the changePasswordId in the request body. To do this, omit the first parameter, and set the value in the request body.",
      operationId: 'changePasswordWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChangePasswordResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changePasswordId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment',
    describeRoute({
      description: "Adds a comment to the user's account.",
      operationId: 'commentOnUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserCommentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/comment/search',
    describeRoute({
      description: 'Searches user comments with the specified criteria and pagination.',
      operationId: 'searchUserCommentsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserCommentSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserCommentSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/comment/:userId',
    describeRoute({
      description: 'Retrieves all the comments for the user with the given Id.',
      operationId: 'retrieveUserCommentsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserCommentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent',
    describeRoute({
      description: 'Retrieves all the consents for a User.',
      operationId: 'retrieveUserConsentsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent',
    describeRoute({
      description: 'Creates a single User consent.',
      operationId: 'createUserConsent',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/consent/:userConsentId',
    describeRoute({
      description: 'Retrieve a single User consent by Id.',
      operationId: 'retrieveUserConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/consent/:userConsentId',
    describeRoute({
      description: 'Updates a single User consent by Id.',
      operationId: 'updateUserConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/consent/:userConsentId',
    describeRoute({
      description: 'Creates a single User consent.',
      operationId: 'createUserConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/consent/:userConsentId',
    describeRoute({
      description: 'Revokes a single User consent by Id.',
      operationId: 'revokeUserConsentWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/consent/:userConsentId',
    describeRoute({
      description: 'Updates, via PATCH, a single User consent by Id.',
      operationId: 'patchUserConsentWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserConsentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userConsentId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family',
    describeRoute({
      description: 'Retrieves all the families that a user belongs to.',
      operationId: 'retrieveFamiliesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FamilyResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family',
    describeRoute({
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      operationId: 'createFamily',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FamilyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/pending',
    describeRoute({
      description: 'Retrieves all the children for the given parent email address.',
      operationId: 'retrievePendingChildrenWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PendingResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parentEmail: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/request',
    describeRoute({
      description:
        'Sends out an email to a parent that they need to register and create a family or need to log in and add a child to their existing family.',
      operationId: 'sendFamilyRequestEmailWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FamilyEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/family/:familyId',
    describeRoute({
      description: 'Retrieves all the members of a family by the unique Family Id.',
      operationId: 'retrieveFamilyMembersByFamilyIdWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FamilyResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/family/:familyId',
    describeRoute({
      description:
        'Updates a family with a given Id. OR Adds a user to an existing family. The family Id must be specified.',
      operationId: 'updateUserFamilyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FamilyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/family/:familyId',
    describeRoute({
      description:
        'Creates a family with the user Id in the request as the owner and sole member of the family. You can optionally specify an Id for the family, if not provided one will be generated.',
      operationId: 'createFamilyWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FamilyResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FamilyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/family/:familyId/:userId',
    describeRoute({
      description: 'Removes a user from the family with the given Id.',
      operationId: 'removeUserFromFamilyWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ familyId: Schema.String, userId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/forgot-password',
    describeRoute({
      description:
        'Begins the forgot password sequence, which kicks off an email to the user so that they can reset their password.',
      operationId: 'forgotPasswordWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForgotPasswordResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ForgotPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/import',
    describeRoute({
      description:
        'Bulk imports users. This request performs minimal validation and runs batch inserts of users with the expectation that each user does not yet exist and each registration corresponds to an existing FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      operationId: 'importUsersWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/recent-login',
    describeRoute({
      description:
        'Retrieves the last number of login records for a user. OR Retrieves the last number of login records.',
      operationId: 'retrieveUserRecentLogin',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecentLoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/refresh-token/import',
    describeRoute({
      description:
        'Bulk imports refresh tokens. This request performs minimal validation and runs batch inserts of refresh tokens with the expectation that each token represents a user that already exists and is registered for the corresponding FusionAuth Application. This is done to increases the insert performance.  Therefore, if you encounter an error due to a database key violation, the response will likely offer a generic explanation. If you encounter an error, you may optionally enable additional validation to receive a JSON response body with specific validation errors. This will slow the request down but will allow you to identify the cause of the failure. See the validateDbConstraints request parameter.',
      operationId: 'importRefreshTokensWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RefreshTokenImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration',
    describeRoute({
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      operationId: 'register',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/registration/:userId',
    describeRoute({
      description:
        'Updates the registration for the user with the given Id and the application defined in the request.',
      operationId: 'updateRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/registration/:userId',
    describeRoute({
      description:
        'Registers a user for an application. If you provide the User and the UserRegistration object on this request, it will create the user as well as register them for the application. This is called a Full Registration. However, if you only provide the UserRegistration object, then the user must already exist and they will be registered for the application. The user Id can also be provided and it will either be used to look up an existing user or it will be used for the newly created User.',
      operationId: 'registerWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/registration/:userId',
    describeRoute({
      description:
        'Updates, via PATCH, the registration for the user with the given Id and the application defined in the request.',
      operationId: 'patchRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/registration/:userId/:applicationId',
    describeRoute({
      description:
        'Retrieves the user registration for the user with the given Id and the given application Id.',
      operationId: 'retrieveRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/registration/:userId/:applicationId',
    describeRoute({
      description:
        'Deletes the user registration for the given user and application along with the given JSON body that contains the event information. OR Deletes the user registration for the given user and application.',
      operationId: 'deleteUserRegistrationWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, applicationId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegistrationDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/search',
    describeRoute({
      description: 'Retrieves the users for the given Ids. If any Id is invalid, it is ignored.',
      operationId: 'searchUsersByIdsWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/search',
    describeRoute({
      description:
        'Request a refresh of the User search index. This API is not generally necessary and the search index will become consistent in a reasonable amount of time. There may be scenarios where you may wish to manually request an index refresh. One example may be  if you are using the Search API or Delete Tenant API immediately following a User Create etc, you may wish to request a refresh to  ensure the index immediately current before making a query request to the search index.',
      operationId: 'refreshUserSearchIndexWithId',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/search',
    describeRoute({
      description: 'Retrieves the users for the given search criteria and pagination.',
      operationId: 'searchUsersByQueryWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/two-factor/recovery-code/:userId',
    describeRoute({
      description: 'Retrieve two-factor recovery codes for a user.',
      operationId: 'retrieveTwoFactorRecoveryCodesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorRecoveryCodeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/recovery-code/:userId',
    describeRoute({
      description:
        'Generate two-factor recovery codes for a user. Generating two-factor recovery codes will invalidate any existing recovery codes.',
      operationId: 'generateTwoFactorRecoveryCodesWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorRecoveryCodeResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/two-factor/:userId',
    describeRoute({
      description: 'Updates the two-factor method for the given user using a JSON body.',
      operationId: 'updateTwoFactorWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TwoFactorUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/two-factor/:userId',
    describeRoute({
      description: 'Enable two-factor authentication for a user.',
      operationId: 'enableTwoFactorWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TwoFactorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/two-factor/:userId',
    describeRoute({
      description:
        'Disable two-factor authentication for a user using a JSON body rather than URL parameters. OR Disable two-factor authentication for a user.',
      operationId: 'deleteUserTwoFactorWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          methodId: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TwoFactorDisableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-email',
    describeRoute({
      description:
        'Re-sends the verification email to the user. If the Application has configured a specific email template this will be used instead of the tenant configuration. OR Re-sends the verification email to the user. OR Generate a new Email Verification Id to be used with the Verify Email API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      operationId: 'updateUserVerifyEmail',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyEmailResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          sendVerifyEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-email',
    describeRoute({
      description:
        "Administratively verify a user's email address. Use this method to bypass email verification for the user.  The request body will contain the userId to be verified. An API key is required when sending the userId in the request body. OR Confirms a user's email address.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the tenant is configured to gate a user until their email address is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's email address and mark the user's email address as verified.",
      operationId: 'createUserVerifyEmail',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifyEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/verify-registration',
    describeRoute({
      description:
        'Re-sends the application registration verification email to the user. OR Generate a new Application Registration Verification Id to be used with the Verify Registration API. This API will not attempt to send an email to the User. This API may be used to collect the verificationId for use with a third party system.',
      operationId: 'updateUserVerifyRegistration',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyRegistrationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          sendVerifyPasswordEmail: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/verify-registration',
    describeRoute({
      description:
        "Confirms a user's registration.   The request body will contain the verificationId. You may also be required to send a one-time use code based upon your configuration. When  the application is configured to gate a user until their registration is verified, this procedures requires two values instead of one.  The verificationId is a high entropy value and the one-time use code is a low entropy value that is easily entered in a user interactive form. The  two values together are able to confirm a user's registration and mark the user's registration as verified.",
      operationId: 'verifyUserRegistrationWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(VerifyRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/:userId',
    describeRoute({
      description: 'Retrieves the user for the given Id.',
      operationId: 'retrieveUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user/:userId',
    describeRoute({
      description: 'Updates the user with the given Id. OR Reactivates the user with the given Id.',
      operationId: 'updateUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ reactivate: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/:userId',
    describeRoute({
      description:
        'Creates a user. You can optionally specify an Id for the user, if not provided one will be generated.',
      operationId: 'createUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/:userId',
    describeRoute({
      description:
        'Deletes the user based on the given request (sent to the API as JSON). This permanently deletes all information, metrics, reports and data associated with the user. OR Deletes the user for the given Id. This permanently deletes all information, metrics, reports and data associated with the user. OR Deactivates the user with the given Id.',
      operationId: 'deleteUserWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hardDelete: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserDeleteSingleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/user/:userId',
    describeRoute({
      description: 'Updates, via PATCH, the user with the given Id.',
      operationId: 'patchUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fusionauth-tenantid': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn',
    describeRoute({
      description: 'Retrieves all WebAuthn credentials for the given user.',
      operationId: 'retrieveWebAuthnCredentialsForUserWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnCredentialResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn',
    describeRoute({
      description: 'Deletes all of the WebAuthn credentials for the given User Id.',
      operationId: 'deleteWebAuthnCredentialsForUserWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/assert',
    describeRoute({
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge without logging the user in',
      operationId: 'completeWebAuthnAssertionWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnAssertResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/import',
    describeRoute({
      description: 'Import a WebAuthn credential',
      operationId: 'importWebAuthnCredentialWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnCredentialImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/login',
    describeRoute({
      description:
        'Complete a WebAuthn authentication ceremony by validating the signature against the previously generated challenge and then login the user in',
      operationId: 'completeWebAuthnLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/complete',
    describeRoute({
      description:
        'Complete a WebAuthn registration ceremony by validating the client request and saving the new credential',
      operationId: 'completeWebAuthnRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnRegisterCompleteResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnRegisterCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/register/start',
    describeRoute({
      description:
        'Start a WebAuthn registration ceremony by generating a new challenge for the user',
      operationId: 'startWebAuthnRegistrationWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnRegisterStartResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnRegisterStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webauthn/start',
    describeRoute({
      description:
        'Start a WebAuthn authentication ceremony by generating a new challenge for the user',
      operationId: 'startWebAuthnLoginWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnStartResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebAuthnStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webauthn/:id',
    describeRoute({
      description: 'Retrieves the WebAuthn credential for the given Id.',
      operationId: 'retrieveWebAuthnCredentialWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebAuthnCredentialResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webauthn/:id',
    describeRoute({
      description: 'Deletes the WebAuthn credential for the given Id.',
      operationId: 'deleteWebAuthnCredentialWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhook',
    describeRoute({
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      operationId: 'retrieveWebhook',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook',
    describeRoute({
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      operationId: 'createWebhook',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhook/search',
    describeRoute({
      description: 'Searches webhooks with the specified criteria and pagination.',
      operationId: 'searchWebhooksByParametersWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          numberOfResults: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          startRow: Schema.optionalKey(Schema.String),
          tenantId: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/search',
    describeRoute({
      description: 'Searches webhooks with the specified criteria and pagination.',
      operationId: 'searchWebhooksWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSearchResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhook/:webhookId',
    describeRoute({
      description:
        'Retrieves the webhook for the given Id. If you pass in null for the Id, this will return all the webhooks.',
      operationId: 'retrieveWebhookWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: { description: 'Error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/webhook/:webhookId',
    describeRoute({
      description: 'Updates the webhook with the given Id.',
      operationId: 'updateWebhookWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhook/:webhookId',
    describeRoute({
      description:
        'Creates a webhook. You can optionally specify an Id for the webhook, if not provided one will be generated.',
      operationId: 'createWebhookWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhook/:webhookId',
    describeRoute({
      description: 'Deletes the webhook for the given Id.',
      operationId: 'deleteWebhookWithId',
      responses: {
        '200': { description: 'Success' },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhook/:webhookId',
    describeRoute({
      description: 'Patches the webhook with the given Id.',
      operationId: 'patchWebhookWithId',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
