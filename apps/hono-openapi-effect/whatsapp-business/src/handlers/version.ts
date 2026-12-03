import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ConnectedClientBusinessesResponseSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessSolutionCreateRequestSchema,
  WhatsAppBusinessSolutionCreateResponseSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionApplicationRoleSchema,
  WhatsAppBusinessSolutionsResponseSchema,
  AddPhoneNumbersRequestSchema,
  AddPhoneNumbersResponseSchema,
  PhoneNumberVerificationStatusSchema,
  PhoneNumberAvailabilityStatusSchema,
  PreVerifiedPhoneNumbersResponseSchema,
  WhatsAppBusinessAccountSchema,
  ClientWhatsAppBusinessAccountsResponseSchema,
  MMLiteOnboardingRequestSchema,
  WhatsAppBusinessTypeSchema,
  WhatsAppBusinessAccountsConnectionSchema,
  PreVerifiedPhoneNumberShareRequestSchema,
  PreVerifiedPhoneNumberShareResponseSchema,
  CallPermissionCheckResponsePayloadSchema,
  CallRequestPayloadSchema,
  CallTerminateRequestPayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateResponsePayloadSchema,
  ErrorResponseSchema,
  PagingInfoSchema,
  MarketingMessageRequestPayloadSchema,
  MarketingMessageResponsePayloadSchema,
  MessageSchema,
  MessageResponsePayloadSchema,
  QrCodeListSchema,
  CreateQrCodeRequestSchema,
  UpdateQrCodeRequestSchema,
  QrCodeResponseSchema,
  DeleteQrCodeResponseSchema,
  EncryptedMessageRequestSchema,
  EncryptedMessageResponseSchema,
  OfficialBusinessAccountStatusSchema,
  OfficialBusinessAccountUpdateRequestSchema,
  OfficialBusinessAccountUpdateResponseSchema,
  PhoneNumberInfoSchema,
  VerifyCodeRequestSchema,
  PhoneNumberStatusUpdateRequestSchema,
  MessageResponseSchema,
  SuccessResponseSchema,
  DeregisterResponseSchema,
  WhatsAppMessageDeliveryStatusSchema,
  MessageHistoryResponseSchema,
  WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
  RequestCodeRequestSchema,
  RequestCodeResponseSchema,
  CallingSettingsRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
  PayloadEncryptionSettingsRequestSchema,
  StorageConfigurationSettingsRequestSchema,
  PhoneNumberSettingsResponseSchema,
  VerifyCodeResponseSchema,
  WhatsAppBusinessEncryptionInfoSchema,
  WhatsAppBusinessEncryptionUploadRequestSchema,
  WhatsAppBusinessEncryptionUploadResponseSchema,
  WhatsAppBusinessProfileUpdateRequestSchema,
  WhatsAppBusinessProfileResponseSchema,
  WhatsAppBusinessProfileUpdateResponseSchema,
  BusinessComplianceInfoSchema,
  BusinessComplianceInfoUpdateRequestSchema,
  ErrorSchema,
  GroupInfoSchema,
  MessageHistoryEventsResponseSchema,
  WhatsAppBusinessAccountMigrationIntentSchema,
  PreVerifiedPhoneNumberValidationSchema,
  WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
  WhatsAppBusinessSolutionAccessTokenSchema,
  WhatsAppBusinessSolutionAcceptRequestSchema,
  WhatsAppBusinessSolutionAcceptResponseSchema,
  SolutionRejectRequestSchema,
  SolutionRejectResponseSchema,
  WhatsAppBusinessSolutionDeactivationRequestSchema,
  WhatsAppBusinessSolutionDeactivationResponseSchema,
  AssignedAccountsResponseSchema,
  WhatsAppAccountNumberSchema,
  AssignedUsersResponseSchema,
  ConversationalAutomationRequestSchema,
  ConversationalAutomationResponseSchema,
  InProgressOnBehalfRequestResponseSchema,
  OBOMobilityIntentNodeSchema,
  OBOMobilityIntentRequestSchema,
  OBOMobilityIntentResponseSchema,
  WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
  PhoneNumberCreateRequestSchema,
  PhoneNumberCreateResponseSchema,
  WhatsAppBusinessAccountSchedulesConnectionSchema,
  ScheduleCreateRequestSchema,
  ScheduleCreateResponseSchema,
  SetOBOMobilityIntentRequestSchema,
  SetOBOMobilityIntentResponseSchema,
  SetSolutionMigrationIntentRequestSchema,
  SetSolutionMigrationIntentResponseSchema,
  SolutionsListSchema,
  SubscribedAppsResponseSchema,
  SubscriptionRequestSchema,
  SubscriptionResponseSchema,
  ActivityListSchema,
  WhatsAppBusinessBotSchema,
  WhatsAppBusinessProfileNodeSchema,
  GetBlockedUsersResponseResponse,
  BlockUsersResponseResponse,
  UnblockUsersResponseResponse,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  InternalServerErrorResponse,
} from '../components'

export const versionHandler = new Hono()
  .get(
    '/:Version/:Application-ID/connected_client_businesses',
    describeRoute({
      summary: 'Get Connected Client Businesses',
      description:
        'Retrieve a list of client businesses connected to the specified application.\n\n\n**Use Cases:**\n- Monitor application-business client relationships\n- Verify connected business configurations\n- Retrieve business connection status and details\n- Manage client business access and permissions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness connection data can be cached for moderate periods, but status information may change.\nImplement appropriate cache invalidation strategies.\n',
      operationId: 'getConnectedClientBusinesses',
      tags: ['Application Business Connections'],
      responses: {
        '200': {
          description: 'Successfully retrieved connected client businesses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectedClientBusinessesResponseSchema)),
              examples: {
                multiple_businesses: {
                  summary: 'Multiple connected client businesses',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Example Client Business A',
                        verification_status: 'VERIFIED',
                        business_status: 'ACTIVE',
                        created_time: '2023-01-15T10:30:00Z',
                        updated_time: '2023-06-20T14:45:00Z',
                      },
                      {
                        id: '2345678901234567',
                        name: 'Example Client Business B',
                        verification_status: 'PENDING',
                        business_status: 'PENDING_APPROVAL',
                        created_time: '2023-03-10T09:15:00Z',
                        updated_time: '2023-03-10T09:15:00Z',
                      },
                    ],
                    paging: {
                      cursors: { after: 'QVFIUjNpUWpVWmRBd0Rn' },
                      next: 'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
                    },
                  },
                },
                single_business: {
                  summary: 'Single connected client business',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Example Client Business',
                        verification_status: 'VERIFIED',
                        business_status: 'ACTIVE',
                      },
                    ],
                  },
                },
                empty_response: { summary: 'No connected client businesses', value: { data: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: application_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access connected client businesses for this application",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Application ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this application',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    describeRoute({
      summary: 'Create Multi-Partner Solution',
      description:
        'Create a new Multi-Partner Solution that defines permission distribution between\na solution owner app and a partner app for WhatsApp Business messaging collaboration.\n\n\n**Permission Logic:**\n- Only one partner (owner or partner app) can have MESSAGING permission\n- At least one partner must have MESSAGING permission\n- Both partners automatically receive default solution partner permissions\n- Empty permission arrays indicate no configurable permissions for that partner\n\n\n**Solution Lifecycle:**\n- Solutions are created with INITIATED status\n- Require subsequent activation workflow through solution management\n- Can be managed through Partner Dashboard or solution management APIs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with WhatsApp Business Management throttling.\nUse appropriate retry logic with exponential backoff for rate-limited requests.\n\n\n**Validation:**\n- Partner app must be accessible and have proper capabilities\n- Permission combinations are validated against business logic rules\n- Solution names must meet length and content requirements\n',
      operationId: 'createWhatsAppBusinessSolution',
      tags: ['Multi-Partner Solutions', 'WhatsApp Business API'],
      responses: {
        '200': {
          description:
            'Multi-Partner Solution created successfully. The solution is created with INITIATED status\nand can be managed through subsequent API calls or Partner Dashboard.\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessSolutionCreateResponseSchema),
              ),
              examples: {
                successful_creation: {
                  summary: 'Successful solution creation',
                  value: { solution_id: '1234567890123456' },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid parameters provided. This includes validation failures\nfor permission logic, malformed IDs, or constraint violations.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_permissions: {
                  summary: 'Invalid permission combination',
                  value: {
                    error: {
                      message: 'Invalid Permissions for either of the partners',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
                invalid_app_id: {
                  summary: 'Invalid partner application ID',
                  value: {
                    error: {
                      message: 'Invalid parameter value for partner_app_id',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required or invalid access token provided.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_token: {
                  summary: 'Invalid or expired access token',
                  value: {
                    error: {
                      message: 'Invalid OAuth access token',
                      type: 'OAuthException',
                      code: 190,
                      error_subcode: 463,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Forbidden - Insufficient permissions or missing required capabilities.\nApp may lack whatsapp_business_management permission or required granular scopes.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                insufficient_permissions: {
                  summary: 'Missing required permissions',
                  value: {
                    error: {
                      message: 'Insufficient permissions for this operation',
                      type: 'OAuthException',
                      code: 200,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Application ID not found or not accessible to the requesting entity.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                app_not_found: {
                  summary: 'Application not found',
                  value: {
                    error: {
                      message: 'Application not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request is well-formed but contains business logic violations.\nThis includes cases where both partners have MESSAGING permission or neither has it.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                business_logic_violation: {
                  summary: 'Business logic constraint violation',
                  value: {
                    error: {
                      message: 'Invalid Permissions for either of the partners',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description:
            'Too Many Requests - Rate limiting threshold exceeded.\nImplement exponential backoff retry logic.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                rate_limited: {
                  summary: 'Rate limit exceeded',
                  value: {
                    error: {
                      message: 'Application request limit reached',
                      type: 'OAuthException',
                      code: 4,
                      is_transient: true,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Server Error - Unexpected server-side error occurred.\nThese errors are typically transient and should be retried.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                server_error: {
                  summary: 'Internal server error',
                  value: {
                    error: {
                      message: 'An unexpected error occurred',
                      type: 'GraphMethodException',
                      code: 2,
                      is_transient: true,
                      fbtrace_id: 'A1B2C3D4E5F6G7H8',
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WhatsAppBusinessSolutionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    describeRoute({
      summary: 'Get Multi-Partner Solutions for Application',
      description:
        "Retrieve all WhatsApp Business Multi-Partner Solutions associated with the specified application.\nThis includes both solutions owned by the application and solutions where the application\nacts as a partner.\n\n\n**Use Cases:**\n- Retrieve all solutions for an application's portfolio management\n- Filter solutions by ownership role (owner vs partner)\n- Monitor solution lifecycle and status changes across multiple solutions\n- Verify solution configuration before business onboarding operations\n- Check pending approval requests and status transitions\n\n\n**Filtering:**\nUse the `role` parameter to filter solutions by the application's relationship:\n- `OWNER`: Only solutions owned by this application\n- `PARTNER`: Only solutions where this application is a partner\n- No role parameter: All solutions (both owned and partnered)\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n",
      operationId: 'getApplicationWhatsAppBusinessSolutions',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully retrieved Multi-Partner Solutions for the application',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionsResponseSchema)),
              examples: {
                multiple_solutions: {
                  summary: 'Application with multiple solutions (owner and partner)',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'E-commerce Integration Solution',
                        status: 'ACTIVE',
                        status_for_pending_request: 'NONE',
                        owner_app: { id: '9876543210987654', name: 'Solution Partner App' },
                        owner_permissions: [
                          'MANAGE',
                          'DEVELOP',
                          'MANAGE_TEMPLATES',
                          'VIEW_INSIGHTS',
                        ],
                      },
                      {
                        id: '2345678901234567',
                        name: 'Customer Support Solution',
                        status: 'DRAFT',
                        status_for_pending_request: 'PENDING_ACTIVATION',
                      },
                    ],
                    paging: {
                      cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE' },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/whatsapp_business_solution?after=MTAxNTExOTQ1MjAwNzI5NDE',
                    },
                  },
                },
                owner_only_solutions: {
                  summary: 'Application as owner only (with role=OWNER filter)',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'E-commerce Integration Solution',
                        status: 'ACTIVE',
                        status_for_pending_request: 'NONE',
                      },
                    ],
                    paging: { cursors: {} },
                  },
                },
                empty_results: {
                  summary: 'No solutions found for application',
                  value: { data: [], paging: { cursors: {} } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: application_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access Multi-Partner Solutions for this application",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Application ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for these solutions',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(WhatsAppBusinessSolutionApplicationRoleSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    describeRoute({
      summary: 'Add Phone Number to Business Account',
      description:
        "Add a preverified phone number to a WhatsApp Business Account. This endpoint is used by\nPartners to create a pool of Partner owned numbers that end clients\ncan purchase.\n\n**Use Cases:**\n- Add new phone numbers to scale messaging operations\n- Set up phone numbers for different business locations\n- Manage phone number inventory for business messaging\n- Configure phone numbers for specific messaging workflows\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Phone Number Requirements:**\n- Must be in E.164 format (e.g., +1234567890)\n- Must not be already registered to another WhatsApp Business Account\n- Must be capable of receiving SMS for verification\n- Must comply with WhatsApp's business messaging policies\n",
      operationId: 'addPhoneNumbers',
      tags: ['Business Phone Numbers'],
      responses: {
        '200': {
          description: 'Phone number successfully added',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddPhoneNumbersResponseSchema)),
              examples: {
                success: {
                  summary: 'Phone number successfully added',
                  value: { id: '1234567890123456' },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid parameters, malformed request, or phone number already registered',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_phone_number: {
                  summary: 'Invalid phone number',
                  value: {
                    error: {
                      message: 'Invalid phone number',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to add phone numbers to this business account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Business ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Maximum number of phone numbers per business account exceeded',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddPhoneNumbersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    describeRoute({
      tags: ['Business Portfolio'],
      summary: 'Get Business Portfolio (Specific Fields)',
      description:
        'Endpoint reference: [Business](https://developers.facebook.com/docs/marketing-api/reference/business/)',
      operationId: 'getBusinessPortfolioSpecificFields',
      responses: {
        '200': {
          description: 'Example response',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'cross-origin-resource-policy': {
              $ref: '#/components/headers/cross-origin-resource-policy',
            },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-app-usage': { $ref: '#/components/headers/x-app-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-rlafr': { $ref: '#/components/headers/x-fb-rlafr' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['506914307656634'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Lucky Shrub'] }),
                    ),
                    timezone_id: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example response': {
                  value: { id: '506914307656634', name: 'Lucky Shrub', timezone_id: 0 },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Business-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['id,name,timezone_id'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    describeRoute({
      summary: 'Get Pre-Verified Phone Numbers',
      description:
        'Retrieve pre-verified phone numbers available for use with the specified business.\nThis endpoint provides information about phone numbers that have been pre-verified\nand are ready for immediate use with WhatsApp Business messaging operations.\n\n**Use Cases:**\n- Retrieve available pre-verified phone numbers for business messaging setup\n- Check verification status and availability of phone numbers\n- Monitor pre-verified phone number inventory\n- Validate phone number options before WhatsApp Business Account configuration\n- Facilitate quick business messaging setup with pre-verified numbers\n\n**Filtering and Pagination:**\n- Results can be filtered by verification status, availability, and country\n- Cursor-based pagination is supported for large result sets\n- Default page size is 25 items, maximum is 100 items per page\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number information can be cached for short periods, but availability status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumbers',
      tags: ['Pre-Verified Phone Numbers'],
      responses: {
        '200': {
          description: 'Successfully retrieved pre-verified phone numbers',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreVerifiedPhoneNumbersResponseSchema)),
              examples: {
                basic_response: {
                  summary: 'Basic response with pre-verified phone numbers',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        display_phone_number: '+1 (555) 123-4567',
                        country_prefix: 1,
                        verification_status: 'VERIFIED',
                        availability_status: 'AVAILABLE',
                        created_time: '2024-01-15T10:30:00Z',
                        last_updated: '2024-01-20T14:45:00Z',
                        supported_features: ['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS'],
                        country_code: 'US',
                        region: 'North America',
                      },
                      {
                        id: '2345678901234567',
                        display_phone_number: '+44 20 1234 5678',
                        country_prefix: 44,
                        verification_status: 'VERIFIED',
                        availability_status: 'AVAILABLE',
                        created_time: '2024-01-10T08:15:00Z',
                        last_updated: '2024-01-18T16:20:00Z',
                        supported_features: ['MESSAGING', 'TEMPLATES', 'ANALYTICS'],
                        country_code: 'GB',
                        region: 'Europe',
                      },
                    ],
                    paging: {
                      cursors: { after: 'QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0' },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
                    },
                  },
                },
                filtered_response: {
                  summary: 'Filtered response by country and status',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        display_phone_number: '+1 (555) 123-4567',
                        country_prefix: 1,
                        verification_status: 'VERIFIED',
                        availability_status: 'AVAILABLE',
                        country_code: 'US',
                        region: 'North America',
                      },
                    ],
                    paging: { cursors: {} },
                  },
                },
                empty_response: {
                  summary: 'Empty response when no phone numbers are available',
                  value: { data: [], paging: { cursors: {} } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_business_id: {
                  summary: 'Invalid business ID format',
                  value: {
                    error: {
                      message: 'Invalid parameter: business_id must be a valid numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_limit: {
                  summary: 'Invalid limit parameter',
                  value: {
                    error: {
                      message: 'Invalid parameter: limit must be between 1 and 100',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_cursor: {
                  summary: 'Invalid pagination cursor',
                  value: {
                    error: {
                      message: 'Invalid parameter: cursor is malformed or expired',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                insufficient_permissions: {
                  summary: 'Insufficient permissions to access pre-verified phone numbers',
                  value: {
                    error: {
                      message:
                        "Your app doesn't have permission to access pre-verified phone numbers for this business",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
                business_access_denied: {
                  summary: 'Business access denied',
                  value: {
                    error: {
                      message: 'Business is not accessible to your app',
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349175,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Access Denied',
                      error_user_msg: 'Cannot access the specified business',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Business does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Business not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                business_not_eligible: {
                  summary: 'Business not eligible for pre-verified phone numbers',
                  value: {
                    error: {
                      message: 'Business is not eligible for pre-verified phone number access',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_filter_combination: {
                  summary: 'Invalid filter parameter combination',
                  value: {
                    error: {
                      message:
                        'Invalid filter combination: specified filters cannot be used together',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          verification_status: Schema.optionalKey(PhoneNumberVerificationStatusSchema),
          availability_status: Schema.optionalKey(PhoneNumberAvailabilityStatusSchema),
          country_code: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    describeRoute({
      summary: 'Get Client WhatsApp Business Accounts',
      description:
        'Retrieve a list of WhatsApp Business Accounts that have been shared with the specified business.\n\n\n**Use Cases:**\n- Monitor shared WABA relationships and permissions\n- Verify WABA configuration and status information\n- Retrieve WABA details for business integrations\n- Manage multi-business WhatsApp messaging setups\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nWABA information can be cached for moderate periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getClientWhatsAppBusinessAccounts',
      tags: ['Client WhatsApp Business Accounts'],
      responses: {
        '200': {
          description: 'Successfully retrieved client WhatsApp Business Accounts',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ClientWhatsAppBusinessAccountsResponseSchema),
              ),
              examples: {
                multiple_accounts: {
                  summary: 'Multiple client WhatsApp Business Accounts',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Client Business WABA A',
                        account_review_status: 'APPROVED',
                        currency: 'USD',
                        country: 'US',
                        timezone_id: '1',
                        business_verification_status: 'VERIFIED',
                        ownership_type: 'CLIENT_OWNED',
                        is_enabled_for_insights: true,
                      },
                      {
                        id: '2345678901234567',
                        name: 'Client Business WABA B',
                        account_review_status: 'PENDING',
                        currency: 'EUR',
                        country: 'DE',
                        timezone_id: '5',
                        business_verification_status: 'PENDING',
                        ownership_type: 'AGENCY_OWNED',
                        is_enabled_for_insights: false,
                      },
                    ],
                    paging: {
                      cursors: { after: 'QVFIUjNpUWpVWmRBd0Rn' },
                      next: 'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
                    },
                  },
                },
                single_account: {
                  summary: 'Single client WhatsApp Business Account',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Client Business WABA',
                        account_review_status: 'APPROVED',
                        currency: 'USD',
                        country: 'US',
                        timezone_id: '1',
                        business_verification_status: 'VERIFIED',
                        ownership_type: 'CLIENT_OWNED',
                      },
                    ],
                  },
                },
                empty_response: {
                  summary: 'No client WhatsApp Business Accounts',
                  value: { data: [] },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: business_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access client WhatsApp Business Accounts for this business",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Business ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Business not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this business',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          business_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['STANDARD', 'PREMIUM', 'ENTERPRISE']))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          find: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    describeRoute({
      summary: 'Onboard Partners to MM Lite',
      description:
        'Send a request from the partner to onboard an end business to MM Lite.\nThis creates a business agreement request and sets OBO mobility intents\non eligible WhatsApp Business Accounts.\n\n\n**Business Flow:**\n1. Validates partner business and app permissions\n2. Checks end business eligibility for MM Lite\n3. Identifies eligible shared WABAs and OBO WABAs\n4. Sets mobility intents on eligible OBO WABAs (BSPs only)\n5. Creates business agreement request\n6. Returns request ID for tracking\n\n\n**BSP vs TP Behavior:**\n- BSPs (Business Solution Providers): Can create OBO WABAs and set mobility intents\n- TPs (Technology Partners): Can only create onboarding requests, no OBO WABA management\n\n\n**Rate Limiting:**\nSubject to business partner integrations use case throttling limits.\nUse appropriate retry logic with exponential backoff.\n\n\n**Idempotency:**\nIf a pending request already exists between the same partner and end business,\nthe existing request ID is returned instead of creating a duplicate.\n',
      operationId: 'onboardPartnersToMMLite',
      tags: ['MM Lite Onboarding'],
      responses: {
        '200': {
          description: 'Successfully created MM Lite onboarding request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MMLiteOnboardingRequestSchema)),
              examples: {
                new_request: {
                  summary: 'New onboarding request created',
                  value: { request_id: '1234567890123456' },
                },
                existing_request: {
                  summary: 'Existing pending request returned',
                  value: { request_id: '2345678901234567' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_business_id: {
                  summary: 'Invalid business ID format',
                  value: {
                    error: {
                      message: 'Invalid parameter: business_id must be a valid numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_solution_id: {
                  summary: 'Invalid solution ID format',
                  value: {
                    error: {
                      message: 'Invalid parameter: solution_id must be a valid numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                no_eligible_wabas: {
                  summary: 'No eligible WABAs found',
                  value: {
                    error: {
                      message:
                        'No eligible WhatsApp Business Accounts found for MM Lite onboarding',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                missing_permissions: {
                  summary: 'App missing required permissions',
                  value: {
                    error: {
                      message:
                        "Your app doesn't have the required whatsapp_business_management permission",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
                business_not_eligible: {
                  summary: 'End business not eligible for MM Lite',
                  value: {
                    error: {
                      message: 'End business is not eligible for MM Lite onboarding',
                      type: 'GraphMethodException',
                      code: 200,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                duplicate_request: {
                  summary: 'Duplicate onboarding request exists',
                  value: {
                    error: {
                      message: 'A business agreement request already exists between these parties',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Business ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Business not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                obo_mobility_error: {
                  summary: 'Error setting OBO mobility intents',
                  value: {
                    error: {
                      message:
                        'Failed to set OBO mobility intent on one or more WhatsApp Business Accounts',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                solution_not_found: {
                  summary: 'Solution ID not found or not accessible',
                  value: {
                    error: {
                      message: 'WhatsApp Business Solution not found or not accessible',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          solution_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    describeRoute({
      summary: 'Get Owned WhatsApp Business Accounts',
      description:
        'Retrieve WhatsApp Business Accounts owned by the specified business. This endpoint\nprovides comprehensive information about all WABAs owned by the business, including\naccount details, configuration, and status information.\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts owned by a business\n- Filter accounts by business type\n- Find specific accounts by ID\n- Monitor business portfolio of WhatsApp Business Accounts\n- Manage account access and permissions across multiple WABAs\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount information can be cached for short periods, but status and configuration\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getOwnedWhatsAppBusinessAccounts',
      tags: ['Owned WhatsApp Business Accounts'],
      responses: {
        '200': {
          description: 'Successfully retrieved owned WhatsApp Business Accounts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessAccountsConnectionSchema)),
              examples: {
                multiple_accounts: {
                  summary: 'Multiple owned WhatsApp Business Accounts',
                  value: {
                    data: [
                      {
                        id: '104996122399160',
                        name: 'Lucky Shrub',
                        message_template_namespace: '58e6d318_b627_4112_b9c7_2961197553ea',
                        timezone_id: '1',
                      },
                      {
                        id: '102290129340398',
                        name: 'Test WhatsApp Business Account',
                        message_template_namespace: 'ba30dd89_2ebd_41e4_b805_f2c05ae04cc9',
                        timezone_id: '1',
                      },
                    ],
                    paging: {
                      cursors: {
                        after:
                          'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
                        before:
                          'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
                      },
                    },
                  },
                },
                single_account: {
                  summary: 'Single owned WhatsApp Business Account',
                  value: {
                    data: [
                      {
                        id: '104996122399160',
                        name: 'Lucky Shrub',
                        message_template_namespace: '58e6d318_b627_4112_b9c7_2961197553ea',
                        timezone_id: '1',
                      },
                    ],
                  },
                },
                empty_result: { summary: 'No owned accounts found', value: { data: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: business_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this business's WhatsApp Business Accounts",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Business ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Business not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested filter combination is not supported',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(WhatsAppBusinessTypeSchema)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          before: Schema.optionalKey(Schema.String),
          last: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          find: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    describeRoute({
      summary: 'Share Pre-Verified Phone Number with Another Business',
      description:
        'Share a pre-verified phone number with another business entity, granting specified\npermissions for collaborative WhatsApp Business messaging operations.\n\n\n**Use Cases:**\n- Enable partner businesses to use your pre-verified phone numbers for messaging\n- Share phone number resources between parent and subsidiary businesses\n- Facilitate multi-business WhatsApp integrations with shared phone number access\n- Establish temporary or permanent phone number sharing relationships\n\n\n**Business Logic:**\n- Only businesses with appropriate ownership or sharing rights can share phone numbers\n- Shared phone numbers maintain original ownership while granting usage permissions\n- Multiple businesses can have access to the same phone number with different permission levels\n- Sharing relationships can be time-limited with automatic expiration\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Pre-verified phone number must exist and be accessible to the requesting business\n- Target business must be a valid and accessible business entity\n- Requested permissions must be valid and within the scope of allowed sharing permissions\n- Sharing operation must comply with business relationship and access control policies\n',
      operationId: 'sharePreVerifiedPhoneNumber',
      tags: ['Pre-Verified Phone Number Sharing'],
      responses: {
        '200': {
          description: 'Successfully shared pre-verified phone number with target business',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PreVerifiedPhoneNumberShareResponseSchema),
              ),
              examples: {
                successful_sharing: {
                  summary: 'Successful phone number sharing operation',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_phone_number_id: {
                  summary: 'Invalid pre-verified phone number ID',
                  value: {
                    error: {
                      message: 'Invalid preverified_id: must be a valid numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_business_id: {
                  summary: 'Invalid partner business ID',
                  value: {
                    error: {
                      message: 'Invalid partner_business_id: business not found or not accessible',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                insufficient_permissions: {
                  summary: 'Insufficient permissions to share phone number',
                  value: {
                    error: {
                      message:
                        "Your business doesn't have permission to share this pre-verified phone number",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg:
                        "Your business doesn't have permission to share this phone number",
                    },
                  },
                },
                business_relationship_denied: {
                  summary: 'Business relationship access denied',
                  value: {
                    error: {
                      message: 'Target business is not accessible or sharing is not allowed',
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349175,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Access Denied',
                      error_user_msg: 'Cannot share with the specified business',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Resource does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_number_not_found: {
                  summary: 'Pre-verified phone number not found',
                  value: {
                    error: {
                      message: 'Pre-verified phone number not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                business_not_found: {
                  summary: 'Business not found',
                  value: {
                    error: {
                      message: 'Business not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_number_not_shareable: {
                  summary: 'Phone number is not in a shareable state',
                  value: {
                    error: {
                      message: 'Pre-verified phone number is not in a shareable state',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                already_shared: {
                  summary: 'Phone number already shared with target business',
                  value: {
                    error: {
                      message:
                        'Pre-verified phone number is already shared with the target business',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                business_relationship_invalid: {
                  summary: 'Invalid business relationship for sharing',
                  value: {
                    error: {
                      message: 'Business relationship does not allow phone number sharing',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PreVerifiedPhoneNumberShareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    describeRoute({
      tags: ['Block Users'],
      summary: 'Get blocked users',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [GET WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Reading)',
      operationId: 'getBlockedUsers',
      responses: { '200': GetBlockedUsersResponseResponse },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    describeRoute({
      tags: ['Block Users'],
      summary: 'Block user(s)',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [POST WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Creating)',
      operationId: 'blockUserS',
      responses: { '200': BlockUsersResponseResponse },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    describeRoute({
      tags: ['Block Users'],
      summary: 'Unblock user(s)',
      description:
        '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [DELETE WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Deleting)',
      operationId: 'unblockUserS',
      responses: { '200': UnblockUsersResponseResponse },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    describeRoute({
      tags: ['Call Permissions'],
      summary: 'Check Call Permissions',
      description:
        'Check whether you have permission to call a WhatsApp user and what actions are available. This endpoint returns the current permission status for calling a specific user, along with available actions and their limits.\n\n**Permission Status:**\n- `granted`: You have active permission to call this user - `pending`: A permission request has been sent but not yet approved - `denied`: The user has denied call permissions - `expired`: Previous permission has expired\n\n**Available Actions:**\n- `start_call`: Initiate a new call to this user - `send_call_permission_request`: Send a permission request to this user\n\n**Error Handling:**\nThis endpoint may return various error codes including rate limiting errors if too many permission checks are made within a short period.\n',
      operationId: 'checkCallPermissions',
      responses: {
        '200': {
          description: 'Call Permissions Check Success',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CallPermissionCheckResponsePayloadSchema)),
              examples: {
                'Granted Permission': {
                  value: {
                    messaging_product: 'whatsapp',
                    permission: { status: 'granted', expiration_time: 1735689600 },
                    actions: [
                      {
                        action_name: 'start_call',
                        can_perform_action: true,
                        limits: [
                          {
                            time_period: '24h',
                            current_usage: 5,
                            max_allowed: 100,
                            limit_expiration_time: 1735689600,
                          },
                        ],
                      },
                      {
                        action_name: 'send_call_permission_request',
                        can_perform_action: false,
                        limits: null,
                      },
                    ],
                  },
                },
                'Pending Permission': {
                  value: {
                    messaging_product: 'whatsapp',
                    permission: { status: 'pending' },
                    actions: [
                      { action_name: 'start_call', can_perform_action: false },
                      { action_name: 'send_call_permission_request', can_perform_action: false },
                    ],
                  },
                },
                'Denied Permission': {
                  value: {
                    messaging_product: 'whatsapp',
                    permission: { status: 'denied' },
                    actions: [
                      { action_name: 'start_call', can_perform_action: false },
                      {
                        action_name: 'send_call_permission_request',
                        can_perform_action: true,
                        limits: [
                          {
                            time_period: '24h',
                            current_usage: 2,
                            max_allowed: 5,
                            limit_expiration_time: 1735689600,
                          },
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_wa_id: Schema.String.annotate({ jsonSchemaExamples: ['14085551234'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    describeRoute({
      tags: ['Calls'],
      summary: 'Manage Calls',
      description:
        'Use this endpoint to initiate, accept, reject, or terminate WhatsApp calls.\n\n**For initiating or managing a call:**\nSend a POST request with the appropriate action (connect, pre_accept, accept, reject, terminate).\n\n**For terminating a call:**\nSend a POST request with action "terminate" and the call_id.\n\n**Note:** Response with error code 138006 indicates a lack of a call request permission for this business number from the WhatsApp user.\n',
      operationId: 'manageCalls',
      responses: {
        '200': {
          description: 'Call Management Success',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]),
                ),
              ),
              examples: {
                'Connect Call Response': {
                  value: {
                    messaging_product: 'whatsapp',
                    calls: [{ id: 'wacid.ABGGFjFVU2AfAgo6V' }],
                  },
                },
                'Terminate Call Response': { value: { success: true } },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    describeRoute({
      summary: 'Get Active Groups',
      description: 'Retrieve a list of active groups for a given business phone number',
      operationId: 'getActiveGroups',
      responses: {
        '200': {
          description: 'List of active groups',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        groups: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Group ID' }),
                              ),
                              subject: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Group subject' }),
                              ),
                              created_at: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Group creation timestamp' }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    paging: Schema.optionalKey(PagingInfoSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    describeRoute({
      summary: 'Create Group',
      description: 'Create a new group and get an invite link',
      operationId: 'createGroup',
      responses: {
        '200': {
          description: 'Group creation request submitted successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    request_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Group creation request ID',
                        jsonSchemaExamples: ['106540352242922'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'Messaging product',
          }),
          subject: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
            jsonSchemaExamples: ['New Purchase Inquiry'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'Group description. Maximum 2048 characters.',
              jsonSchemaExamples: [
                'Jim, an existing client, would like to learn about new car purchase options for current year models.',
              ],
            }),
          ),
          join_approval_mode: Schema.Literals(['approval_required', 'auto_approve'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto_approve')))
            .annotate({
              description:
                'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    describeRoute({
      tags: ['Marketing Messages'],
      summary: 'Send Marketing Template Message',
      description:
        'Send marketing template messages using pre-approved templates. Supports optional product policy controls and message activity sharing settings.',
      operationId: 'sendMarketingMessage',
      responses: {
        '200': {
          description: 'Marketing message sent successfully',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MarketingMessageResponsePayloadSchema)),
              examples: {
                'Successful Response': {
                  summary: 'Successful marketing message response',
                  value: {
                    contacts: [{ input: '16315552222', wa_id: '16315552222' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v20.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MarketingMessageRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    describeRoute({
      tags: ['Media'],
      summary: 'Upload Image',
      description:
        'This request uploads an image as .jpeg. The parameters are specified as **form-data** in the request **body**.',
      operationId: 'uploadImage',
      responses: {
        '200': {
          description:
            'Upload Image JSON / Upload Sticker File (form-data) / Upload Sticker File JSON / Upload Audio (form-data) / Upload Audio JSON',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4490709327384033'] }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Upload Audio (form-data)': { value: { id: '<MEDIA_ID>' } },
                'Upload Audio JSON': { value: { id: '4490709327384033' } },
                'Upload Image JSON': { value: { id: '4490709327384033' } },
                'Upload Sticker File (form-data)': { value: { id: '<MEDIA_ID>' } },
                'Upload Sticker File JSON': { value: { id: '4490709327384033' } },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['@/local/path/file.ogg;type=ogg'] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(Schema.instanceOf(File)),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    describeRoute({
      tags: ['Messages'],
      summary: 'Send Message.',
      description: 'Send Message.',
      operationId: 'sendMessage',
      responses: {
        '200': {
          description:
            'Send Test Message / Send Text Message / Send Reply to Text Message / Send Reply with Reaction Message / Send Image Message by ID / Send Reply to Image Message by ID / Send Image Message by URL / Send Reply to Image Message by URL / Send Audio Message by ID / Send Reply to Audio Message by ID / Send Audio Message By URL / Send Reply to Audio Message by URL / Send Document Message by ID / Send Reply to Document Message by ID / Send Document Message by URL / Send Reply to Document Message by URL / Send Sticker Message By ID / Send Reply to Sticker Message by ID / Send Sticker Message By URL / Send Reply to Sticker Message by URL / Send Video Message By ID / Send Reply to Video Message by ID / Send Video Message By URL / Send Reply to Video Message by URL / Send Contact Message / Send Reply to Contact Message / Send Location Messages / Send Reply to Location Message / Send Message Template Text / Send Message Template Media / Send Interactive Message Template / Send List Message / Send Reply to List Message / Send Reply Button / Send Single Product Message / Example response / Example response / Send Draft Flow by Name / Send Draft Flow by ID / Send Published Flow by Name / Send Published Flow by ID / Send Flow Template Message / Send typing indicator and read receipt / Send Sample Text message / Send Sample Shipping Confirmation Template / Send Sample Issue Resolution Template',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponsePayloadSchema)),
              examples: {
                'Example response': {
                  value: {
                    contacts: [{ input: '+16505551234', wa_id: '16505551234' }],
                    messages: [
                      { id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJCOTY3NDc0NDFDRUI3NTA0Q0UA' },
                    ],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Audio Message By URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Audio Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Contact Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Document Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Document Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Draft Flow by ID': {
                  value: {
                    contacts: [{ input: '18055555555', wa_id: '18055555555' }],
                    messages: [{ id: 'wamid.HBgL...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Draft Flow by Name': {
                  value: {
                    contacts: [{ input: '18055555555', wa_id: '18055555555' }],
                    messages: [{ id: 'wamid.HBgL...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Flow Template Message': {
                  value: {
                    contacts: [{ input: '18055555555', wa_id: '18055555555' }],
                    messages: [{ id: 'wamid.HBgL...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Image Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Image Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Interactive Message Template': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send List Message': {
                  value: {
                    contacts: [{ input: '15555551234', wa_id: '<WHATSAPP_ID>' }],
                    messages: [{ id: 'wamid.ID' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Location Messages': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Message Template Media': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Message Template Text': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Published Flow by ID': {
                  value: {
                    contacts: [{ input: '18055555555', wa_id: '18055555555' }],
                    messages: [{ id: 'wamid.HBgL...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Published Flow by Name': {
                  value: {
                    contacts: [{ input: '18055555555', wa_id: '18055555555' }],
                    messages: [{ id: 'wamid.HBgL...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply Button': {
                  value: {
                    contacts: [{ input: 'PHONE_NUMBER', wa_id: 'WHATSAPP_ID' }],
                    messages: [{ id: 'wamid.ID' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Audio Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Audio Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Contact Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Document Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Document Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Image Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Image Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to List Message': {
                  value: {
                    contacts: [{ input: '15555551234', wa_id: '<WHATSAPP_ID>' }],
                    messages: [{ id: 'wamid.ID' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Location Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Sticker Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Sticker Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Text Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Video Message by ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply to Video Message by URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Reply with Reaction Message': {
                  value: {
                    contacts: [{ input: '<PHONE_NUMBER>', wa_id: '<WHATSAPP_ID>' }],
                    messages: [{ id: 'wamid.HBgLM...' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Sample Shipping Confirmation Template': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Sample Text message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Single Product Message': {
                  value: {
                    contacts: [{ input: '+1-631-555-5555', wa_id: '16315555555' }],
                    messages: [{ id: 'wamid.gBGGFlaCGg0xcvAdgmZ9plHrf2Mh-o' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Sticker Message By ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Sticker Message By URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Test Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Text Message': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Video Message By ID': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send Video Message By URL': {
                  value: {
                    contacts: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }],
                    messages: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' }],
                    messaging_product: 'whatsapp',
                  },
                },
                'Send typing indicator and read receipt': { value: { success: true } },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    describeRoute({
      summary: 'List All Message QR Codes',
      description:
        'Retrieve all message QR codes for a phone number, sorted by creation time (newest first).\nSupports field selection, filtering by code, cursor-based pagination, and QR image generation.\n',
      operationId: 'listAllQrCodes',
      tags: ['QR Code Collection'],
      responses: {
        '200': {
          description: 'Successfully retrieved the list of message QR codes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QrCodeListSchema)),
              examples: {
                default_fields: {
                  summary: 'Default fields response',
                  description:
                    'Response with default fields (code, prefilled_message, deep_link_url)',
                  value: {
                    data: [
                      {
                        code: '5QBPAD2DC6L5A1',
                        prefilled_message: 'Show me Cyber Tuesday deals!',
                        deep_link_url: 'https://wa.me/message/5QBPAD2DC6L5A1',
                      },
                      {
                        code: 'ANED2T5QRU7HG1',
                        prefilled_message: 'Show me Cyber Monday deals!',
                        deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                      },
                      {
                        code: 'WOMVT6TJ2BP7A1',
                        prefilled_message: 'Tell me more about your production workshop',
                        deep_link_url: 'https://wa.me/message/WOMVT6TJ2BP7A1',
                      },
                    ],
                  },
                },
                with_qr_image: {
                  summary: 'Response with QR code image',
                  description: 'Response including QR code image URL in SVG format',
                  value: {
                    data: [
                      {
                        code: 'FO7JXE4BG3RFG1',
                        prefilled_message: 'Tell me more about your event planning packages',
                        deep_link_url: 'https://wa.me/message/FO7JXE4BG3RFG1',
                        qr_image_url:
                          'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
                      },
                    ],
                  },
                },
                single_qr_code: {
                  summary: 'Filtered by specific QR code',
                  description: 'Response when filtering by a specific QR code ID',
                  value: {
                    data: [
                      {
                        code: 'ANED2T5QRU7HG1',
                        prefilled_message: 'Show me Cyber Monday deals!',
                        deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                      },
                    ],
                  },
                },
                empty_response: {
                  summary: 'No QR codes found',
                  description: 'Response when no QR codes exist or match the filter criteria',
                  value: { data: [] },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid fields parameter. Check field names and format specifications',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to list QR codes for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Too many API calls. Please try again later',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Z2-7]{14}$/),
              Schema.makeFilter((input) => [...input].length === 14, {
                expected: 'a string of 14 characters',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    describeRoute({
      summary: 'Create or Update Message QR Code',
      description:
        'Create a new QR code (without code parameter) or update existing QR code (with code parameter).\nSupports optional QR image generation in PNG or SVG format.\n',
      operationId: 'createOrUpdateQrCode',
      tags: ['QR Code Collection'],
      responses: {
        '200': {
          description: 'Successfully created or updated the message QR code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QrCodeResponseSchema)),
              examples: {
                created_qr_code_with_image: {
                  summary: 'Newly created QR code with image',
                  value: {
                    code: 'ANED2T5QRU7HG1',
                    prefilled_message: "Hi! I'm interested in your products. Can you help me?",
                    deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                    qr_image_url:
                      'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
                  },
                },
                updated_qr_code: {
                  summary: 'Updated existing QR code',
                  value: {
                    code: 'WOMVT6TJ2BP7A1',
                    prefilled_message: "Hello! I'd like to know more about your latest offers.",
                    deep_link_url: 'https://wa.me/message/WOMVT6TJ2BP7A1',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid prefilled_message length. Maximum 140 characters allowed',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to manage QR codes for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or QR code not found for update',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Too many QR code operations. Please try again later',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    describeRoute({
      summary: 'Get Individual Message QR Code',
      description:
        'Retrieve details for a specific QR code by its unique identifier.\nSupports field selection and QR image generation. Response returns QR code in data array for consistency.\n',
      operationId: 'getIndividualQrCode',
      tags: ['Individual QR Code'],
      responses: {
        '200': {
          description: 'Successfully retrieved the message QR code details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QrCodeResponseSchema)),
              examples: {
                default_fields: {
                  summary: 'Default fields response',
                  description:
                    'Response with default fields (code, prefilled_message, deep_link_url)',
                  value: {
                    data: [
                      {
                        code: 'ANED2T5QRU7HG1',
                        prefilled_message: 'Show me Cyber Monday deals!',
                        deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                      },
                    ],
                  },
                },
                with_qr_image_svg: {
                  summary: 'Response with SVG QR code image',
                  description: 'Response including QR code image URL in SVG format',
                  value: {
                    data: [
                      {
                        code: 'ANED2T5QRU7HG1',
                        prefilled_message: 'Show me Cyber Monday deals!',
                        deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                        qr_image_url:
                          'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
                      },
                    ],
                  },
                },
                with_creation_time: {
                  summary: 'Response with creation time (first-party apps only)',
                  description: 'Response including creation timestamp for first-party applications',
                  value: {
                    data: [
                      {
                        code: 'ANED2T5QRU7HG1',
                        prefilled_message: 'Show me Cyber Monday deals!',
                        deep_link_url: 'https://wa.me/message/ANED2T5QRU7HG1',
                        creation_time: 1672531200,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid QR code ID format or parameters',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid QR code ID format. Expected 14-character alphanumeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access QR codes for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID or QR code does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'QR code not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'QR Code Not Found',
                  error_user_msg:
                    "The QR code you're trying to access doesn't exist or has been deleted",
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Too many API calls. Please try again later',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    describeRoute({
      summary: 'Delete Individual Message QR Code',
      description:
        'Permanently delete a specific QR code. Once deleted, the QR code and deep link become invalid.\nDeletion cannot be undone and affects any existing marketing materials using the QR code.\n',
      operationId: 'deleteIndividualQrCode',
      tags: ['Individual QR Code'],
      responses: {
        '200': {
          description: 'Successfully deleted the message QR code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteQrCodeResponseSchema)),
              examples: {
                successful_deletion: {
                  summary: 'QR code successfully deleted',
                  description: 'Confirmation that the QR code has been permanently deleted',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid QR code ID format',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid QR code ID format. Expected 14-character alphanumeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to delete QR codes for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID or QR code does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                qr_code_not_found: {
                  summary: 'QR code not found',
                  description: "The specified QR code doesn't exist or has already been deleted",
                  value: {
                    error: {
                      message: 'QR code not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'QR Code Not Found',
                      error_user_msg:
                        "The QR code you're trying to delete doesn't exist or has already been deleted",
                    },
                  },
                },
                phone_number_not_found: {
                  summary: 'Phone number not found',
                  description: "The specified phone number ID doesn't exist or is not accessible",
                  value: {
                    error: {
                      message: 'Phone number not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Phone Number Not Found',
                      error_user_msg:
                        "The phone number you're trying to access doesn't exist or is not available",
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Too many deletion attempts. Please try again later',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    describeRoute({
      tags: ['Encrypted Messages'],
      summary: 'Send Encrypted Message',
      description:
        'Send encrypted messages using JWE (JSON Web Encryption) format. This endpoint provides an additional layer of security on top of existing standard TLS/SSL by accepting pre-encrypted message payloads and returning encrypted responses.\n\n**Important Notes:**\n- Only successful responses will be encrypted\n- Error responses will be returned unencrypted if the underlying JSON is incorrectly formatted\n- Payload encryption must be enabled for the phone number using the `POST /<Phone-Number-ID>/settings` endpoint\n- The encrypted payload must follow the same structure as the original `/messages` endpoint\n\n**Prerequisites:**\n- User Access Token with `whatsapp_business_messaging` permission\n- Valid `Phone-Number-ID` for your registered WhatsApp Business account\n- Payload encryption enabled for the phone number\n- Properly formatted JWE token containing encrypted message payload using supported algorithms\n\n**Supported Algorithms:**\n- **Content Encryption:** A128GCM, A256GCM...',
      operationId: 'sendEncryptedMessage',
      responses: {
        '200': {
          description: 'Encrypted message sent successfully',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptedMessageResponseSchema)),
              examples: {
                'Encrypted Message Success Response': {
                  summary: 'Successful encrypted message response',
                  value: {
                    encrypted_contents:
                      'eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ.encrypted_response_payload...',
                  },
                },
                'Encrypted Text Message Response': {
                  summary: 'Response for encrypted text message',
                  value: {
                    encrypted_contents: 'eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...',
                  },
                },
                'Encrypted Media Message Response': {
                  summary: 'Response for encrypted media message',
                  value: {
                    encrypted_contents:
                      'eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ.media_response...',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid JWE token or malformed request. Note: Error responses are returned unencrypted even when payload encryption is enabled.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'Invalid JWE Token': {
                  summary: 'Invalid JWE token format',
                  value: {
                    error: {
                      message: 'Invalid JWE token format',
                      type: 'OAuthException',
                      code: 400,
                      error_subcode: 1234567,
                    },
                  },
                },
                'Missing Required Fields': {
                  summary: 'Missing required fields',
                  value: {
                    error: {
                      message: 'Missing required field messaging_product',
                      type: 'OAuthException',
                      code: 400,
                      error_subcode: 1234568,
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Unauthorized - Invalid access token. Note: Error responses are returned unencrypted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'Invalid Access Token': {
                  summary: 'Invalid access token',
                  value: {
                    error: {
                      message: 'Invalid OAuth access token',
                      type: 'OAuthException',
                      code: 190,
                      error_subcode: 460,
                    },
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'Forbidden - Insufficient permissions. Note: Error responses are returned unencrypted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'Insufficient Permissions': {
                  summary: 'Insufficient permissions',
                  value: {
                    error: {
                      message: 'Insufficient permissions for this operation',
                      type: 'OAuthException',
                      code: 403,
                      error_subcode: 1234569,
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description:
            'Too Many Requests - Rate limit exceeded. Note: Error responses are returned unencrypted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'Rate Limit Exceeded': {
                  summary: 'Rate limit exceeded',
                  value: {
                    error: {
                      message: 'Rate limit exceeded',
                      type: 'OAuthException',
                      code: 4,
                      error_subcode: 2018001,
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error. Note: Error responses are returned unencrypted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                'Internal Server Error': {
                  summary: 'Internal server error',
                  value: {
                    error: {
                      message: 'An internal error occurred',
                      type: 'OAuthException',
                      code: 2,
                      error_subcode: 1675030,
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['1234567890123456'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EncryptedMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    describeRoute({
      summary: 'Get Official Business Account Status',
      description:
        'Retrieve the Official Business Account (OBA) status and related information for a WhatsApp Business Account phone number.\n\n**Use Cases:**\n- Check current OBA verification status\n- Monitor OBA application progress\n- Retrieve status messages for business account verification\n- Validate business credibility status\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nOBA status information can be cached for moderate periods, but status may change\nduring verification processes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getOfficialBusinessAccountStatus',
      tags: ['Official Business Account'],
      responses: {
        '200': {
          description: 'Successfully retrieved Official Business Account status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfficialBusinessAccountStatusSchema)),
              examples: {
                pending_status: {
                  summary: 'Pending OBA application',
                  value: {
                    id: '1234567890123456',
                    oba_status: 'PENDING',
                    status_message: 'Your Official Business Account application is under review',
                  },
                },
                approved_status: {
                  summary: 'Approved OBA status',
                  value: {
                    id: '2345678901234567',
                    oba_status: 'APPROVED',
                    status_message: 'Your Official Business Account has been approved',
                  },
                },
                rejected_status: {
                  summary: 'Rejected OBA application',
                  value: {
                    id: '3456789012345678',
                    oba_status: 'REJECTED',
                    status_message:
                      'Your Official Business Account application was rejected. Please review the requirements and reapply.',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this phone number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    describeRoute({
      summary: 'Update Official Business Account Status',
      description:
        'Update or modify the Official Business Account (OBA) status for a WhatsApp Business Account phone number.\nThis endpoint allows businesses to submit new applications, withdraw existing applications, or resubmit\nafter addressing rejection reasons.\n\n**Use Cases:**\n- Submit initial Official Business Account application\n- Withdraw pending OBA application\n- Resubmit OBA application after addressing rejection feedback\n- Update application data for pending applications\n\n**Application Data Requirements:**\nWhen submitting or resubmitting an OBA application, certain business information may be required\ndepending on the current status and previous submissions.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions on application submissions\nto prevent abuse. Use appropriate retry logic with exponential backoff.\n\n**Status Transitions:**\n- Applications can only be submitted when no active application exists\n- Withdrawals are only allowed for pending applications\n- Resubmissions are only allowed after rejection\n',
      operationId: 'GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPost',
      tags: ['Official Business Account'],
      responses: {
        '200': {
          description: 'Successfully updated Official Business Account status',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OfficialBusinessAccountUpdateResponseSchema),
              ),
              examples: {
                successful_submission: {
                  summary: 'Successful application submission',
                  value: {
                    success: true,
                    message: 'Official Business Account application submitted successfully',
                    updated_status: {
                      id: '1234567890123456',
                      oba_status: 'PENDING',
                      status_message: 'Your Official Business Account application is under review',
                    },
                    tracking_id: 'oba_req_1234567890abcdef',
                  },
                },
                successful_withdrawal: {
                  summary: 'Successful application withdrawal',
                  value: {
                    success: true,
                    message: 'Official Business Account application withdrawn successfully',
                    updated_status: {
                      id: '1234567890123456',
                      oba_status: 'CANCELLED',
                      status_message: 'Official Business Account application has been cancelled',
                    },
                    tracking_id: 'oba_req_fedcba0987654321',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid parameters, malformed request, or invalid state transition',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_action: {
                  summary: 'Invalid action for current status',
                  value: {
                    error: {
                      message: 'Cannot submit application: An active application already exists',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_data: {
                  summary: 'Missing required application data',
                  value: {
                    error: {
                      message:
                        'Missing required application data: business_name is required for SUBMIT_APPLICATION',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to modify this WhatsApp Business Account phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to modify this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '409': {
          description: 'Conflict - Invalid state transition or conflicting request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_transition: {
                  summary: 'Invalid status transition',
                  value: {
                    error: {
                      message: 'Cannot withdraw application: No pending application found',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                concurrent_modification: {
                  summary: 'Concurrent modification detected',
                  value: {
                    error: {
                      message:
                        'Application status was modified by another request. Please refresh and try again',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request is valid but cannot be processed due to business rules',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_data: {
                  summary: 'Invalid application data format',
                  value: {
                    error: {
                      message: 'Invalid website URL format: URL must be a valid HTTPS URL',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                business_rules: {
                  summary: 'Business rule violation',
                  value: {
                    error: {
                      message: 'Business name cannot exceed 255 characters',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded or too many application attempts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                rate_limit: {
                  summary: 'Standard rate limit exceeded',
                  value: {
                    error: {
                      message: 'Application request limit reached',
                      type: 'OAuthException',
                      code: 4,
                      error_subcode: 2446079,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
                application_limit: {
                  summary: 'Application submission limit reached',
                  value: {
                    error: {
                      message: 'Too many application attempts. Please wait before submitting again',
                      type: 'OAuthException',
                      code: 4,
                      error_subcode: 2446080,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfficialBusinessAccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    describeRoute({
      tags: ['Phone Numbers'],
      summary: 'Retrieve WhatsApp Business Phone Number Information',
      description:
        "Retrieve comprehensive information about a WhatsApp Business phone number using its unique ID (CSID).\nThis endpoint provides phone number status, verification details, quality metrics, and configuration information.\n\n**Core Information Returned:**\n- Phone number ID and display format\n- Verification status and verified business name\n- Quality rating based on message delivery performance\n- Code verification status for two-step verification\n- Display name certification status (when requested)\n\n**Quality Rating System:**\nThe quality rating reflects how recipients have been receiving messages from this phone number:\n- **GREEN**: High quality - messages are being delivered and engaged with well\n- **YELLOW**: Medium quality - some delivery or engagement issues detected\n- **RED**: Low quality - significant delivery or engagement problems\n- **NA**: Quality rating not yet determined (new phone numbers)\n\n**Display Name Status:**\nWhen requesting the `name_status` field, you'll receive the current verification status:\n- **APPROVED**: Business display name has been verified and is ready to use\n- **AVAILABLE_WITHOUT_REVIEW**: Display name is ready to use without additional review\n- **DECLINED**: Business display name verification was rejected\n- **EXPIRED**: Display name approval has expired\n- **PENDING_REVIEW**: Display name verification request is under review\n- **NONE**: No display name verification request exists\n\n**Code Verification Status:**\nIndicates the two-step verification status:\n- **VERIFIED**: Phone number has completed two-step verification\n- **UNVERIFIED**: Two-step verification is pending or incomplete\n\n**Use Cases:**\n- Monitor phone number quality and delivery performance\n- Check verification and display name status\n- Validate phone number configuration before sending messages\n- Retrieve display information for business profiles\n- Audit phone number compliance and status\n\nFor more information on quality ratings, see [WhatsApp Business Account Message Quality Rating](https://www.facebook.com/business/help/896873687365001).\n",
      operationId: 'getPhoneNumberById',
      responses: {
        '200': {
          description:
            'Successfully retrieved phone number information. The response includes core phone number details\nand any additional fields requested via the `fields` parameter.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PhoneNumberInfoSchema)),
              examples: {
                default_response: {
                  summary: 'Default phone number information',
                  description: 'Basic phone number details without additional fields',
                  value: {
                    id: '106853218861309',
                    display_phone_number: '+1 555-555-5555',
                    verified_name: 'Jaspers Market',
                    quality_rating: 'GREEN',
                  },
                },
                with_name_status: {
                  summary: 'Phone number with display name status',
                  description: 'Includes business name certification status',
                  value: {
                    id: '106853218861309',
                    display_phone_number: '+1 555-555-5555',
                    verified_name: 'Jaspers Market',
                    quality_rating: 'GREEN',
                    name_status: 'AVAILABLE_WITHOUT_REVIEW',
                  },
                },
                with_verification_status: {
                  summary: 'Phone number with code verification status',
                  description: 'Includes two-step verification status',
                  value: {
                    id: '106853218861309',
                    display_phone_number: '+1 555-555-5555',
                    verified_name: 'Jaspers Market',
                    quality_rating: 'GREEN',
                    code_verification_status: 'VERIFIED',
                  },
                },
                comprehensive_response: {
                  summary: 'Full phone number information',
                  description: 'All available fields included in response',
                  value: {
                    id: '106853218861309',
                    display_phone_number: '+1 555-555-5555',
                    verified_name: 'Jaspers Market',
                    quality_rating: 'GREEN',
                    name_status: 'APPROVED',
                    code_verification_status: 'VERIFIED',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_version: {
                  summary: 'Invalid API version format',
                  value: {
                    error: {
                      message: "Invalid version format. Use format like 'v23.0'",
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_phone_id: {
                  summary: 'Invalid phone number ID format',
                  value: {
                    error: {
                      message: 'Invalid phone number ID format. Must be numeric.',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_fields: {
                  summary: 'Invalid fields parameter',
                  value: {
                    error: {
                      message:
                        'Invalid field requested. Available fields: name_status, code_verification_status',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_token: {
                  summary: 'Invalid access token',
                  value: {
                    error: {
                      message: 'Invalid OAuth access token',
                      type: 'OAuthException',
                      code: 190,
                      error_subcode: 463,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                expired_token: {
                  summary: 'Expired access token',
                  value: {
                    error: {
                      message: 'Error validating access token: Session has expired',
                      type: 'OAuthException',
                      code: 190,
                      error_subcode: 463,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_token: {
                  summary: 'Missing access token',
                  value: {
                    error: {
                      message: 'An access token is required to request this resource',
                      type: 'OAuthException',
                      code: 104,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                insufficient_permissions: {
                  summary: 'Insufficient app permissions',
                  value: {
                    error: {
                      message: "Your app doesn't have permission to access this phone number",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                not_linked_to_waba: {
                  summary: 'App not linked to WhatsApp Business Account',
                  value: {
                    error: {
                      message:
                        'Your app is not linked to the WhatsApp Business Account that owns this phone number',
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349175,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_permissions: {
                  summary: 'Missing required permissions',
                  value: {
                    error: {
                      message:
                        'Requires whatsapp_business_messaging or whatsapp_business_management permission',
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349176,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_not_found: {
                  summary: 'Phone number not found',
                  value: {
                    error: {
                      message: 'Phone number not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                deleted_phone: {
                  summary: 'Phone number has been deleted',
                  value: {
                    error: {
                      message: 'This phone number has been deleted and is no longer accessible',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                waba_not_found: {
                  summary: 'WhatsApp Business Account not found',
                  value: {
                    error: {
                      message:
                        'The WhatsApp Business Account associated with this phone number could not be found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_not_registered: {
                  summary: 'Phone number not registered',
                  value: {
                    error: {
                      message: 'The phone number is not registered with WhatsApp Business API',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                phone_in_review: {
                  summary: 'Phone number under review',
                  value: {
                    error: {
                      message:
                        'Phone number is currently under review and information is not available',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                temporarily_unavailable: {
                  summary: 'Phone number temporarily unavailable',
                  value: {
                    error: {
                      message:
                        'Phone number information is temporarily unavailable. Please try again later.',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                rate_limit_exceeded: {
                  summary: 'Application rate limit exceeded',
                  value: {
                    error: {
                      message: 'Application request limit reached',
                      type: 'OAuthException',
                      code: 4,
                      error_subcode: 2446079,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
                user_rate_limit: {
                  summary: 'User-level rate limit exceeded',
                  value: {
                    error: {
                      message: 'User request limit reached',
                      type: 'OAuthException',
                      code: 17,
                      error_subcode: 2446079,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
                business_rate_limit: {
                  summary: 'Business-level rate limit exceeded',
                  value: {
                    error: {
                      message: 'Business request limit reached for WhatsApp Business Account',
                      type: 'OAuthException',
                      code: 80007,
                      error_subcode: 2446079,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                internal_error: {
                  summary: 'Generic internal server error',
                  value: {
                    error: {
                      message: 'An unexpected error occurred. Please retry your request',
                      type: 'GraphMethodException',
                      code: 2,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
                service_unavailable: {
                  summary: 'WhatsApp service temporarily unavailable',
                  value: {
                    error: {
                      message: 'WhatsApp Business API service is temporarily unavailable',
                      type: 'GraphMethodException',
                      code: 2,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
                database_error: {
                  summary: 'Database connectivity error',
                  value: {
                    error: {
                      message: 'Database temporarily unavailable. Please retry your request',
                      type: 'GraphMethodException',
                      code: 2,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      is_transient: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['name_status,code_verification_status'],
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    describeRoute({
      summary: 'Update WhatsApp Business Account Phone Number Status and Configuration',
      description:
        'Update the status and configuration of a WhatsApp Business Account phone number.\nThis endpoint supports comprehensive phone number management including status updates,\nwebhook configuration, security settings, and business profile management.\n\n**Supported Operations:**\n- Update connection status between WhatsApp Business Account and phone number\n- Configure webhook endpoints for message delivery notifications\n- Set up two-step verification and security notifications\n- Update display names for name verification\n- Configure search visibility and privacy settings\n- Set username for the WhatsApp Business Account\n- Override webhook callback URIs for message notifications\n\n**Business Logic Requirements:**\n- App must be linked to the WhatsApp Business Account\n- Webhook subscription must exist before configuring callback URI overrides\n- Callback URI verification is performed for external URLs\n- Internal URLs are allowed for development environments\n\n**Rate Limiting:**\nWhatsApp use case throttling applies. Use appropriate retry logic with exponential backoff.\n\n**Security Validations:**\n- App-to-WABA linking validation enforced\n- Webhook callback URI verification required for external URLs\n- Business integration system user checks for AI bot onboarding\n- Capability checks for first-party app access\n',
      operationId: 'updatePhoneNumberStatus',
      tags: ['Phone Numbers'],
      responses: {
        '200': {
          description: 'Operation completed successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([MessageResponseSchema, SuccessResponseSchema]),
                ),
              ),
              examples: {
                message_sent: {
                  summary: 'Message sent successfully',
                  value: {
                    messaging_product: 'whatsapp',
                    contacts: [{ input: '+1234567890', wa_id: '1234567890' }],
                    messages: [
                      { id: 'wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA=' },
                    ],
                  },
                },
                settings_updated: {
                  summary: 'Settings updated successfully',
                  value: { success: true },
                },
                phone_registered: {
                  summary: 'Phone number registered successfully',
                  value: { success: true },
                },
                code_verified: {
                  summary: 'Verification code verified successfully',
                  value: { success: true },
                },
                two_step_verification_set: {
                  summary: 'Two-step verification code set successfully',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: recipient phone number format is incorrect',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The phone number is not registered',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PhoneNumberStatusUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    describeRoute({
      summary: 'Deregister WhatsApp Business Phone Number',
      description:
        'Deregister a WhatsApp Business phone number from the Facebook Hosted System.\nThis operation removes the phone number from the WhatsApp Business Platform\nand makes it available for re-registration if needed.\n\n\n**Important Notes:**\n- Phone number must be currently linked in Facebook Hosted System\n- Phone number must be registered on the WhatsApp Business Platform\n- Cannot deregister phone numbers associated with SMB accounts\n- Rate limiting is enforced to prevent abuse\n- Deregistration triggers activity logging for audit purposes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions for registration\noperations. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nDeregistration status changes are immediate and should not be cached.\n',
      operationId: 'deregisterPhoneNumber',
      tags: ['Phone Number Management'],
      responses: {
        '200': {
          description: 'Successfully deregistered the phone number',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeregisterResponseSchema)),
              examples: {
                successful_deregistration: {
                  summary: 'Successful phone number deregistration',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or phone number state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_not_linked: {
                  summary: 'Phone number not linked in Facebook Hosted System',
                  value: {
                    error: {
                      message: 'Phone number is not currently linked in Facebook Hosted System',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                smb_account_error: {
                  summary: 'SMB account deregistration not allowed',
                  value: {
                    error: {
                      message:
                        'Deregister endpoint is not available for API solution for SMB businesses.',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                phone_not_registered: {
                  summary: 'Phone number not registered on platform',
                  value: {
                    error: {
                      message: 'Phone number not registered on the WhatsApp Business Platform.',
                      type: 'OAuthException',
                      code: 100,
                      error_subcode: 2207051,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The phone number cannot be deregistered in its current state',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Rate limit exceeded for deregistration requests',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    describeRoute({
      summary: 'Get WhatsApp Business Account Message History',
      description:
        'Retrieve paginated message history for a WhatsApp Business Account phone number,\nincluding delivery status events, timestamps, and webhook update information.\n\n\n**Use Cases:**\n- Track message delivery status and events\n- Monitor webhook delivery and update states\n- Retrieve historical message delivery information\n- Debug message delivery issues and webhook failures\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history data can be cached for moderate periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
      operationId: 'getMessageHistory',
      tags: ['Message History'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Account message history',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageHistoryResponseSchema)),
              examples: {
                message_history_with_events: {
                  summary: 'Message history with delivery status events',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        message_id: 'wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA==',
                        events: {
                          data: [
                            {
                              id: '2345678901234567',
                              delivery_status: 'SENT',
                              timestamp: 1640995200,
                              webhook_update_state: 'DELIVERED',
                              application: { id: '9876543210987654' },
                              webhook_uri: 'https://example.com/webhook',
                            },
                            {
                              id: '3456789012345678',
                              delivery_status: 'DELIVERED',
                              timestamp: 1640995260,
                              webhook_update_state: 'DELIVERED',
                              application: { id: '9876543210987654' },
                              webhook_uri: 'https://example.com/webhook',
                            },
                          ],
                        },
                      },
                      {
                        id: '4567890123456789',
                        message_id: 'wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTJHAA==',
                        events: {
                          data: [
                            {
                              id: '5678901234567890',
                              delivery_status: 'READ',
                              timestamp: 1640995320,
                              webhook_update_state: 'DELIVERED',
                              application: { id: '9876543210987654' },
                              webhook_uri: 'https://example.com/webhook',
                            },
                          ],
                        },
                      },
                    ],
                    paging: {
                      cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE=', before: 'MAZDZD' },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
                    },
                  },
                },
                filtered_by_message_id: {
                  summary: 'Message history filtered by specific message ID',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        message_id: 'wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA==',
                        events: {
                          data: [
                            {
                              id: '2345678901234567',
                              delivery_status: 'SENT',
                              timestamp: 1640995200,
                              webhook_update_state: 'DELIVERED',
                            },
                            {
                              id: '3456789012345678',
                              delivery_status: 'DELIVERED',
                              timestamp: 1640995260,
                              webhook_update_state: 'DELIVERED',
                            },
                            {
                              id: '4567890123456789',
                              delivery_status: 'READ',
                              timestamp: 1640995320,
                              webhook_update_state: 'DELIVERED',
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: message_id format is invalid',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access message history for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested message_id was not found in the message history',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    describeRoute({
      summary: 'Register WhatsApp Business Phone Number',
      description:
        'Register a WhatsApp Business phone number for messaging capabilities and enable\ntwo-step verification. This is a required step before sending messages through\nthe WhatsApp Business Cloud API.\n\n\n**Registration Process:**\n1. Phone number must be in UNVERIFIED status\n2. Provide a 6-digit PIN for two-step verification\n3. Optionally provide backup data for account migration\n4. Registration activates messaging capabilities\n\n\n**Migration Support:**\nFor migrating from on-premises WhatsApp Business API, include backup data\nwith password and encrypted account information.\n\n\n**Rate Limiting:**\nRegistration attempts are rate-limited to prevent abuse. Standard Graph API\nrate limits apply with additional restrictions for registration endpoints.\n\n\n**Security Requirements:**\n- Two-step verification is mandatory for all registered numbers\n- PIN must be securely stored and managed by the business\n- Registration enables webhook delivery and message sending capabilities\n',
      operationId: 'registerWhatsAppBusinessPhoneNumber',
      tags: ['Phone Number Registration'],
      responses: {
        '200': {
          description: 'Successfully registered WhatsApp Business phone number',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessPhoneNumberRegistrationResponseSchema),
              ),
              examples: {
                successful_registration: {
                  summary: 'Successful registration',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid PIN format. PIN must be exactly 6 digits',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to register this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Phone number cannot be registered in current state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Phone number is already registered or in invalid state for registration',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Registration rate limit exceeded',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'An unexpected error occurred during registration. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    describeRoute({
      summary: 'Request Phone Number Verification Code',
      description:
        'Request a verification code for a WhatsApp Business phone number via SMS or voice call.\nThis is the first step in the phone number verification process.\n\n\n**Use Cases:**\n- Initial verification of newly added phone numbers\n- Re-verification when phone number status requires it\n- Switching between SMS and voice verification methods\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Additional rate limiting may be enforced\nfor verification code requests to prevent abuse.\n\n**Security:**\nVerification codes are sent only to the registered phone number and expire\nafter a short time period. Multiple failed attempts may result in temporary blocking.\n',
      operationId: 'requestVerificationCode',
      tags: ['Phone Number Verification'],
      responses: {
        '200': {
          description: 'Successfully requested verification code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestCodeResponseSchema)),
              examples: {
                success_response: {
                  summary: 'Successful verification code request',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: code_method must be SMS or VOICE',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number is not eligible for verification at this time',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RequestCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get phone number settings',
      description:
        'Retrieve current settings for a WhatsApp Business phone number.\nReturns calling settings, payload encryption settings, and data\nstorage configurations.\n',
      operationId: 'getPhoneNumberSettings',
      responses: {
        '200': {
          description: 'Current phone number settings retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PhoneNumberSettingsResponseSchema)),
              examples: {
                'Basic settings response': {
                  value: {
                    calling: {
                      status: 'enabled',
                      call_icon_visibility: 'visible',
                      ip_addresses: { default: ['157.240.0.1', '157.240.0.2'] },
                      callback_permission_status: 'enabled',
                      video: { status: 'enabled' },
                    },
                    payload_encryption: { status: 'disabled' },
                    storage_configuration: { status: 'default' },
                  },
                },
                'Settings with SIP and encryption': {
                  value: {
                    calling: {
                      status: 'enabled',
                      call_icon_visibility: 'visible',
                      ip_addresses: { default: ['157.240.0.1', '157.240.0.2'] },
                      callback_permission_status: 'enabled',
                      srtp_key_exchange_protocol: 'DTLS-SRTP',
                      sip: {
                        status: 'enabled',
                        servers: [{ app_id: '12345', hostname: 'sip.whatsapp.com', port: 5060 }],
                      },
                      video: { status: 'enabled' },
                    },
                    payload_encryption: {
                      status: 'enabled',
                      client_encryption_key_fingerprint: 'SHA256:abcd1234...',
                      cloud_encryption_key: 'eyJhbGc...',
                    },
                    storage_configuration: {
                      status: 'in_country_storage_enabled',
                      data_localization_region: 'us',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_sip_credentials: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update phone number settings',
      description:
        'Update various settings for a WhatsApp Business phone number.\nYou can configure calling settings, user identity change settings,\npayload encryption, and data storage configurations.\nOnly one feature setting can be specified per request.\n',
      operationId: 'updatePhoneNumberSettings',
      responses: {
        '200': {
          description: 'Settings updated successfully',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Settings updated successfully': { value: { success: true } } },
            },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          CallingSettingsRequestSchema,
          UserIdentityChangeSettingsRequestSchema,
          PayloadEncryptionSettingsRequestSchema,
          StorageConfigurationSettingsRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/verify_code',
    describeRoute({
      summary: 'Verify Phone Number Verification Code',
      description:
        'Verify a phone number verification code for a WhatsApp Business Account phone number.\nThis endpoint is used to complete the phone number verification process by submitting\nthe verification code received via SMS or voice call.\n\n\n**Use Cases:**\n- Complete phone number verification during initial setup\n- Verify phone number ownership for messaging capabilities\n- Finalize phone number registration process\n- Complete phone number migration verification\n\n\n**Rate Limiting:**\nVerification attempts are rate-limited to prevent abuse. Failed attempts may result\nin temporary blocking. Use appropriate retry logic with exponential backoff.\n\n\n**Security:**\nVerification codes are time-limited (typically 10 minutes) and single-use.\nMultiple failed attempts may trigger additional security measures.\n',
      operationId: 'verifyPhoneNumberCode',
      tags: ['Phone Number Verification'],
      responses: {
        '200': {
          description: 'Successfully verified the phone number verification code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyCodeResponseSchema)),
              examples: {
                successful_verification: {
                  summary: 'Successful verification response',
                  value: { success: true, id: '1234567890123456' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid verification code format',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to verify this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Invalid or expired verification code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The verification code is invalid or has expired',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Verification Failed',
                  error_user_msg: 'The verification code you entered is invalid or has expired',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Too many verification attempts. Please try again later',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    describeRoute({
      summary: 'Get Business Encryption Public Key',
      description:
        'Retrieve the current business public key and its signature verification status.\n\nThis endpoint returns the public key that is currently configured for encrypting\nmessage payloads and indicates whether the stored signature is valid or has a mismatch.\n\n**Use Cases:**\n- Verify current encryption configuration\n- Check public key signature validation status\n- Retrieve public key for client-side encryption setup\n- Monitor encryption key status for security compliance\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPublic key information can be cached for moderate periods, but signature status\nmay change and should be checked regularly for security validation.\n',
      operationId: 'getBusinessEncryptionPublicKey',
      tags: ['Flows', 'Setup Endpoint Encryption', 'Business Encryption'],
      responses: {
        '200': {
          description: 'Successfully retrieved business encryption public key information',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(WhatsAppBusinessEncryptionInfoSchema)),
                  }),
                ),
              ),
              examples: {
                valid_key: {
                  summary: 'Valid public key with verified signature',
                  value: {
                    data: [
                      {
                        business_public_key:
                          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
                        business_public_key_signature_status: 'VALID',
                      },
                    ],
                  },
                },
                mismatch_key: {
                  summary: 'Public key with signature mismatch',
                  value: {
                    data: [
                      {
                        business_public_key: ' ',
                        business_public_key_signature_status: 'MISMATCH',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this phone number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    describeRoute({
      summary: 'Set Business Encryption Public Key',
      description:
        "Upload and configure a business public key for message payload encryption.\n\nThis endpoint accepts a business public key in PEM format, validates it,\nand stores it with a cryptographic signature for future use in encrypting\nmessage payloads and data channel requests.\n\n**Use Cases:**\n- Initial setup of encryption for WhatsApp Business messaging\n- Update existing public key for key rotation\n- Enable secure payload encryption for sensitive business communications\n- Configure encryption keys for compliance requirements\n\n**Key Requirements:**\n- Must be a valid RSA public key in PEM format\n- Key must meet Meta's security standards for encryption\n- Only one active public key per phone number at a time\n- Previous keys are replaced when new ones are uploaded\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Key uploads may have additional\nsecurity-related rate limiting to prevent abuse.\n",
      operationId: 'setBusinessEncryptionPublicKey',
      tags: ['Business Encryption'],
      responses: {
        '200': {
          description: 'Successfully uploaded and configured business encryption public key',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessEncryptionUploadResponseSchema),
              ),
              examples: { success: { summary: 'Successful key upload', value: { success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_key: {
                  summary: 'Invalid public key format',
                  value: {
                    error: {
                      message: 'Business public key is invalid',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Invalid Public Key',
                      error_user_msg: 'The provided public key format is invalid',
                    },
                  },
                },
                missing_parameter: {
                  summary: 'Missing required parameter',
                  value: {
                    error: {
                      message: 'Missing required parameter: business_public_key',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to modify encryption settings for this WhatsApp Business phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to modify this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number is not eligible for encryption configuration',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(WhatsAppBusinessEncryptionUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    describeRoute({
      summary: 'Get WhatsApp Business Profile',
      description:
        'Retrieve comprehensive information about a WhatsApp Business Profile, including\nbusiness details, contact information, and profile settings.\n\n\n**Use Cases:**\n- Retrieve current business profile information\n- Check business contact details and settings\n- Verify business vertical and website information\n- Get profile picture URL and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness profile information can be cached for moderate periods, but should be\nrefreshed periodically to ensure accuracy.\n',
      operationId: 'getWhatsAppBusinessProfile',
      tags: ['WhatsApp Business Profile'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Profile information',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessProfileResponseSchema)),
              examples: {
                business_profile_details: {
                  summary: 'Complete business profile information',
                  value: {
                    data: [
                      {
                        business_profile: {
                          messaging_product: 'whatsapp',
                          about: 'Welcome to our business! We provide excellent service.',
                          address: '123 Business Street, City, State 12345',
                          description:
                            'We are a leading provider of quality products and services.',
                          email: 'contact@business.com',
                          profile_picture_url: 'https://pps.whatsapp.net/v/profile_picture_url',
                          websites: [
                            'https://www.business.com',
                            'https://www.facebook.com/business',
                          ],
                          vertical: 'RESTAURANT',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Profile",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone Number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Profile not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this profile',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    describeRoute({
      summary: 'Update WhatsApp Business Profile',
      description:
        'Update WhatsApp Business Profile information including business details,\ncontact information, and profile settings.\n\n\n**Use Cases:**\n- Update business description and contact information\n- Modify business address and website information\n- Change business vertical classification\n- Update profile picture using Resumable Upload API\n- Update profile picture and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Profile Picture Updates:**\nTo update the profile picture, first use the Resumable Upload API to obtain a\nprofile_picture_handle, then include it in the request.\n',
      operationId: 'updateWhatsAppBusinessProfileInformation',
      tags: ['WhatsApp Business Profile'],
      responses: {
        '200': {
          description: 'Successfully updated WhatsApp Business Profile',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateResponseSchema),
              ),
              examples: {
                profile_update_success: {
                  summary: 'Successful profile update',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: email must be a valid email address',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to modify this WhatsApp Business Profile",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone Number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Profile not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The profile picture handle is invalid or expired',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    describeRoute({
      tags: ['Commerce Settings'],
      summary: 'Get commerce settings',
      description:
        '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
      operationId: 'getCommerceSettings',
      responses: {
        '200': {
          description: 'Example response',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', example: '*' } },
            'Alt-Svc': { schema: { type: 'string', example: 'h3=":443"; ma=86400' } },
            'Cache-Control': {
              schema: { type: 'string', example: 'private, no-cache, no-store, must-revalidate' },
            },
            Connection: { schema: { type: 'string', example: 'keep-alive' } },
            'Content-Length': { schema: { type: 'string', example: '84' } },
            Date: { schema: { type: 'string', example: 'Fri, 07 Apr 2023 20:02:54 GMT' } },
            ETag: {
              schema: { type: 'string', example: '"be665e167cf848b6b62159f1d6828c494dc47008"' },
            },
            Expires: { schema: { type: 'string', example: 'Sat, 01 Jan 2000 00:00:00 GMT' } },
            Pragma: { schema: { type: 'string', example: 'no-cache' } },
            'Strict-Transport-Security': {
              schema: { type: 'string', example: 'max-age=15552000; preload' },
            },
            Vary: { schema: { type: 'string', example: 'Origin' } },
            'X-FB-Debug': {
              schema: {
                type: 'string',
                example:
                  'N/Bc7wjn7wzoGQzxpah+q29b3kn3Cu3Q5Vexydxna3Nq00SaWCkxw7wXuyFyLggvngmTAGNe60aQ2TTFzvT2hQ==',
              },
            },
            'facebook-api-version': { schema: { type: 'string', example: 'v16.0' } },
            'x-business-use-case-usage': {
              schema: {
                type: 'string',
                example:
                  '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
              },
            },
            'x-fb-request-id': { schema: { type: 'string', example: 'ATqienUCgZnGDTAHjSt_s1u' } },
            'x-fb-rev': { schema: { type: 'string', example: '1007268877' } },
            'x-fb-rlafr': { schema: { type: 'string', example: '0' } },
            'x-fb-trace-id': { schema: { type: 'string', example: 'BZ2vk4sqqeh' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['527759822865714'] }),
                          ),
                          is_cart_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          ),
                          is_catalog_visible: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              id: '527759822865714',
                              is_cart_enabled: true,
                              is_catalog_visible: true,
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example response': {
                  value: {
                    data: [
                      { id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true },
                    ],
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    describeRoute({
      tags: ['Commerce Settings'],
      summary: 'Set or update commerce settings',
      description:
        '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
      operationId: 'setOrUpdateCommerceSettings',
      responses: {
        '200': {
          description: 'Example response',
          headers: {
            'Access-Control-Allow-Origin': { schema: { type: 'string', example: '*' } },
            'Alt-Svc': { schema: { type: 'string', example: 'h3=":443"; ma=86400' } },
            'Cache-Control': {
              schema: { type: 'string', example: 'private, no-cache, no-store, must-revalidate' },
            },
            Connection: { schema: { type: 'string', example: 'keep-alive' } },
            'Content-Length': { schema: { type: 'string', example: '16' } },
            Date: { schema: { type: 'string', example: 'Fri, 07 Apr 2023 20:01:14 GMT' } },
            Expires: { schema: { type: 'string', example: 'Sat, 01 Jan 2000 00:00:00 GMT' } },
            Pragma: { schema: { type: 'string', example: 'no-cache' } },
            'Strict-Transport-Security': {
              schema: { type: 'string', example: 'max-age=15552000; preload' },
            },
            Vary: { schema: { type: 'string', example: 'Origin' } },
            'X-FB-Debug': {
              schema: {
                type: 'string',
                example:
                  '03bVIwTYJnh6qJe3sqWWNGapvvRoU/yKE+3nC45djcuaeV41y+6Z4SgWhK/SRB+WUUBEKWInR4hxFzHnKZ1+7Q==',
              },
            },
            'cross-origin-resource-policy': { schema: { type: 'string', example: 'cross-origin' } },
            'facebook-api-version': { schema: { type: 'string', example: 'v16.0' } },
            'x-app-usage': {
              schema: {
                type: 'string',
                example: '{"call_count":0,"total_cputime":0,"total_time":0}',
              },
            },
            'x-fb-request-id': { schema: { type: 'string', example: 'AB0EvD-U5WkosUqnPBMwXhB' } },
            'x-fb-rev': { schema: { type: 'string', example: '1007268877' } },
            'x-fb-rlafr': { schema: { type: 'string', example: '0' } },
            'x-fb-trace-id': { schema: { type: 'string', example: 'A5pEgwxfemZ' } },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Example response': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_cart_enabled: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          is_catalog_visible: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    describeRoute({
      summary: 'Get Business Compliance Information',
      description:
        'Retrieve comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Retrieve business compliance information for regulatory reporting\n- Verify business entity registration status and contact details\n- Access grievance officer and customer care information\n- Support compliance audits and regulatory verification processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nCompliance information can be cached for moderate periods, but should be refreshed regularly\nto ensure accuracy for regulatory purposes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getBusinessComplianceInfo',
      tags: ['Business Compliance'],
      responses: {
        '200': {
          description: 'Successfully retrieved business compliance information',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(BusinessComplianceInfoSchema)),
                  }),
                ),
              ),
              examples: {
                complete_compliance_info: {
                  summary: 'Complete compliance information with all details',
                  value: {
                    data: [
                      {
                        whatsapp_business_account_id: '1234567890123456',
                        messaging_product: 'whatsapp',
                        entity_name: 'Lucky Shrub Private Limited',
                        entity_type: 'Partnership',
                        entity_type_custom: null,
                        is_registered: true,
                        grievance_officer_details: {
                          name: 'Chandravati P.',
                          email: 'chandravati@luckyshrub.com',
                          mobile_number: '+913854559033',
                          landline_number: '+913857614343',
                        },
                        customer_care_details: {
                          email: 'support@luckyshrub.com',
                          mobile_number: '+913854559033',
                          landline_number: '+913857614343',
                        },
                      },
                    ],
                  },
                },
                minimal_compliance_info: {
                  summary: 'Minimal compliance information for unregistered business',
                  value: {
                    data: [
                      {
                        whatsapp_business_account_id: '2345678901234567',
                        messaging_product: 'whatsapp',
                        entity_name: null,
                        entity_type: null,
                        entity_type_custom: null,
                        is_registered: false,
                        grievance_officer_details: null,
                        customer_care_details: null,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this phone number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    describeRoute({
      summary: 'Update Business Compliance Information',
      description:
        'Create or update comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Set business compliance information for regulatory reporting\n- Update business entity registration status and details\n- Configure grievance officer and customer care contact information\n- Ensure compliance data accuracy for regulatory purposes\n- Support compliance setup for new business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation Rules:**\n- `entity_name` is required and must be between 2 and 128 characters\n- `entity_type` is required and must be a valid entity type enum value\n- `entity_type_custom` is mandatory when `entity_type` is "Other"\n- `entity_type_custom` cannot be used with non-"Other" entity types\n- `is_registered` can only be used with "Other" or "Partnership" entity types\n- `grievance_officer_details` is required with complete contact information\n- `customer_care_details` is required with contact information\n- Phone numbers must be valid international format with country code\n- Email addresses must be valid format and under 128 characters\n',
      operationId: 'updateBusinessComplianceInfo',
      tags: ['Business Compliance'],
      responses: {
        '200': {
          description: 'Successfully updated business compliance information',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.Boolean.annotate({
                      description:
                        'Indicates whether the compliance information was successfully updated',
                      jsonSchemaExamples: [true],
                    }),
                  }),
                ),
              ),
              examples: {
                successful_update: {
                  summary: 'Successful compliance information update',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or validation errors',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_entity_type: {
                  summary: 'Invalid entity type parameter',
                  value: {
                    error: {
                      message: 'Invalid parameter: entity_type must be a valid enum value',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_entity_type_custom: {
                  summary: 'Missing entity_type_custom for OTHER entity type',
                  value: {
                    error: {
                      message: 'Entity_type_custom is mandatory for OTHER entity type',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_is_registered_usage: {
                  summary: 'Invalid is_registered usage',
                  value: {
                    error: {
                      message:
                        'is_registered required only when entity_type is set to Other or Partnership',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                validation_failure: {
                  summary: 'Validation failure',
                  value: {
                    error: {
                      message: 'Entity type custom can only be used with OTHER entity type',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                phone_number_validation: {
                  summary: 'Phone number validation error',
                  value: {
                    error: {
                      message: 'Invalid phone number format. Must include country code',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BusinessComplianceInfoUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    describeRoute({
      summary: 'Create Group Invite Link',
      description: 'Create a new group invite link',
      operationId: 'createGroupInviteLink',
      responses: {
        '200': {
          description: 'Group invite link created successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    invite_link: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Group invite link',
                        jsonSchemaExamples: ['https://chat.whatsapp.com/LINK_ID'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ messaging_product: Schema.Literal('whatsapp') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    describeRoute({
      summary: 'Delete Group Invite Link',
      description: 'Delete an existing group invite link',
      operationId: 'deleteGroupInviteLink',
      responses: {
        '200': {
          description: 'Group invite link deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    success: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ messaging_product: Schema.Literal('whatsapp') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    describeRoute({
      summary: 'Get Join Requests',
      description: 'Get a list of open join requests for a group',
      operationId: 'getJoinRequests',
      responses: {
        '200': {
          description: 'List of join requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          join_request_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Join request ID',
                              jsonSchemaExamples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
                            }),
                          ),
                          wa_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'WhatsApp user ID',
                              jsonSchemaExamples: ['16505551234'],
                            }),
                          ),
                          creation_timestamp: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Unix timestamp indicating when the join request was created',
                              jsonSchemaExamples: [1755548877],
                            }),
                          ),
                        }),
                      ),
                    ),
                    paging: Schema.optionalKey(PagingInfoSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    describeRoute({
      summary: 'Approve Join Requests',
      description: 'Approve one or more join requests',
      operationId: 'approveJoinRequests',
      responses: {
        '200': {
          description: 'Join requests approval response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    approved_join_requests: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'ID of approved join request' }),
                      ),
                    ),
                    failed_join_requests: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          join_request_id: Schema.optionalKey(Schema.String),
                          errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
                        }),
                      ),
                    ),
                    errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({
              description: 'Join request ID',
              jsonSchemaExamples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
            }),
          ).annotate({ description: 'Array of join request IDs to approve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    describeRoute({
      summary: 'Reject Join Requests',
      description: 'Reject one or more join requests',
      operationId: 'rejectJoinRequests',
      responses: {
        '200': {
          description: 'Join requests rejection response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    rejected_join_requests: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'ID of rejected join request' }),
                      ),
                    ),
                    failed_join_requests: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          join_request_id: Schema.optionalKey(Schema.String),
                          errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
                        }),
                      ),
                    ),
                    errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({ description: 'Join request ID' }),
          ).annotate({ description: 'Array of join request IDs to reject' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    describeRoute({
      summary: 'Add Group Participants',
      description: 'Add participants to group',
      operationId: 'addGroupParticipants',
      responses: { '200': { description: 'Participants addition request processed' } },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    describeRoute({
      summary: 'Remove Group Participants',
      description: 'Remove participants from group',
      operationId: 'removeGroupParticipants',
      responses: { '200': { description: 'Participants removal request processed' } },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    describeRoute({
      summary: 'Get Group Info',
      description: 'Retrieve metadata about a single group',
      operationId: 'getGroupInfo',
      responses: {
        '200': {
          description: 'Group information',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupInfoSchema)) },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    describeRoute({
      summary: 'Update Group Settings',
      description: 'Update the subject, description, and photo of a group',
      operationId: 'updateGroupSettings',
      responses: { '200': { description: 'Group settings updated successfully' } },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The new subject for the group',
              jsonSchemaExamples: ['Watch Enthusiasts'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'The new description for the group',
              jsonSchemaExamples: [
                'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
              ],
            }),
          ),
          profile_picture_file: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to an image file for group profile picture',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(Schema.Literal('whatsapp')),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    describeRoute({
      summary: 'Delete Group',
      description: 'Delete the group and remove all participants, including the business',
      operationId: 'deleteGroup',
      responses: {
        '200': {
          description: 'Group deletion successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    describeRoute({
      tags: ['Media'],
      summary: 'Retrieve Media URL',
      description:
        'To retrieve your media’s URL, make a **GET** call to **`/{{Media-ID}}`**. Use the returned URL to download the media file. Note that clicking this URL (i.e. performing a generic GET) will not return the media; you must include an access token. For more information, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).\n\nYou can also use the optional query **`?phone_number_id`** for **`Retrieve Media URL`** and **`Delete Media`**. This parameter checks to make sure the media belongs to the phone number before retrieval or deletion.\n\n#### Response\n\nA successful response includes an object with a media URL. The URL is only valid for 5 minutes. To use this URL, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).',
      operationId: 'retrieveMediaUrl',
      responses: {
        '200': {
          description: 'Retrieve Media URL',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    file_size: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['303833'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2621233374848975'] }),
                    ),
                    messaging_product: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
                    ),
                    mime_type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['image/jpeg'] }),
                    ),
                    sha256: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['<HASH>'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['<URL>'] }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Retrieve Media URL': {
                  value: {
                    file_size: '303833',
                    id: '2621233374848975',
                    messaging_product: 'whatsapp',
                    mime_type: 'image/jpeg',
                    sha256: '<HASH>',
                    url: '<URL>',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    describeRoute({
      tags: ['Media'],
      summary: 'Delete Media',
      description:
        'To delete media, make a **DELETE** call to the ID of the media you want to delete.\n\n## Prerequisites\n- [User Access Token](https://developers.facebook.com/docs/facebook-login/access-tokens#usertokens) with **`whatsapp_business_messaging`** permission\n- Media object ID from either uploading media endpoint or media message Webhooks',
      operationId: 'deleteMedia',
      responses: {
        '200': {
          description: 'Delete Media',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Delete Media': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    describeRoute({
      tags: ['Media'],
      summary: 'Download Media',
      description:
        'Download media files using URLs obtained from media retrieval endpoints.\nRequires User Access Token with whatsapp_business_messaging permission.\nMedia URLs expire after 5 minutes and must be re-retrieved if expired.\nReturns binary content with appropriate MIME type headers.\n',
      operationId: 'downloadMedia',
      responses: {
        '200': {
          description: 'Download Media',
          content: { 'text/plain': { examples: { 'Download Media': { value: '' } } } },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-URL': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    describeRoute({
      summary: 'Get WhatsApp Message History Events',
      description:
        'Retrieve paginated message delivery status events for a specific message history entry,\nincluding delivery status occurrences, timestamps, and application information.\n\n\n**Use Cases:**\n- Track detailed message delivery status events and transitions\n- Monitor delivery status occurrence timestamps\n- Retrieve application information for delivery events\n- Debug message delivery issues and status changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history events can be cached for short periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
      operationId: 'getMessageHistoryEvents',
      tags: ['Message History Events'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp message history events',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageHistoryEventsResponseSchema)),
              examples: {
                message_history_events: {
                  summary: 'Message history events with delivery status occurrences',
                  value: {
                    data: [
                      {
                        cursor: 'MTAxNTExOTQ1MjAwNzI5NDE=',
                        node: {
                          id: '2345678901234567',
                          delivery_status: 'SENT',
                          occurrence_timestamp: 1640995200,
                          status_timestamp: 1640995205,
                          application: {
                            id: '9876543210987654',
                            name: 'WhatsApp Business API Client',
                          },
                        },
                      },
                      {
                        cursor: 'MTAxNTExOTQ1MjAwNzI5NDI=',
                        node: {
                          id: '3456789012345678',
                          delivery_status: 'DELIVERED',
                          occurrence_timestamp: 1640995260,
                          status_timestamp: 1640995265,
                          application: {
                            id: '9876543210987654',
                            name: 'WhatsApp Business API Client',
                          },
                        },
                      },
                      {
                        cursor: 'MTAxNTExOTQ1MjAwNzI5NDM=',
                        node: {
                          id: '4567890123456789',
                          delivery_status: 'READ',
                          occurrence_timestamp: 1640995320,
                          status_timestamp: 1640995325,
                          application: {
                            id: '9876543210987654',
                            name: 'WhatsApp Business API Client',
                          },
                        },
                      },
                    ],
                    paging: {
                      cursors: {
                        after: 'MTAxNTExOTQ1MjAwNzI5NDM=',
                        before: 'MTAxNTExOTQ1MjAwNzI5NDE=',
                      },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDM',
                    },
                  },
                },
                filtered_by_status: {
                  summary: 'Message history events filtered by delivery status',
                  value: {
                    data: [
                      {
                        cursor: 'MTAxNTExOTQ1MjAwNzI5NDI=',
                        node: {
                          id: '3456789012345678',
                          delivery_status: 'DELIVERED',
                          occurrence_timestamp: 1640995260,
                          status_timestamp: 1640995265,
                          application: {
                            id: '9876543210987654',
                            name: 'WhatsApp Business API Client',
                          },
                        },
                      },
                    ],
                    paging: {
                      cursors: {
                        after: 'MTAxNTExOTQ1MjAwNzI5NDI=',
                        before: 'MTAxNTExOTQ1MjAwNzI5NDI=',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: status_filter must be a valid delivery status',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access message history events for this resource",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Message History ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Message History not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this message history',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Message-History-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_filter: Schema.optionalKey(WhatsAppMessageDeliveryStatusSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    describeRoute({
      summary: 'Get Migration Intent Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Account migration intent,\nincluding its current status and migration information.\n\n\n**Use Cases:**\n- Monitor migration intent lifecycle and status changes\n- Verify migration intent configuration and current state\n- Check migration progress and completion status\n- Retrieve migration intent details for business workflows\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMigration intent details can be cached for short periods, but status information may change\nfrequently during migration processes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getMigrationIntentDetails',
      tags: ['Migration Intent'],
      responses: {
        '200': {
          description: 'Successfully retrieved migration intent details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessAccountMigrationIntentSchema),
              ),
              examples: {
                initiated_migration: {
                  summary: 'Initiated migration intent',
                  value: { id: '1234567890123456', status: 'INITIATED' },
                },
                accepted_migration: {
                  summary: 'Accepted migration intent',
                  value: { id: '2345678901234567', status: 'ACCEPTED' },
                },
                completed_migration: {
                  summary: 'Completed migration intent',
                  value: { id: '3456789012345678', status: 'COMPLETED' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: Migration-Intent-ID must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this migration intent",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Migration Intent ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Migration Intent not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this migration intent',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Migration-Intent-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    describeRoute({
      summary: 'Get Pre-Verified Phone Number Details',
      description:
        'Retrieve details about a specific pre-verified phone number, including validation\nstatus, formatting information, and any associated error messages.\n\n\n**Use Cases:**\n- Check validation status of a pre-verified phone number\n- Retrieve formatted display version of the phone number\n- Get country code and formatting information\n- Troubleshoot validation errors\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPhone number details can be cached for moderate periods, but validation status may\nchange. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumberDetails',
      tags: ['Pre-Verified Phone Numbers'],
      responses: {
        '200': {
          description: 'Successfully retrieved pre-verified phone number details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PreVerifiedPhoneNumberValidationSchema)),
              examples: {
                valid_phone_number: {
                  summary: 'Valid pre-verified phone number',
                  value: {
                    id: '1234567890123456',
                    country_prefix: 1,
                    display_phone_number: '+1 (555) 123-4567',
                    is_input_id_valid: true,
                  },
                },
                invalid_phone_number: {
                  summary: 'Invalid pre-verified phone number',
                  value: {
                    id: '2345678901234567',
                    error_msg: 'Phone number format is invalid',
                    is_input_id_valid: false,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this pre-verified phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Pre-verified phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Pre-verified phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this phone number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    describeRoute({
      summary: 'Delete Pre-Verified Phone Number',
      description:
        'Delete a pre-verified phone number from the system. This operation removes the\nphone number from your pre-verified list and cannot be undone.\n\n\n**Use Cases:**\n- Remove phone numbers that are no longer needed\n- Clean up invalid or incorrect pre-verified phone numbers\n- Manage phone number lifecycle and cleanup\n\n\n**Important Notes:**\n- This operation is irreversible\n- Deleted phone numbers cannot be recovered\n- Ensure the phone number is not in active use before deletion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'deletePreVerifiedPhoneNumber',
      tags: ['Pre-Verified Phone Numbers'],
      responses: {
        '200': {
          description: 'Successfully deleted pre-verified phone number',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether the deletion was successful',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to delete this pre-verified phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Pre-verified phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Pre-verified phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Phone number cannot be deleted due to current state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Cannot delete phone number that is currently in use',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    describeRoute({
      summary: 'Get Pre-Verified Phone Number Partners',
      description:
        'Retrieve the list of partner businesses that have been granted access to a specific\nWhatsApp Business Pre-Verified Phone Number.\n\n\n**Use Cases:**\n- Monitor partner business relationships and access permissions\n- Verify which businesses have access to shared pre-verified phone numbers\n- Retrieve partner business information for operational purposes\n- Validate partnership configurations before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPartner information can be cached for moderate periods, but partnership relationships\nmay change. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getPreVerifiedPhoneNumberPartners',
      tags: ['Pre-Verified Phone Number Partners'],
      responses: {
        '200': {
          description:
            'Successfully retrieved partner businesses for the pre-verified phone number',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
                ),
              ),
              examples: {
                multiple_partners: {
                  summary: 'Multiple partner businesses with full details',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Partner Business Solutions Inc',
                        verification_status: 'verified',
                        created_time: '2023-01-15T10:30:00Z',
                        updated_time: '2023-06-20T14:45:30Z',
                        primary_page: '9876543210987654',
                        timezone_id: 1,
                        two_factor_type: 'admin_required',
                      },
                      {
                        id: '2345678901234567',
                        name: 'Global Commerce Partners LLC',
                        verification_status: 'verified',
                        created_time: '2023-03-10T08:15:00Z',
                        updated_time: '2023-07-05T16:20:45Z',
                        primary_page: '8765432109876543',
                        timezone_id: 1,
                        two_factor_type: 'admin_required',
                      },
                    ],
                    paging: {
                      cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE=', before: 'MAZDZD' },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
                    },
                  },
                },
                single_partner: {
                  summary: 'Single partner business with minimal details',
                  value: {
                    data: [{ id: '1234567890123456', name: 'Partner Business Solutions Inc' }],
                    paging: { cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE=', before: 'MAZDZD' } },
                  },
                },
                empty_partners: {
                  summary: 'No partner businesses found',
                  value: { data: [], paging: { cursors: {} } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Invalid parameter: pre_verified_phone_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this Pre-Verified Phone Number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Pre-Verified Phone Number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Pre-Verified Phone Number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'The requested fields are not available for this pre-verified phone number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    describeRoute({
      summary: 'Request Verification Code for Pre-Verified Phone Number',
      description:
        'Request a verification code for a pre-verified phone number via SMS or voice call.\nThis is part of the WhatsApp Business Account onboarding process where pre-approved\nphone numbers must be verified before they can be used for messaging.\n\n\n**Process Flow:**\n1. Call this endpoint to request a verification code\n2. User receives code via SMS or voice call\n3. Use the verify_code endpoint to complete verification\n4. Phone number becomes active for messaging\n\n\n**Rate Limiting:**\n- Limited number of code requests per phone number per time period\n- Exponential backoff recommended for retry attempts\n- Voice calls may have additional restrictions\n\n\n**Language Support:**\nVerification messages are sent in the specified language when available.\nFalls back to English (en_US) if the requested language is not supported.\n\n\n**Security Considerations:**\n- Codes expire after a short time period\n- Limited number of verification attempts allowed\n- Phone number must be pre-verified and owned by requesting business\n',
      operationId: 'requestPreVerifiedPhoneNumberCode',
      tags: ['Pre-Verified Phone Numbers'],
      responses: {
        '200': {
          description: 'Successfully requested verification code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestCodeResponseSchema)),
              examples: {
                success_response: { summary: 'Successful code request', value: { success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_method: {
                  summary: 'Invalid verification method',
                  value: {
                    error: {
                      message: 'Invalid parameter: code_method must be SMS or VOICE',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_language: {
                  summary: 'Invalid language code',
                  value: {
                    error: {
                      message: 'Invalid parameter: language must be a valid locale identifier',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                permission_denied: {
                  summary: 'Missing whatsapp_business_management permission',
                  value: {
                    error: {
                      message:
                        "Your app doesn't have permission to access this pre-verified phone number",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
                business_access_denied: {
                  summary: 'No access to business',
                  value: {
                    error: {
                      message:
                        'App does not have access to the business that owns this phone number',
                      type: 'OAuthException',
                      code: 200,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Pre-verified phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Pre-verified phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                already_verified: {
                  summary: 'Phone number already verified',
                  value: {
                    error: {
                      message: 'This phone number has already been verified',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                rate_limited: {
                  summary: 'Too many verification attempts',
                  value: {
                    error: {
                      message:
                        'Too many verification code requests. Please wait before requesting another code',
                      type: 'GraphMethodException',
                      code: 613,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RequestCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    describeRoute({
      summary: 'Verify OTP Code for Pre-Verified Phone Number',
      description:
        'Verify the OTP code received for a pre-verified phone number to complete the\nverification process. This endpoint validates the code and updates the verification\nstatus of the phone number.\n\n\n**Use Cases:**\n- Complete phone number verification during WhatsApp Business onboarding\n- Verify ownership of phone numbers for business messaging\n- Enable phone numbers for WhatsApp Business API usage\n\n\n**Rate Limiting:**\nThis endpoint has specific rate limits to prevent abuse:\n- 125 requests per hour for business use cases\n- Standard Graph API rate limits also apply\n\n\n**Code Validation:**\n- Codes are time-sensitive and expire after a set period\n- Each code can only be used once\n- Invalid or expired codes will result in verification failure\n\n\n**Error Handling:**\n- Invalid codes return 400 Bad Request\n- Expired codes return 422 Unprocessable Entity\n- Rate limit exceeded returns 429 Too Many Requests\n',
      operationId: 'verifyPreVerifiedPhoneNumberCode',
      tags: ['Pre-Verified Phone Numbers'],
      responses: {
        '200': {
          description: 'Successfully verified the OTP code',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyCodeResponseSchema)),
              examples: {
                successful_verification: {
                  summary: 'Code verification successful',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_code_format: {
                  summary: 'Invalid code format',
                  value: {
                    error: {
                      message: 'Invalid parameter: code must be a numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_code: {
                  summary: 'Missing required code parameter',
                  value: {
                    error: {
                      message: 'Missing required parameter: code',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this Pre-Verified Phone Number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Pre-Verified Phone Number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Pre-Verified Phone Number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Code is invalid, expired, or already used',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_code: {
                  summary: 'Invalid verification code',
                  value: {
                    error: {
                      message: 'The verification code is invalid',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Invalid Code',
                      error_user_msg: 'The verification code you entered is incorrect',
                    },
                  },
                },
                expired_code: {
                  summary: 'Expired verification code',
                  value: {
                    error: {
                      message: 'The verification code has expired',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Code Expired',
                      error_user_msg:
                        'The verification code has expired. Please request a new code',
                    },
                  },
                },
                already_verified: {
                  summary: 'Phone number already verified',
                  value: {
                    error: {
                      message: 'This phone number is already verified',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    describeRoute({
      summary: 'Get Multi-Partner Solution Access Token',
      description:
        'Retrieve a granular BISU access token for accessing customer business resources through the Multi-Partner Solution. The token provides secure, scoped access to WhatsApp Business Accounts that have been shared with the solution.\n\n\n**Use Cases:**\n- Obtain secure access tokens for partner applications to access customer business resources\n- Enable multi-tenant partner architectures with dedicated tokens per customer business\n- Support secure API operations on shared WhatsApp Business Accounts\n- Implement proper security boundaries between different customer businesses\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Token Management:**\nAccess tokens are time-limited and should be refreshed before expiration. Store tokens securely and implement proper token rotation strategies.\n',
      operationId: 'getSolutionAccessToken',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully retrieved granular BISU access token',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAccessTokenSchema),
              ),
              examples: {
                active_token: {
                  summary: 'Active granular BISU access token',
                  value: {
                    access_token: 'YOUR_GRANULAR_BISU_ACCESS_TOKEN',
                    expires_at: 1735689600,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: business_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this Multi-Partner Solution or the specified business",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution ID or business ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Multi-Partner Solution or specified business not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'The specified business has not shared a WABA with this Multi-Partner Solution',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    describeRoute({
      summary: 'Accept WhatsApp Business Solution Deactivation Request',
      description:
        'Accepts a pending deactivation request for a WhatsApp Business Multi-Partner Solution.\n\n\nThis endpoint completes the partner approval workflow by accepting a deactivation request\nthat was previously initiated by another solution partner. Upon successful acceptance,\nthe solution status transitions from ACTIVE to DEACTIVATED, and the pending request\nstatus changes from PENDING_DEACTIVATION to NONE.\n\n\n**Important Business Logic:**\n\n- Solution must be in ACTIVE status with PENDING_DEACTIVATION pending status\n\n- All outstanding payments and invoices must be settled before acceptance\n\n- Active marketing campaigns must be concluded or transferred\n\n- Webhook notifications will be sent to all solution partners upon completion\n\n- Solution resources and permissions will be cleaned up according to policy\n',
      operationId: 'acceptWhatsAppBusinessSolutionDeactivationRequest',
      tags: ['WhatsApp Business Solution Management'],
      responses: {
        '200': {
          description:
            'Deactivation request accepted successfully. Solution status updated to DEACTIVATED.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema)),
              example: {
                id: '12345678901234567',
                name: 'Sample Business Solution Partnership',
                status: 'DEACTIVATED',
                status_for_pending_request: 'NONE',
                owner_permissions: ['MANAGE', 'DEVELOP'],
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid request parameters or malformed solution ID format.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid solution ID format provided',
                  type: 'GraphAPIException',
                  code: 100,
                  error_subcode: 33,
                  fbtrace_id: 'FAKE_TRACE_ID_12345',
                  is_transient: false,
                  error_user_title: 'Invalid Request',
                  error_user_msg:
                    'The solution ID format is not valid. Please check your request parameters.',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid, missing, or expired access token.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'FAKE_TRACE_ID_67890',
                  is_transient: false,
                  error_user_title: 'Authentication Required',
                  error_user_msg: 'Please provide a valid access token to access this resource.',
                },
              },
            },
          },
        },
        '403': {
          description:
            'Forbidden - Insufficient permissions or app not authorized for this solution.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'App does not have permission to access this solution',
                  type: 'GraphMethodException',
                  code: 10,
                  error_subcode: 2018218,
                  fbtrace_id: 'FAKE_TRACE_ID_11111',
                  is_transient: false,
                  error_user_title: 'Permission Denied',
                  error_user_msg:
                    'Your app does not have the required permissions to perform this action on the solution.',
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - Solution ID does not exist or is not accessible to the requesting app.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Solution not found or not accessible',
                  type: 'GraphMethodException',
                  code: 803,
                  error_subcode: 1675030,
                  fbtrace_id: 'FAKE_TRACE_ID_22222',
                  is_transient: false,
                  error_user_title: 'Resource Not Found',
                  error_user_msg:
                    'The requested solution could not be found or you do not have access to it.',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Valid parameters but business logic prevents processing (e.g., wrong solution state, outstanding payments).\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Solution is not in a valid state to accept deactivation requests',
                  type: 'GraphMethodException',
                  code: 100,
                  error_subcode: 2207013,
                  fbtrace_id: 'FAKE_TRACE_ID_33333',
                  is_transient: false,
                  error_user_title: 'Request Cannot Be Processed',
                  error_user_msg:
                    'The solution must be in ACTIVE status with a pending deactivation request to accept deactivation.',
                },
              },
            },
          },
        },
        '429': {
          description:
            'Too Many Requests - Rate limit exceeded. Use exponential backoff for retries.\n',
          headers: {
            'Retry-After': {
              description: 'Number of seconds to wait before retrying',
              schema: { type: 'integer', example: 60 },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'FAKE_TRACE_ID_44444',
                  is_transient: true,
                  error_user_title: 'Rate Limit Exceeded',
                  error_user_msg:
                    'Too many requests have been made. Please wait and try again later.',
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Server Error - Unexpected server error. Retry with exponential backoff if is_transient is true.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred while processing your request',
                  type: 'GraphAPIException',
                  code: 2,
                  error_subcode: 1349174,
                  fbtrace_id: 'FAKE_TRACE_ID_55555',
                  is_transient: true,
                  error_user_title: 'Service Temporarily Unavailable',
                  error_user_msg:
                    "We're experiencing technical difficulties. Please try again in a few moments.",
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)).annotate({
            jsonSchemaExamples: ['v23.0'],
          }),
          'Solution-ID': Schema.String.annotate({ jsonSchemaExamples: ['12345678901234567'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['id,name,status,status_for_pending_request'],
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    describeRoute({
      summary: 'Accept Multi-Partner Solution Invitation',
      description:
        "Accept an invitation to participate in a Multi-Partner Solution as a partner application.\nThis endpoint transitions the partner's status from NOTIFICATION_SENT to ACCEPTED,\nenabling the solution to progress toward ACTIVE status once all required partners accept.\n\n\n**Use Cases:**\n- Accept partnership invitations for Multi-Partner Solutions\n- Activate partner participation in existing solutions\n- Confirm partner app's commitment to solution terms and conditions\n- Enable solution workflow progression from INITIATED to ACTIVE status\n\n\n**Business Logic:**\n- Only invited partner apps can accept solution invitations\n- Solution must be in INITIATED status to accept partnerships\n- Partner status transitions from NOTIFICATION_SENT to ACCEPTED\n- Solution may become ACTIVE once all required partners accept\n- Acceptance creates formal partnership agreement between apps\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Partner app must have received a valid solution invitation\n- Solution must exist and be accessible to the partner app\n- Partner app must have proper permissions and capabilities\n- Acceptance request must include valid partner app identification\n",
      operationId: 'acceptWhatsAppBusinessSolution',
      tags: ['Multi-Partner Solutions', 'WhatsApp Business API'],
      responses: {
        '200': {
          description:
            "Multi-Partner Solution invitation accepted successfully. The partner's status has been\nupdated to ACCEPTED and the solution may progress toward ACTIVE status.\n",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAcceptResponseSchema),
              ),
              examples: {
                successful_acceptance: {
                  summary: 'Successful solution acceptance',
                  value: {
                    solution_id: '1234567890123456',
                    partner_status: 'ACCEPTED',
                    success: true,
                    message: 'Solution partnership accepted successfully',
                    update_time: '2024-01-15T10:30:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: partner_app_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or not invited to solution',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Your app is not invited to participate in this Multi-Partner Solution',
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349175,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg:
                    "Your app doesn't have permission to accept this solution invitation",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Multi-Partner Solution not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Solution cannot be accepted in current state',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Solution cannot be accepted: solution is not in INITIATED status',
                  type: 'GraphMethodException',
                  code: 100,
                  error_subcode: 2207051,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAcceptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    describeRoute({
      summary: 'Get Multi-Partner Solution Details',
      description:
        'Retrieve comprehensive details about a Multi-Partner Solution, including its current status,\npending status transitions, ownership information, and granted permissions.\n\n\n**Use Cases:**\n- Monitor solution lifecycle and status changes\n- Verify solution configuration before business onboarding\n- Check pending approval requests and status transitions\n- Retrieve solution ownership and permission details\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getSolutionDetails',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully retrieved Multi-Partner Solution details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema)),
              examples: {
                active_solution: {
                  summary: 'Active solution with full details',
                  value: {
                    id: '1234567890123456',
                    name: 'E-commerce Integration Solution',
                    status: 'ACTIVE',
                    status_for_pending_request: 'NONE',
                    owner_app: { id: '9876543210987654', name: 'Solution Partner App' },
                    owner_permissions: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES', 'VIEW_INSIGHTS'],
                  },
                },
                draft_solution: {
                  summary: 'Draft solution with minimal details',
                  value: {
                    id: '2345678901234567',
                    name: 'Customer Support Solution',
                    status: 'DRAFT',
                    status_for_pending_request: 'NONE',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: solution_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this Multi-Partner Solution",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Multi-Partner Solution not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this solution',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    describeRoute({
      summary: 'Reject Multi-Partner Solution Deactivation Request',
      description:
        'Reject a pending deactivation request for a Multi-Partner Solution. This endpoint allows\nsolution partners to decline deactivation requests from solution owners, maintaining the\nsolution in its current active operational state.\n\n\n**Use Cases:**\n- Reject deactivation requests from solution owners\n- Maintain active solution partnerships when deactivation is not appropriate\n- Respond programmatically to deactivation requests through API integration\n- Keep solutions operational when business requirements or partnerships change\n\n\n**Business Logic:**\n- Solution status remains ACTIVE after successful rejection\n- StatusForPendingRequest transitions from PENDING_DEACTIVATION to NONE\n- All existing solution configurations and permissions are preserved\n- Solution partners receive notifications about the rejection decision\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Permissions:**\nRequires whatsapp_business_management permission and valid solution partnership relationship.\n',
      operationId: 'rejectSolutionDeactivationRequest',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully rejected the deactivation request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema)),
              examples: {
                successful_rejection: {
                  summary: 'Deactivation request successfully rejected',
                  value: {
                    id: '1234567890123456',
                    name: 'E-commerce Integration Solution',
                    status: 'ACTIVE',
                    status_for_pending_request: 'NONE',
                    owner_app: { id: '9876543210987654', name: 'Solution Partner App' },
                    owner_permissions: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES', 'VIEW_INSIGHTS'],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_parameter: {
                  summary: 'Invalid parameter provided',
                  value: {
                    error: {
                      message: 'Invalid parameter: solution_id must be a valid numeric string',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                no_pending_request: {
                  summary: 'No pending deactivation request',
                  value: {
                    error: {
                      message: 'No pending deactivation request found for this solution',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                insufficient_permissions: {
                  summary: 'Missing required permissions',
                  value: {
                    error: {
                      message:
                        'Insufficient permissions to reject deactivation request for this solution',
                      type: 'OAuthException',
                      code: 10,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
                unauthorized_partner: {
                  summary: 'Not authorized solution partner',
                  value: {
                    error: {
                      message: 'You are not authorized to manage this Multi-Partner Solution',
                      type: 'GraphMethodException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution not found or not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Multi-Partner Solution not found or not accessible',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Invalid solution state or business logic violation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_status: {
                  summary: 'Solution not in valid state for rejection',
                  value: {
                    error: {
                      message: 'Solution must have pending deactivation request to reject',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                already_processed: {
                  summary: 'Request already processed',
                  value: {
                    error: {
                      message: 'Deactivation request has already been processed',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reject_deactivation_request: Schema.Boolean.annotate({
            description: 'Set to true to reject the pending deactivation request',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    describeRoute({
      summary: 'Reject Multi-Partner Solution Request',
      description:
        'Reject a pending partnership request or deactivation request for a Multi-Partner Solution.\nThis endpoint allows solution owners to decline incoming requests and maintain control\nover their solution partnerships and lifecycle.\n\n\n**Use Cases:**\n- Reject partnership requests from unauthorized or incompatible applications\n- Decline deactivation requests to keep solutions active\n- Maintain solution security and partnership quality\n- Control solution access and collaboration boundaries\n\n\n**Request Types:**\n- `PARTNERSHIP_REQUEST`: Reject an incoming partnership request from another app\n- `DEACTIVATION_REQUEST`: Reject a request to deactivate the solution\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Business Logic:**\n- Only solution owners can reject requests for their solutions\n- Partnership rejections require the partner_app_id parameter\n- Rejection actions are permanent and cannot be undone through this API\n- Rejected requests may need to be resubmitted through proper channels\n',
      operationId: 'rejectSolutionRequest',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully rejected the Multi-Partner Solution request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolutionRejectResponseSchema)),
              examples: {
                partnership_rejected: {
                  summary: 'Partnership request rejected',
                  value: {
                    success: true,
                    solution_id: '1234567890123456',
                    rejected_request_type: 'PARTNERSHIP_REQUEST',
                    rejection_timestamp: '2024-01-15T10:30:00Z',
                    partner_app_id: '9876543210987654',
                  },
                },
                deactivation_rejected: {
                  summary: 'Deactivation request rejected',
                  value: {
                    success: true,
                    solution_id: '1234567890123456',
                    rejected_request_type: 'DEACTIVATION_REQUEST',
                    rejection_timestamp: '2024-01-15T10:30:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_request_type: {
                  summary: 'Invalid request type',
                  value: {
                    error: {
                      message:
                        'Invalid request_type. Must be PARTNERSHIP_REQUEST or DEACTIVATION_REQUEST',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                missing_partner_app_id: {
                  summary: 'Missing partner app ID for partnership rejection',
                  value: {
                    error: {
                      message: 'partner_app_id is required when rejecting PARTNERSHIP_REQUEST',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or not solution owner',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                not_solution_owner: {
                  summary: 'App is not the solution owner',
                  value: {
                    error: {
                      message: 'Only solution owners can reject requests for their solutions',
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg:
                        "Your app doesn't have permission to reject requests for this solution",
                    },
                  },
                },
                insufficient_permissions: {
                  summary: 'App lacks required permissions',
                  value: {
                    error: {
                      message:
                        "Your app doesn't have permission to access this Multi-Partner Solution",
                      type: 'OAuthException',
                      code: 200,
                      error_subcode: 1349174,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                      error_user_title: 'Permission Denied',
                      error_user_msg: "Your app doesn't have permission to access this resource",
                    },
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution ID does not exist or request not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                solution_not_found: {
                  summary: 'Solution ID does not exist',
                  value: {
                    error: {
                      message: 'Multi-Partner Solution not found',
                      type: 'GraphMethodException',
                      code: 803,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                no_pending_request: {
                  summary: 'No pending request to reject',
                  value: {
                    error: {
                      message: 'No pending request of the specified type found for this solution',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request cannot be processed due to business logic constraints',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                already_processed: {
                  summary: 'Request already processed',
                  value: {
                    error: {
                      message:
                        'The specified request has already been processed and cannot be rejected',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                invalid_solution_state: {
                  summary: 'Solution in invalid state for rejection',
                  value: {
                    error: {
                      message: 'Solution is not in a valid state to reject this type of request',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SolutionRejectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    describeRoute({
      summary: 'Send Multi-Partner Solution Deactivation Request',
      description:
        'Submit a deactivation request for a Multi-Partner Solution. This initiates\na workflow to transition the solution from its current state to deactivated,\nfollowing proper business validation and approval processes.\n\n\n**Use Cases:**\n- Request deactivation of an active Multi-Partner Solution\n- Initiate solution lifecycle transition management\n- Trigger business workflow for solution deactivation approval\n- Programmatically manage solution lifecycle states\n\n\n**Business Logic:**\n- Solution must be in ACTIVE or INITIATED state to be eligible for deactivation\n- Deactivation requests are processed asynchronously\n- Solution status will transition to PENDING_DEACTIVATION during processing\n- Final deactivation requires business approval workflow completion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Workflow:**\n1. Validate solution ownership and permissions\n2. Check solution eligibility for deactivation\n3. Submit deactivation request to business workflow\n4. Return confirmation with tracking identifier\n',
      operationId: 'sendSolutionDeactivationRequest',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully submitted deactivation request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessSolutionDeactivationResponseSchema),
              ),
              examples: {
                successful_request: {
                  summary: 'Successful deactivation request submission',
                  value: {
                    success: true,
                    message: 'Deactivation request submitted successfully',
                    request_id: 'deactivation_req_1234567890',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: solution_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to request deactivation for this Multi-Partner Solution",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Solution ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Multi-Partner Solution not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - Solution is not eligible for deactivation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Solution is not in a state that allows deactivation. Current status: DEACTIVATED',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WhatsAppBusinessSolutionDeactivationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    describeRoute({
      summary: 'Get Assigned WhatsApp Business Accounts',
      description:
        'Retrieve WhatsApp Business Accounts that have been assigned to a specific user.\nThis endpoint provides information about account assignments, permissions, and\ncurrent status corresponding to the GraphAssignedWhatsAppBusinessAccountsEdge node.\n\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts assigned to a user\n- Check user permissions for specific accounts\n- Monitor account assignment status and changes\n- Validate user access before performing business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nAssignment information can be cached for short periods, but permissions and status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getAssignedWhatsAppBusinessAccounts',
      tags: ['Assigned WhatsApp Business Accounts'],
      responses: {
        '200': {
          description: 'Successfully retrieved assigned WhatsApp Business Accounts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignedAccountsResponseSchema)),
              examples: {
                multiple_accounts: {
                  summary: 'User with multiple assigned accounts',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Primary Business Account',
                        status: 'ACTIVE',
                        assignment_date: '2023-10-15T14:30:00Z',
                        permissions: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES'],
                        business_id: '9876543210987654',
                        phone_numbers: [
                          {
                            id: '1234567890',
                            display_phone_number: '+1 (555) 123-4567',
                            verified_name: 'Primary Business',
                            status: 'CONNECTED',
                          },
                        ],
                      },
                      {
                        id: '2345678901234567',
                        name: 'Secondary Business Account',
                        status: 'ACTIVE',
                        assignment_date: '2023-10-20T09:15:00Z',
                        permissions: ['VIEW_INSIGHTS', 'MESSAGING'],
                        business_id: '8765432109876543',
                      },
                    ],
                  },
                },
                single_account: {
                  summary: 'User with single assigned account',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Business Account',
                        status: 'ACTIVE',
                        assignment_date: '2023-10-15T14:30:00Z',
                        permissions: ['FULL_CONTROL'],
                        business_id: '9876543210987654',
                      },
                    ],
                  },
                },
                no_accounts: { summary: 'User with no assigned accounts', value: { data: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: user_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access assigned WhatsApp Business Accounts for this user",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - User ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'User not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this user',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'User-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    describeRoute({
      summary: 'Get WhatsApp Account Number Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Account Number, including its current status,\nverification information, quality rating, and configuration settings.\n\n**Use Cases:**\n- Monitor account number status and quality rating\n- Verify account number configuration before messaging operations\n- Check verification and approval status\n- Retrieve display name and business profile information\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount number details can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppAccountNumberDetails',
      tags: ['WhatsApp Account Numbers'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Account Number details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppAccountNumberSchema)),
              examples: {
                verified_account_number: {
                  summary: 'Verified account number with full details',
                  value: {
                    id: '1234567890123456',
                    display_phone_number: '+1 631-555-5555',
                    verified_name: "Jasper's Market",
                    status: 'CONNECTED',
                    quality_rating: 'GREEN',
                    country_code: 'US',
                    country_dial_code: '1',
                    code_verification_status: 'VERIFIED',
                    name_status: 'APPROVED',
                    messaging_limit_tier: 'TIER_1K',
                    account_mode: 'LIVE',
                    is_official_business_account: false,
                  },
                },
                unverified_account_number: {
                  summary: 'Unverified account number with minimal details',
                  value: {
                    id: '2345678901234567',
                    display_phone_number: '+1 555-123-4567',
                    status: 'UNVERIFIED',
                    quality_rating: 'NA',
                    code_verification_status: 'UNVERIFIED',
                    name_status: 'NONE',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: account_number_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Account Number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Account Number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Account Number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this account number',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Account-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    describeRoute({
      summary: 'List Assigned Users',
      description:
        'Retrieve a list of users assigned to the WhatsApp Business Account with their permissions\nand user details. This endpoint supports pagination and filtering capabilities.\n\n\n**Use Cases:**\n- Audit user access to WhatsApp Business Account\n- Retrieve user permission assignments for compliance\n- List all users with access for management purposes\n- Monitor user access patterns and assignments\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nUser assignment data can be cached for short periods, but permission changes may occur\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getAssignedUsers',
      tags: ['WhatsApp Business Account Users'],
      responses: {
        '200': {
          description: 'Successfully retrieved assigned users list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssignedUsersResponseSchema)),
              examples: {
                multiple_users: {
                  summary: 'Multiple assigned users with different types',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'John Smith',
                        business: { id: '9876543210987654', name: 'Example Business Inc' },
                        user_type: 'BUSINESS_USER',
                      },
                      {
                        id: '2345678901234567',
                        name: 'System User Bot',
                        business: { id: '9876543210987654', name: 'Example Business Inc' },
                        user_type: 'SYSTEM_USER',
                      },
                    ],
                    paging: {
                      cursors: {
                        after: 'QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
                        before: 'QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
                      },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
                    },
                    summary: { total_count: 15 },
                  },
                },
                single_user: {
                  summary: 'Single assigned user',
                  value: {
                    data: [
                      { id: '1234567890123456', name: 'Jane Doe', user_type: 'BUSINESS_USER' },
                    ],
                    summary: { total_count: 1 },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The parameter business is required to specify a business',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Need permission on WhatsAppBusinessAccount or this Business',
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    describeRoute({
      summary: 'Add User to WhatsApp Business Account',
      description:
        'Add a user to the WhatsApp Business Account with specified permission tasks.\nThis operation grants the user access to perform specific actions on the account\nbased on the provided permission tasks.\n\n\n**Use Cases:**\n- Grant user access to WhatsApp Business Account management\n- Assign specific permission tasks for granular access control\n- Add new team members to WhatsApp Business Account operations\n- Configure user permissions for different business roles\n\n\n**Permission Tasks:**\nDifferent permission tasks grant access to different WhatsApp Business Account features:\n- MANAGE: General account management permissions\n- DEVELOP: Development and API access permissions\n- MANAGE_TEMPLATES: Message template management\n- MANAGE_PHONE: Phone number management\n- MESSAGING: Send and receive messages\n- FULL_CONTROL: Complete access to all account features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'addAssignedUser',
      tags: ['WhatsApp Business Account Users'],
      responses: {
        '200': {
          description: 'Successfully added user to WhatsApp Business Account',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
              example: { success: true },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: user must be a valid user ID',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to add users to this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WhatsApp Business Account ID or User ID does not exist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'User is already assigned to this WhatsApp Business Account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
            jsonSchemaExamples: ['2345678901234567'],
          }),
          tasks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(WhatsAppBusinessAccountPermissionTaskSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(16),
              ),
            ),
          ).annotate({
            description:
              'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
            jsonSchemaExamples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    describeRoute({
      summary: 'Remove User from WhatsApp Business Account',
      description:
        "Remove a user's access from the WhatsApp Business Account. This operation revokes\nall permissions and access rights for the specified user on the account.\n\n\n**Use Cases:**\n- Revoke user access when they leave the organization\n- Remove temporary access grants\n- Clean up user permissions for security compliance\n- Manage user lifecycle and access control\n\n\n**Important Notes:**\n- This operation removes ALL permissions for the user on this WhatsApp Business Account\n- The user will lose access to all account features and data\n- This action cannot be undone - the user must be re-added if access is needed again\n- Webhooks may be triggered to notify of user access changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n",
      operationId: 'removeAssignedUser',
      tags: ['WhatsApp Business Account Users'],
      responses: {
        '200': {
          description: 'Successfully removed user from WhatsApp Business Account',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
              example: { success: true },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: user must be a valid user ID',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to remove users from this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID or User ID does not exist or is not assigned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'User is not assigned to this WhatsApp Business Account',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Cannot remove user due to business asset group permissions',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
            jsonSchemaExamples: ['2345678901234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    describeRoute({
      summary: 'Configure Conversational Automation',
      description:
        'Configure conversational automation settings for a WhatsApp Business Account phone number,\nincluding welcome messages, conversation prompts (ice breakers), and bot commands.\n\n\n**Use Cases:**\n- Set up automated welcome messages for new customer conversations\n- Configure conversation prompts to guide customer interactions\n- Define bot commands for common customer service scenarios\n- Update existing automation settings\n- Enable or disable specific automation features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Command names must be unique within the same phone number\n- Prompts and command descriptions must comply with WhatsApp Business policies\n- Maximum limits are enforced for prompts and commands\n',
      operationId: 'configureConversationalAutomation',
      tags: ['Conversational Automation'],
      responses: {
        '200': {
          description: 'Successfully configured conversational automation settings',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationalAutomationResponseSchema)),
              examples: {
                success_response: { summary: 'Successful configuration', value: { success: true } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                invalid_command_name: {
                  summary: 'Invalid command name format',
                  value: {
                    error: {
                      message:
                        'Invalid command name format. Command names must contain only alphanumeric characters and underscores',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                too_many_prompts: {
                  summary: 'Exceeded maximum prompts limit',
                  value: {
                    error: {
                      message: 'Too many prompts provided. Maximum allowed is 3',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                prompt_too_long: {
                  summary: 'Prompt text exceeds character limit',
                  value: {
                    error: {
                      message: 'Prompt text exceeds maximum length of 80 characters',
                      type: 'OAuthException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to manage conversational automation for this phone number",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Phone number ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business phone number not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              examples: {
                phone_not_verified: {
                  summary: 'Phone number not verified',
                  value: {
                    error: {
                      message:
                        'Phone number must be verified before configuring conversational automation',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
                duplicate_command: {
                  summary: 'Duplicate command names',
                  value: {
                    error: {
                      message: 'Command names must be unique. Duplicate command name found: help',
                      type: 'GraphMethodException',
                      code: 100,
                      fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                    },
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ConversationalAutomationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    describeRoute({
      tags: ['Billing'],
      summary: 'Get credit lines',
      description:
        '- Endpoint reference: [Business > Extendedcredits](https://developers.facebook.com/docs/marketing-api/reference/extended-credit/)',
      operationId: 'getCreditLines',
      responses: {
        '200': {
          description: 'Example response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['1972385232742146'] }),
                          ),
                          legal_entity_name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Lucky Shrub'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example response': {
                  value: { data: [{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }] },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Business-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    describeRoute({
      tags: ['Flows', 'Create Flow'],
      summary: 'List Flows',
      description: 'List Flows',
      operationId: 'listFlows',
      responses: {
        '200': {
          description: 'List Flows',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          categories: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ jsonSchemaExamples: ['SIGN_UP'] }),
                            ).annotate({ jsonSchemaExamples: [['SIGN_UP']] }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['my first flow'] }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['DRAFT'] }),
                          ),
                          validation_errors: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              categories: ['SIGN_UP'],
                              id: 'flow-1',
                              name: 'my first flow',
                              status: 'DRAFT',
                              validation_errors: [],
                            },
                            {
                              categories: ['SIGN_UP', 'SIGN_IN'],
                              id: 'flow-2',
                              name: 'my second flow',
                              status: 'DRAFT',
                              validation_errors: [
                                {
                                  column_end: 30,
                                  column_start: 17,
                                  error: 'INVALID_PROPERTY',
                                  error_type: 'JSON_SCHEMA_ERROR',
                                  line_end: 46,
                                  line_start: 46,
                                  message:
                                    'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                                },
                              ],
                            },
                            {
                              categories: ['CONTACT_US'],
                              id: 'flow-3',
                              name: 'another flow',
                              status: 'PUBLISHED',
                              validation_errors: [],
                            },
                          ],
                        ],
                      }),
                    ),
                    paging: Schema.optionalKey(
                      Schema.Struct({
                        cursors: Schema.optionalKey(
                          Schema.Struct({
                            after: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['QVFIUnZAWV...'] }),
                            ),
                            before: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['QVFIUnpKT...'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'List Flows': {
                  value: {
                    data: [
                      {
                        categories: ['SIGN_UP'],
                        id: 'flow-1',
                        name: 'my first flow',
                        status: 'DRAFT',
                        validation_errors: [],
                      },
                      {
                        categories: ['SIGN_UP', 'SIGN_IN'],
                        id: 'flow-2',
                        name: 'my second flow',
                        status: 'DRAFT',
                        validation_errors: [
                          {
                            column_end: 30,
                            column_start: 17,
                            error: 'INVALID_PROPERTY',
                            error_type: 'JSON_SCHEMA_ERROR',
                            line_end: 46,
                            line_start: 46,
                            message:
                              'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                          },
                        ],
                      },
                      {
                        categories: ['CONTACT_US'],
                        id: 'flow-3',
                        name: 'another flow',
                        status: 'PUBLISHED',
                        validation_errors: [],
                      },
                    ],
                    paging: { cursors: { after: 'QVFIUnZAWV...', before: 'QVFIUnpKT...' } },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    describeRoute({
      tags: ['Flows', 'Create Flow'],
      summary: 'Create Flow',
      description:
        'Creates a new flow. To clone an existing flow you can add the parameter\n\n`"clone_flow_id": "original-flow-id"`',
      operationId: 'createFlow',
      responses: {
        '200': {
          description: 'Create Flow',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Create Flow': { value: { id: 'flow-1' } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["OTHER"]'] }),
          ),
          clone_flow_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<EXISTING_FLOW_ID>'] }),
          ),
          endpoint_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<FLOW_NAME>'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    describeRoute({
      tags: ['Flows', 'Create Flow'],
      summary: 'Migrate Flows',
      description:
        'Creates a copy of existing flows from source WABA to destination WABA with the same names.',
      operationId: 'migrateFlows',
      responses: {
        '200': {
          description: 'Migrate Flows',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    failed_flows: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          error_code: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['4233041'] }),
                          ),
                          error_message: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'Flows Migration Error: Flow name not found in source WABA.',
                              ],
                            }),
                          ),
                          source_name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['leadgen'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              error_code: '4233041',
                              error_message:
                                'Flows Migration Error: Flow name not found in source WABA.',
                              source_name: 'leadgen',
                            },
                          ],
                        ],
                      }),
                    ),
                    migrated_flows: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          migrated_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['dest-flow-1'] }),
                          ),
                          source_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['source-flow-1'] }),
                          ),
                          source_name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['appointment'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              migrated_id: 'dest-flow-1',
                              source_id: 'source-flow-1',
                              source_name: 'appointment',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Migrate Flows': {
                  value: {
                    failed_flows: [
                      {
                        error_code: '4233041',
                        error_message: 'Flows Migration Error: Flow name not found in source WABA.',
                        source_name: 'leadgen',
                      },
                    ],
                    migrated_flows: [
                      {
                        migrated_id: 'dest-flow-1',
                        source_id: 'source-flow-1',
                        source_name: 'appointment',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_flow_names: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
              jsonSchemaExamples: ['["appointment", "leadgen"]'],
            }),
          ),
          source_waba_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the source WABA from which the flows will be copied',
              jsonSchemaExamples: ['<SOURCE_WABA_ID>'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    describeRoute({
      tags: ['Flows', 'Get Endpoint Metrics'],
      summary: 'Get Flow',
      description: 'Can request specific fields by enabling the \\`fields\\` query param',
      operationId: 'getFlow',
      responses: {
        '200': {
          description:
            'Get Flow / Get Preview URL / Get Endpoint Request Count Metric / Get Endpoint Request Error Metric / Get Endpoint Request Error Rate Metric / Get Endpoint Request Latencies Metric / Get Endpoint Availability Metric',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    application: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['app-1'] }),
                        ),
                        link: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['https://www.facebook.com/games/?app_id=app-1'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['My Awesome App'] }),
                        ),
                      }),
                    ),
                    categories: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['OTHER'] }),
                      ).annotate({ jsonSchemaExamples: [['OTHER']] }),
                    ),
                    data_api_version: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['3.0'] }),
                    ),
                    data_channel_uri: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
                    ),
                    health_status: Schema.optionalKey(
                      Schema.Struct({
                        can_send_message: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['BLOCKED'] }),
                        ),
                        entities: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              can_send_message: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['AVAILABLE'] }),
                              ),
                              entity_type: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['FLOW'] }),
                              ),
                              errors: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    error_code: Schema.optionalKey(
                                      Schema.Number.annotate({ jsonSchemaExamples: [141006] }),
                                    ),
                                    error_description: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: [
                                          'There is an error with the payment method. This will block business initiated conversations.',
                                        ],
                                      }),
                                    ),
                                    possible_solution: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: [
                                          'There was an error with your payment method. Please add a new payment method to the account.',
                                        ],
                                      }),
                                    ),
                                  }),
                                ).annotate({
                                  jsonSchemaExamples: [
                                    [
                                      {
                                        error_code: 141006,
                                        error_description:
                                          'There is an error with the payment method. This will block business initiated conversations.',
                                        possible_solution:
                                          'There was an error with your payment method. Please add a new payment method to the account.',
                                      },
                                      {
                                        error_code: 141014,
                                        error_description: 'The WABA is banned.',
                                        possible_solution:
                                          'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                                      },
                                    ],
                                  ],
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                {
                                  can_send_message: 'AVAILABLE',
                                  entity_type: 'FLOW',
                                  id: 'flow-1',
                                },
                                {
                                  can_send_message: 'BLOCKED',
                                  entity_type: 'WABA',
                                  errors: [
                                    {
                                      error_code: 141006,
                                      error_description:
                                        'There is an error with the payment method. This will block business initiated conversations.',
                                      possible_solution:
                                        'There was an error with your payment method. Please add a new payment method to the account.',
                                    },
                                    {
                                      error_code: 141014,
                                      error_description: 'The WABA is banned.',
                                      possible_solution:
                                        'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                                    },
                                  ],
                                  id: 'waba-1',
                                },
                                {
                                  can_send_message: 'LIMITED',
                                  entity_type: 'BUSINESS',
                                  errors: [
                                    {
                                      error_code: 141010,
                                      error_description:
                                        'The Business has not passed business verification.',
                                      possible_solution:
                                        'Visit business settings and start or resolve the business verification request.',
                                    },
                                  ],
                                  id: 'business-1',
                                },
                                { can_send_message: 'AVAILABLE', entity_type: 'APP', id: 'app-1' },
                              ],
                            ],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] }),
                    ),
                    json_version: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2.1'] }),
                    ),
                    metric: Schema.optionalKey(
                      Schema.Struct({
                        data_points: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              data: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    key: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['value'] }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.Number.annotate({ jsonSchemaExamples: [138] }),
                                    ),
                                  }),
                                ).annotate({
                                  jsonSchemaExamples: [[{ key: 'value', value: 138 }]],
                                }),
                              ),
                              timestamp: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['2024-01-28T08:00:00+0000'],
                                }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                {
                                  data: [{ key: 'value', value: 138 }],
                                  timestamp: '2024-01-28T08:00:00+0000',
                                },
                                {
                                  data: [{ key: 'value', value: 361 }],
                                  timestamp: '2024-01-29T08:00:00+0000',
                                },
                              ],
                            ],
                          }),
                        ),
                        granularity: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['DAY'] }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['ENDPOINT_REQUEST_COUNT'],
                          }),
                        ),
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['my first flow'] }),
                    ),
                    preview: Schema.optionalKey(
                      Schema.Struct({
                        expires_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2023-05-21T11:18:09+0000'],
                          }),
                        ),
                        preview_url: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
                            ],
                          }),
                        ),
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['DRAFT'] }),
                    ),
                    validation_errors: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                    ),
                    whatsapp_business_account: Schema.optionalKey(
                      Schema.Struct({
                        business_type: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['ent'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['waba-1'] }),
                        ),
                        message_template_namespace: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['namespace-1'] }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['My Awesome WABA'] }),
                        ),
                        timezone_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['54'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Get Endpoint Availability Metric': {
                  value: {
                    id: 'flow-1',
                    metric: {
                      data_points: [
                        {
                          data: [
                            { key: 'succeeded', value: 713 },
                            { key: 'failed', value: 335 },
                          ],
                          timestamp: '2024-01-28T08:00:00+0000',
                        },
                        {
                          data: [
                            { key: 'succeeded', value: 623 },
                            { key: 'failed', value: 2 },
                          ],
                          timestamp: '2024-01-29T08:00:00+0000',
                        },
                      ],
                      granularity: 'DAY',
                      name: 'ENDPOINT_AVAILABILITY',
                    },
                  },
                },
                'Get Endpoint Request Count Metric': {
                  value: {
                    id: 'flow-1',
                    metric: {
                      data_points: [
                        {
                          data: [{ key: 'value', value: 138 }],
                          timestamp: '2024-01-28T08:00:00+0000',
                        },
                        {
                          data: [{ key: 'value', value: 361 }],
                          timestamp: '2024-01-29T08:00:00+0000',
                        },
                      ],
                      granularity: 'DAY',
                      name: 'ENDPOINT_REQUEST_COUNT',
                    },
                  },
                },
                'Get Endpoint Request Error Metric': {
                  value: {
                    id: 'flow-1',
                    metric: {
                      data_points: [
                        {
                          data: [{ key: 'timeout_error', value: 25 }],
                          timestamp: '2024-01-28T08:00:00+0000',
                        },
                        {
                          data: [{ key: 'timeout_error', value: 64 }],
                          timestamp: '2024-01-29T08:00:00+0000',
                        },
                      ],
                      granularity: 'DAY',
                      name: 'ENDPOINT_REQUEST_ERROR',
                    },
                  },
                },
                'Get Endpoint Request Error Rate Metric': {
                  value: {
                    id: 'flow-1',
                    metric: {
                      data_points: [
                        {
                          data: [{ key: 'value', value: 0.12625250501002 }],
                          timestamp: '2024-01-28T08:00:00+0000',
                        },
                      ],
                      granularity: 'LIFETIME',
                      name: 'ENDPOINT_REQUEST_ERROR_RATE',
                    },
                  },
                },
                'Get Endpoint Request Latencies Metric': {
                  value: {
                    id: 'flow-1',
                    metric: {
                      data_points: [
                        { data: [{ key: '1', value: 106 }], timestamp: '2024-01-28T08:00:00+0000' },
                        {
                          data: [
                            { key: '1', value: 328 },
                            { key: '2', value: 2 },
                          ],
                          timestamp: '2024-01-29T08:00:00+0000',
                        },
                      ],
                      granularity: 'DAY',
                      name: 'ENDPOINT_REQUEST_LATENCY_SECONDS_CEIL',
                    },
                  },
                },
                'Get Flow': {
                  value: {
                    application: {
                      id: 'app-1',
                      link: 'https://www.facebook.com/games/?app_id=app-1',
                      name: 'My Awesome App',
                    },
                    categories: ['OTHER'],
                    data_api_version: '3.0',
                    data_channel_uri: 'https://example.com',
                    health_status: {
                      can_send_message: 'BLOCKED',
                      entities: [
                        { can_send_message: 'AVAILABLE', entity_type: 'FLOW', id: 'flow-1' },
                        {
                          can_send_message: 'BLOCKED',
                          entity_type: 'WABA',
                          errors: [
                            {
                              error_code: 141006,
                              error_description:
                                'There is an error with the payment method. This will block business initiated conversations.',
                              possible_solution:
                                'There was an error with your payment method. Please add a new payment method to the account.',
                            },
                            {
                              error_code: 141014,
                              error_description: 'The WABA is banned.',
                              possible_solution:
                                'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                            },
                          ],
                          id: 'waba-1',
                        },
                        {
                          can_send_message: 'LIMITED',
                          entity_type: 'BUSINESS',
                          errors: [
                            {
                              error_code: 141010,
                              error_description:
                                'The Business has not passed business verification.',
                              possible_solution:
                                'Visit business settings and start or resolve the business verification request.',
                            },
                          ],
                          id: 'business-1',
                        },
                        { can_send_message: 'AVAILABLE', entity_type: 'APP', id: 'app-1' },
                      ],
                    },
                    id: 'flow-1',
                    json_version: '2.1',
                    name: 'my first flow',
                    preview: {
                      expires_at: '2023-05-21T11:18:09+0000',
                      preview_url:
                        'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
                    },
                    status: 'DRAFT',
                    validation_errors: [],
                    whatsapp_business_account: {
                      business_type: 'ent',
                      id: 'waba-1',
                      message_template_namespace: 'namespace-1',
                      name: 'My Awesome WABA',
                      timezone_id: '54',
                    },
                  },
                },
                'Get Preview URL': {
                  value: {
                    id: 'flow-1',
                    preview: {
                      expires_at: '2023-05-21T11:18:09+0000',
                      preview_url:
                        'https://business.facebook.com/wa/manage/flows/550.../preview/?token=b9d6....',
                    },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
              ],
            }),
          ),
          date_format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['U'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'Update Flow Metadata',
      description: 'Update Flow Metadata',
      operationId: 'updateFlowMetadata',
      responses: {
        '200': {
          description: 'Update Flow Metadata',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Update Flow Metadata': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["OTHER"]'] }),
          ),
          endpoint_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<NEW_FLOW_NAME>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'Delete Flow',
      description:
        'Deletes the flow entirely. This action is not reversible. Only a DRAFT flow can be deleted.',
      operationId: 'deleteFlow',
      responses: {
        '200': {
          description: 'Delete Flow',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Delete Flow': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'List Assets (Get Flow JSON URL)',
      description:
        'Returns all assets attached to the flow. Currently only FLOW_JSON asset is supported',
      operationId: 'listAssetsGetFlowJsonUrl',
      responses: {
        '200': {
          description: 'List Assets',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          asset_type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['FLOW_JSON'] }),
                          ),
                          download_url: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                              ],
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['flow.json'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              asset_type: 'FLOW_JSON',
                              download_url:
                                'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                              name: 'flow.json',
                            },
                          ],
                        ],
                      }),
                    ),
                    paging: Schema.optionalKey(
                      Schema.Struct({
                        cursors: Schema.optionalKey(
                          Schema.Struct({
                            after: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['QVFIU...'] }),
                            ),
                            before: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['QVFIU...'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'List Assets': {
                  value: {
                    data: [
                      {
                        asset_type: 'FLOW_JSON',
                        download_url:
                          'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                        name: 'flow.json',
                      },
                    ],
                    paging: { cursors: { after: 'QVFIU...', before: 'QVFIU...' } },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'Update Flow JSON',
      description:
        'Used to upload a flow JSON file with the flow content. Refer to flow JSON documentation here [https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson](https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson)\n\nThe file must be attached as from data. The response will include any validation errors in the JSON file',
      operationId: 'updateFlowJson',
      responses: {
        '200': {
          description: 'Upload Flow JSON Asset',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    validation_errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          column_end: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [30] }),
                          ),
                          column_start: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [17] }),
                          ),
                          error: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['INVALID_PROPERTY'] }),
                          ),
                          error_type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['JSON_SCHEMA_ERROR'] }),
                          ),
                          line_end: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [46] }),
                          ),
                          line_start: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [46] }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                              ],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              column_end: 30,
                              column_start: 17,
                              error: 'INVALID_PROPERTY',
                              error_type: 'JSON_SCHEMA_ERROR',
                              line_end: 46,
                              line_start: 46,
                              message:
                                'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Upload Flow JSON Asset': {
                  value: {
                    success: true,
                    validation_errors: [
                      {
                        column_end: 30,
                        column_start: 17,
                        error: 'INVALID_PROPERTY',
                        error_type: 'JSON_SCHEMA_ERROR',
                        line_end: 46,
                        line_start: 46,
                        message:
                          'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['FLOW_JSON'] }),
          ),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['flow.json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'Publish Flow',
      description:
        'Updates the status of the flow as "PUBLISHED". This action is not reversible. The flow and its assets become immutable once published. To update the flow, you must create a new flow and specify the previous flow id as the \\`clone_flow_id\\` parameter',
      operationId: 'publishFlow',
      responses: {
        '200': {
          description: 'Publish Flow',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Publish Flow': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    describeRoute({
      tags: ['Flows', 'Update Flow'],
      summary: 'Deprecate Flow',
      description:
        'Updates the status of the flow as "DEPRECATED". This action is not reversible. Only a published flow can be deprecated to prevent sending or opening it.',
      operationId: 'deprecateFlow',
      responses: {
        '200': {
          description: 'Deprecate Flow',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Deprecate Flow': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    describeRoute({
      summary: 'Get In-Progress On-Behalf Requests',
      description:
        "Retrieve a list of in-progress on-behalf requests for the specified WhatsApp Business Account.\nThese requests represent pending business relationship requests that have been sent from\nthis WhatsApp Business Account to other businesses and are awaiting approval.\n\n\n**Use Cases:**\n- Monitor pending on-behalf requests sent from your WhatsApp Business Account\n- Track business partnership request status and workflow\n- Retrieve details about requesting and receiving businesses for pending requests\n- Manage business relationship approval processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the 'after' and 'before' parameters\nto navigate through large result sets. The response includes pagination URLs for convenience.\n",
      operationId: 'getInProgressOnBehalfRequests',
      tags: ['WhatsApp Business Account On-Behalf Requests'],
      responses: {
        '200': {
          description: 'Successfully retrieved in-progress on-behalf requests',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InProgressOnBehalfRequestResponseSchema)),
              examples: {
                with_requests: {
                  summary: 'Response with in-progress requests',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        status: 'IN_PROGRESS',
                        business_owned_object: '9876543210987654',
                        receiving_business: {
                          id: '5678901234567890',
                          name: 'Partner Business LLC',
                        },
                        requesting_business: { id: '2345678901234567', name: 'My Business Inc' },
                      },
                      {
                        id: '2345678901234567',
                        status: 'IN_PROGRESS',
                        business_owned_object: '9876543210987654',
                        receiving_business: {
                          id: '3456789012345678',
                          name: 'Another Partner Corp',
                        },
                        requesting_business: { id: '2345678901234567', name: 'My Business Inc' },
                      },
                    ],
                    paging: {
                      cursors: {
                        after: 'CURSOR_AFTER_PLACEHOLDER',
                        before: 'CURSOR_BEFORE_PLACEHOLDER',
                      },
                      paging: {
                        next: 'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
                      },
                    },
                  },
                },
                empty_response: {
                  summary: 'Response with no in-progress requests',
                  value: { data: [] },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Invalid parameter: whatsapp_business_account_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this request',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    describeRoute({
      summary: 'Get OBO Mobility Intent Details',
      description:
        'Retrieve details for a specific OBO Mobility Intent Node. This endpoint provides\ncomprehensive information about the mobility intent, including current status,\nassociated WABA and solution details, and operation history.\n\n\n**Use Cases:**\n- Monitor status of ongoing mobility operations\n- Retrieve mobility intent configuration details\n- Audit mobility operation progress\n- Verify operation parameters and settings\n\n\n**Response Fields:**\nThe response includes the complete OBO Mobility Intent Node with all available\nfields including id, waba, solution, status, and timestamps.\n',
      operationId: 'getOBOMobilityIntent',
      tags: ['OBO Mobility Intent'],
      responses: {
        '200': {
          description: 'Successfully retrieved OBO mobility intent details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBOMobilityIntentNodeSchema)),
              examples: {
                active_intent: {
                  summary: 'Active OBO mobility intent',
                  value: {
                    id: '1234567890123456',
                    waba: { id: '1234567890123456', name: 'My Business Account', status: 'ACTIVE' },
                    solution: {
                      id: '2345678901234567',
                      name: 'My Business Solution',
                      partner_id: '3456789012345678',
                      status: 'ACTIVE',
                    },
                    status: 'ACTIVE',
                    created_time: '2024-01-15T10:30:00Z',
                    updated_time: '2024-01-15T14:45:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Invalid parameter: OBO-Mobility-Intent-ID must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this OBO mobility intent",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - OBO Mobility Intent ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'OBO Mobility Intent not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'OBO-Mobility-Intent-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    describeRoute({
      summary: 'Create OBO Mobility Intent',
      description:
        'Create a new On-Behalf-Of mobility intent for a WhatsApp Business Account.\nThis endpoint allows authorized solution providers to initiate mobility operations\non behalf of business accounts, facilitating transfers and handovers between\ndifferent solution providers.\n\n\n**Use Cases:**\n- Initiate account mobility process between solution providers\n- Request handover of account management\n- Schedule mobility operations for future execution\n- Coordinate multi-partner solution transitions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Mobility Process:**\n1. Create mobility intent with appropriate intent type\n2. System validates mobility eligibility and permissions\n3. Intent enters PENDING status awaiting approvals\n4. Partner notifications and approval workflows are triggered\n5. Upon approval, mobility operation is scheduled or executed\n6. Status updates are provided throughout the process\n',
      operationId: 'createOBOMobilityIntent',
      tags: ['OBO Mobility Intent'],
      responses: {
        '200': {
          description: 'Successfully created OBO mobility intent',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBOMobilityIntentResponseSchema)),
              examples: {
                transfer_initiated: {
                  summary: 'Transfer intent successfully initiated',
                  value: {
                    success: true,
                    mobility_intent_id: 'obo_mobility_123456789',
                    status: 'PENDING',
                    estimated_completion_time: '2024-12-01T12:00:00Z',
                    approval_required: true,
                    next_steps: ['Await partner approval', 'Confirm transfer details'],
                  },
                },
                handover_scheduled: {
                  summary: 'Handover intent successfully scheduled',
                  value: {
                    success: true,
                    mobility_intent_id: 'obo_mobility_987654321',
                    status: 'SCHEDULED',
                    estimated_completion_time: '2024-12-01T10:00:00Z',
                    approval_required: false,
                    next_steps: ['Automatic execution at scheduled time'],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: solution_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to create OBO mobility intent for this WABA",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID or Solution ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account or Solution not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'OBO mobility intent cannot be created for solution in current state',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OBOMobilityIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    describeRoute({
      summary: 'Get WhatsApp Business Account Phone Numbers',
      description:
        'Retrieve all phone numbers associated with a WhatsApp Business Account, including their\nstatus, verification details, and configuration information.\n\n**Use Cases:**\n- List all phone numbers in a WhatsApp Business Account\n- Monitor phone number status and verification progress\n- Check phone number quality ratings and messaging limits\n- Retrieve phone number configuration details\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include account_mode, messaging_limit_tier, and is_official_business_account.\n\n**Sorting:**\nResults can be sorted by creation_time or last_onboarded_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountPhoneNumbers',
      tags: ['Phone Number Management'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Account phone numbers',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessAccountPhoneNumbersConnectionSchema),
              ),
              examples: {
                multiple_phone_numbers: {
                  summary: 'Multiple phone numbers with various statuses',
                  value: {
                    data: [
                      {
                        id: '1906385232743451',
                        display_phone_number: '+1 631-555-5555',
                        verified_name: "Jasper's Market",
                        status: 'LINKED',
                        quality_rating: 'GREEN',
                        country_code: 'US',
                        country_dial_code: '1',
                        code_verification_status: 'VERIFIED',
                        unified_cert_status: 'APPROVED',
                        account_mode: 'LIVE',
                        host_platform: 'CLOUD_API',
                        messaging_limit_tier: 'TIER_1K',
                        is_official_business_account: true,
                        username: 'jaspers_market',
                      },
                      {
                        id: '1913623884432103',
                        display_phone_number: '+1 631-555-5556',
                        verified_name: "Jasper's Ice Cream",
                        status: 'PENDING',
                        quality_rating: 'UNKNOWN',
                        country_code: 'US',
                        country_dial_code: '1',
                        code_verification_status: 'NOT_VERIFIED',
                        unified_cert_status: 'NAME_PENDING_REVIEW',
                        account_mode: 'SANDBOX',
                        host_platform: 'CLOUD_API',
                        messaging_limit_tier: 'TIER_50',
                        is_official_business_account: false,
                        username: null,
                      },
                    ],
                    paging: { cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE=' } },
                  },
                },
                single_phone_number: {
                  summary: 'Single phone number response',
                  value: {
                    data: [
                      {
                        id: '1906385232743451',
                        display_phone_number: '+1 631-555-5555',
                        verified_name: 'My Business',
                        status: 'LINKED',
                        quality_rating: 'GREEN',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: filtering must be valid JSON',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'creation_time.asc',
              'creation_time.desc',
              'last_onboarded_time.asc',
              'last_onboarded_time.desc',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    describeRoute({
      summary: 'Create WhatsApp Business Account Phone Number',
      description:
        'Create a new phone number registration within a WhatsApp Business Account. This endpoint\ninitiates the phone number onboarding process, including verification and business name approval.\n\n**Use Cases:**\n- Add new phone numbers to a WhatsApp Business Account\n- Migrate phone numbers from on-premises to Cloud API\n- Register pre-verified phone numbers for BSP scenarios\n- Initiate phone number verification and business name approval process\n\n**Prerequisites:**\n- WhatsApp Business Account must have available phone number slots\n- Phone number must not be already registered with WhatsApp Business\n- Business must meet WhatsApp Business API requirements\n- Appropriate permissions and app review completion\n\n**Process Flow:**\n1. Submit phone number and business name for registration\n2. Phone number verification code will be sent (if not pre-verified)\n3. Business name will be submitted for review\n4. Monitor status through GET endpoint until approval\n\n**Rate Limiting:**\nPhone number creation is subject to strict rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Migration Support:**\nSet migrate_phone_number=true when migrating from on-premises API to Cloud API.\nAdditional validation and migration-specific logic will be applied.\n',
      operationId: 'createWhatsAppBusinessAccountPhoneNumber',
      tags: ['Phone Number Management'],
      responses: {
        '200': {
          description: 'Successfully created phone number registration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PhoneNumberCreateResponseSchema)),
              examples: {
                successful_creation: {
                  summary: 'Phone number successfully created',
                  value: { id: '1906385232743451' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: phone_number must be in E.164 format',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or phone number limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number limit exceeded for this WhatsApp Business Account',
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349175,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Limit Exceeded',
                  error_user_msg:
                    'You have reached the maximum number of phone numbers for this account',
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '409': {
          description: 'Conflict - Phone number already exists or is in use',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number is already registered with WhatsApp Business',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number validation failed: invalid format',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Phone number creation rate limit exceeded',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446080,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PhoneNumberCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    describeRoute({
      summary: 'Get WhatsApp Business Account Schedules',
      description:
        'Retrieve all schedules associated with a WhatsApp Business Account, including their\nconfiguration, status, and execution details.\n\n**Use Cases:**\n- List all schedules in a WhatsApp Business Account\n- Monitor schedule status and performance\n- Check schedule configuration and timing details\n- Retrieve schedule execution history and metrics\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include status, schedule_type, and is_active.\n\n**Sorting:**\nResults can be sorted by created_time or updated_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nSchedule data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountSchedules',
      tags: ['Schedule Management'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Account schedules',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessAccountSchedulesConnectionSchema),
              ),
              examples: {
                multiple_schedules: {
                  summary: 'Multiple schedules with various types',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Business Hours Schedule',
                        status: 'ACTIVE',
                        schedule_type: 'BUSINESS_HOURS',
                        description: 'Standard business operating hours',
                        start_time: '09:00',
                        end_time: '17:00',
                        timezone: 'America/New_York',
                        days_of_week: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
                        created_time: '2024-01-15T10:30:00Z',
                        updated_time: '2024-01-20T14:45:00Z',
                        is_active: true,
                        recurrence_pattern: { frequency: 'WEEKLY', interval: 1 },
                      },
                      {
                        id: '2345678901234567',
                        name: 'Weekend Maintenance',
                        status: 'INACTIVE',
                        schedule_type: 'MAINTENANCE_WINDOW',
                        description: 'System maintenance window',
                        start_time: '02:00',
                        end_time: '04:00',
                        timezone: 'UTC',
                        days_of_week: ['SATURDAY', 'SUNDAY'],
                        created_time: '2024-01-10T08:00:00Z',
                        updated_time: '2024-01-15T12:00:00Z',
                        is_active: false,
                      },
                    ],
                    paging: { cursors: { after: 'MTAxNTExOTQ1MjAwNzI5NDE=' } },
                  },
                },
                single_schedule: {
                  summary: 'Single schedule response',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'Business Hours Schedule',
                        status: 'ACTIVE',
                        schedule_type: 'BUSINESS_HOURS',
                        start_time: '09:00',
                        end_time: '17:00',
                        is_active: true,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: filtering must be valid JSON',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_time.asc',
              'created_time.desc',
              'updated_time.asc',
              'updated_time.desc',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    describeRoute({
      summary: 'Create WhatsApp Business Account Schedule',
      description:
        'Create a new schedule configuration within a WhatsApp Business Account. This endpoint\nallows businesses to set up automated scheduling for various operations such as business hours,\nautomated responses, and maintenance windows.\n\n**Use Cases:**\n- Create business hours schedules for automated responses\n- Set up maintenance windows for system operations\n- Configure automated message campaigns with timing\n- Establish recurring schedule patterns for business operations\n\n**Prerequisites:**\n- WhatsApp Business Account must have scheduling feature enabled\n- Appropriate permissions for schedule management\n- Valid timezone and time format specifications\n- Business must meet WhatsApp Business API requirements\n\n**Process Flow:**\n1. Submit schedule configuration with timing and recurrence details\n2. System validates schedule parameters and conflicts\n3. Schedule is created and activated based on is_active flag\n4. Monitor schedule status through GET endpoint\n\n**Rate Limiting:**\nSchedule creation is subject to rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Validation:**\n- Start time must be before end time\n- Timezone must be valid IANA timezone identifier\n- Days of week must be valid if specified\n- Recurrence pattern must be consistent with schedule type\n',
      operationId: 'createWhatsAppBusinessAccountSchedule',
      tags: ['Schedule Management'],
      responses: {
        '200': {
          description: 'Successfully created schedule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleCreateResponseSchema)),
              examples: {
                successful_creation: {
                  summary: 'Schedule successfully created',
                  value: { id: '1234567890123456' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: start_time must be before end_time',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or schedule limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Schedule limit exceeded for this WhatsApp Business Account',
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349175,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Limit Exceeded',
                  error_user_msg:
                    'You have reached the maximum number of schedules for this account',
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '409': {
          description: 'Conflict - Schedule name already exists or time conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Schedule name already exists in this WhatsApp Business Account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Schedule validation failed: invalid timezone identifier',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Schedule creation rate limit exceeded',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446080,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ScheduleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    describeRoute({
      summary: 'Set OBO Mobility Intent',
      description:
        'Set On-Behalf-Of (OBO) mobility intent for a Multi-Partner Solution associated with\na WhatsApp Business Account. This endpoint enables solution providers to establish\nOBO relationships for managing client WhatsApp Business Accounts.\n\n\n**Use Cases:**\n- Enable solution provider management of client WABA operations\n- Establish OBO relationships for business messaging solutions\n- Configure cross-platform mobility for WhatsApp Business messaging\n- Set up solution provider access to client accounts\n- Manage client onboarding for solution provider services\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nOBO mobility intent settings are cached for performance. Changes may take a few minutes\nto propagate across all systems. Implement appropriate cache invalidation strategies.\n',
      operationId: 'setOBOMobilityIntent',
      tags: ['OBO Mobility Intent'],
      responses: {
        '200': {
          description: 'Successfully set OBO mobility intent',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetOBOMobilityIntentResponseSchema)),
              examples: {
                successful_intent: {
                  summary: 'Successful OBO mobility intent creation',
                  value: {
                    success: true,
                    intent_id: 'obo_intent_987654321',
                    client_mutation_id: 'obo_mobility_intent_mutation_123',
                    error_msg: null,
                  },
                },
                failed_intent: {
                  summary: 'Failed OBO mobility intent creation',
                  value: {
                    success: false,
                    intent_id: null,
                    client_mutation_id: 'obo_mobility_intent_mutation_123',
                    error_msg: 'Invalid solution configuration for OBO operations',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: waba_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to set OBO mobility intent for this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Cannot set OBO mobility intent: solution configuration is invalid',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetOBOMobilityIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    describeRoute({
      summary: 'Set Solution Migration Intent',
      description:
        'Set migration intent for a Multi-Partner Solution associated with a WhatsApp Business Account.\nThis endpoint allows solution partners to initiate, schedule, confirm, or cancel migration\nprocesses for their solutions.\n\n\n**Use Cases:**\n- Initiate migration process for solution transitions\n- Schedule migration for a specific time\n- Confirm pending migration requests\n- Cancel previously set migration intents\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Migration Process:**\n1. Set migration intent with INITIATE_MIGRATION\n2. System validates migration eligibility\n3. Migration intent enters PENDING status\n4. Partner can schedule or confirm migration\n5. Migration executes at scheduled time or immediately upon confirmation\n',
      operationId: 'setSolutionMigrationIntent',
      tags: ['Solution Migration'],
      responses: {
        '200': {
          description: 'Successfully set solution migration intent',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetSolutionMigrationIntentResponseSchema)),
              examples: {
                migration_initiated: {
                  summary: 'Migration intent successfully initiated',
                  value: {
                    success: true,
                    migration_intent_id: 'migration_intent_123456789',
                    status: 'PENDING',
                    estimated_completion_time: '2024-12-01T12:00:00Z',
                  },
                },
                migration_scheduled: {
                  summary: 'Migration intent successfully scheduled',
                  value: {
                    success: true,
                    migration_intent_id: 'migration_intent_987654321',
                    status: 'SCHEDULED',
                    estimated_completion_time: '2024-12-01T10:00:00Z',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: solution_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to set migration intent for this solution",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID or Solution ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account or Solution not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Migration intent cannot be set for solution in current state',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetSolutionMigrationIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    describeRoute({
      summary: 'List Multi-Partner Solutions for WABA',
      description:
        'Retrieve a paginated list of Multi-Partner Solutions associated with the specified\nWhatsApp Business Account. This endpoint supports field selection and cursor-based\npagination for efficient data retrieval.\n\n\n**Use Cases:**\n- Discover available Multi-Partner Solutions for business onboarding\n- Monitor solution status and availability across your WABA\n- Retrieve solution ownership and permission details\n- Filter solutions by specific fields or status requirements\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution listings can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination using `limit`, `after`, and `before`\nparameters. Use the `paging` object in responses to navigate through result sets.\n',
      operationId: 'listWabaSolutions',
      tags: ['Multi-Partner Solutions'],
      responses: {
        '200': {
          description: 'Successfully retrieved Multi-Partner Solutions list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SolutionsListSchema)),
              examples: {
                multiple_solutions: {
                  summary: 'Multiple solutions with different statuses',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        name: 'E-commerce Integration Solution',
                        status: 'ACTIVE',
                        status_for_pending_request: 'NONE',
                        owner_app: { id: '9876543210987654', name: 'Solution Partner App' },
                        owner_permissions: [
                          'MANAGE',
                          'DEVELOP',
                          'MANAGE_TEMPLATES',
                          'VIEW_INSIGHTS',
                        ],
                      },
                      {
                        id: '2345678901234567',
                        name: 'Customer Support Solution',
                        status: 'DRAFT',
                        status_for_pending_request: 'NONE',
                      },
                    ],
                    paging: {
                      cursors: {
                        before: 'FAKE_CURSOR_BEFORE_123ABC',
                        after: 'FAKE_CURSOR_AFTER_456DEF',
                      },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
                    },
                  },
                },
                single_solution: {
                  summary: 'Single solution with minimal fields',
                  value: {
                    data: [
                      {
                        id: '3456789012345678',
                        name: 'Analytics Integration Solution',
                        status: 'ACTIVE',
                        status_for_pending_request: 'NONE',
                      },
                    ],
                    paging: {
                      cursors: {
                        before: 'FAKE_CURSOR_BEFORE_789GHI',
                        after: 'FAKE_CURSOR_AFTER_789GHI',
                      },
                    },
                  },
                },
                empty_list: {
                  summary: 'No solutions found for this WABA',
                  value: { data: [], paging: { cursors: {} } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: waba_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this WABA',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'FAKE_TRACE_ID_123ABC456DEF',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    describeRoute({
      summary: 'Get All Subscriptions for a WABA',
      description:
        'Retrieve a list of all applications currently subscribed to webhook events\nfor the specified WhatsApp Business Account.\n\n\n**Use Cases:**\n- Monitor which apps are subscribed to WABA webhook events\n- Audit subscription configurations and permissions\n- Verify subscription status before making changes\n- Retrieve subscription details for troubleshooting\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSubscription data can be cached for short periods, but may change when apps\nsubscribe or unsubscribe. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getAllSubscriptionsForAWaba',
      tags: ['Webhook Subscriptions'],
      responses: {
        '200': {
          description: 'Successfully retrieved list of subscribed applications',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscribedAppsResponseSchema)),
              examples: {
                multiple_subscriptions: {
                  summary: 'Multiple apps subscribed to WABA',
                  value: {
                    data: [
                      {
                        whatsapp_business_api_data: {
                          id: '1234567890123456',
                          name: 'Business Messaging App',
                          link: 'https://www.facebook.com/games/?app_id=1234567890123456',
                        },
                      },
                      {
                        whatsapp_business_api_data: {
                          id: '2345678901234567',
                          name: 'Customer Support Bot',
                          link: 'https://www.facebook.com/games/?app_id=2345678901234567',
                        },
                      },
                    ],
                  },
                },
                no_subscriptions: { summary: 'No apps subscribed to WABA', value: { data: [] } },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: WABA-ID must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this subscription',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    describeRoute({
      summary: 'Subscribe to WABA Webhooks',
      description:
        'Subscribe your application to webhook events for the specified WhatsApp Business Account.\nThis enables your app to receive real-time notifications for events such as message\ndeliveries, status updates, and other WABA activities.\n\n\n**Use Cases:**\n- Enable webhook notifications for your app\n- Configure custom callback URLs for webhook delivery\n- Set up webhook verification tokens for security\n- Override default app webhook settings for specific WABAs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Subscription operations may have additional\nthrottling to prevent abuse.\n\n\n**Security:**\nAlways use HTTPS endpoints for webhook callbacks. Verify webhook authenticity\nusing the provided verification tokens and signature validation.\n',
      operationId: 'subscribeToWabaWebhooks',
      tags: ['Webhook Subscriptions'],
      responses: {
        '200': {
          description: 'Successfully subscribed to WABA webhooks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionResponseSchema)),
              examples: {
                basic_subscription_success: {
                  summary: 'Basic subscription successful',
                  value: { success: true },
                },
                custom_callback_success: {
                  summary: 'Custom callback subscription successful',
                  value: {
                    success: true,
                    data: [
                      {
                        override_callback_uri: 'https://your-webhook-endpoint.com/webhook',
                        whatsapp_business_api_data: {
                          id: '1234567890123456',
                          name: 'Business Messaging App',
                          link: 'https://www.facebook.com/games/?app_id=1234567890123456',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid callback URI format',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to subscribe to this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Webhook callback URL is not reachable or invalid',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    describeRoute({
      summary: 'Unsubscribe from WABA Webhooks',
      description:
        'Unsubscribe your application from webhook events for the specified WhatsApp Business Account.\nThis will stop your app from receiving webhook notifications for this WABA.\n\n\n**Use Cases:**\n- Disable webhook notifications when no longer needed\n- Clean up subscriptions during app decommissioning\n- Temporarily disable webhooks for maintenance\n- Remove subscriptions for WABAs no longer managed by your app\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Unsubscription operations are typically\nprocessed immediately.\n\n\n**Important:**\nUnsubscribing will immediately stop all webhook deliveries for this WABA.\nEnsure your application can handle the cessation of webhook events gracefully.\n',
      operationId: 'unsubscribeFromWabaWebhooks',
      tags: ['Webhook Subscriptions'],
      responses: {
        '200': {
          description: 'Successfully unsubscribed from WABA webhooks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionResponseSchema)),
              examples: {
                unsubscribe_success: {
                  summary: 'Unsubscription successful',
                  value: { success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: WABA-ID must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to unsubscribe from this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - WABA ID does not exist or subscription not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found or not subscribed',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Cannot unsubscribe: subscription is required for active integrations',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    describeRoute({
      tags: ['Templates'],
      summary: 'Get template by ID (default fields)',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
      operationId: 'getTemplateByIdDefaultFields',
      responses: {
        '200': {
          description: 'Example response',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            ETag: { $ref: '#/components/headers/ETag' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    category: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
                    ),
                    components: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          buttons: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                text: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['Stop promotions'],
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                                ),
                              }),
                            ).annotate({
                              jsonSchemaExamples: [
                                [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                              ],
                            }),
                          ),
                          example: Schema.optionalKey(
                            Schema.Struct({
                              body_text: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Array(
                                    Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                                  ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                                ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                              ),
                            }),
                          ),
                          format: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                          ),
                          text: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                            {
                              example: { body_text: [['Mark', 'FALL25']] },
                              text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                              type: 'BODY',
                            },
                            {
                              text: 'Not interested in any of our sales? Tap Stop Promotions',
                              type: 'FOOTER',
                            },
                            {
                              buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                              type: 'BUTTONS',
                            },
                          ],
                        ],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['920070352646140'] }),
                    ),
                    language: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['en_US'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['APPROVED'] }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example response': {
                  value: {
                    category: 'MARKETING',
                    components: [
                      { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                      {
                        example: { body_text: [['Mark', 'FALL25']] },
                        text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                        type: 'BODY',
                      },
                      {
                        text: 'Not interested in any of our sales? Tap Stop Promotions',
                        type: 'FOOTER',
                      },
                      {
                        buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                        type: 'BUTTONS',
                      },
                    ],
                    id: '920070352646140',
                    language: 'en_US',
                    name: '2023_april_promo',
                    status: 'APPROVED',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, TEMPLATE_ID: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    describeRoute({
      tags: ['Templates'],
      summary: 'Edit template',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
      operationId: 'editTemplate',
      responses: {
        '200': {
          description: 'Example response',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Example response': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, TEMPLATE_ID: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Stop promotions'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                  }),
                ),
                example: Schema.optionalKey(
                  Schema.Struct({
                    body_text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                        ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                      ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                  {
                    example: { body_text: [['Mark', 'FALL25']] },
                    text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                    type: 'BODY',
                  },
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
                  { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
                ],
              ],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    describeRoute({
      tags: ['Templates'],
      summary: 'Get template by name (default fields)',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'getTemplateByNameDefaultFields',
      responses: {
        '200': {
          description: 'Example response / Example response',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            ETag: { $ref: '#/components/headers/ETag' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          category: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
                          ),
                          components: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                buttons: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      text: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['Stop promotions'],
                                        }),
                                      ),
                                      type: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['QUICK_REPLY'],
                                        }),
                                      ),
                                    }),
                                  ).annotate({
                                    jsonSchemaExamples: [
                                      [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                                    ],
                                  }),
                                ),
                                example: Schema.optionalKey(
                                  Schema.Struct({
                                    body_text: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Array(
                                          Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                                        ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                                      ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                                    ),
                                  }),
                                ),
                                format: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                                ),
                                text: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                                ),
                              }),
                            ).annotate({
                              jsonSchemaExamples: [
                                [
                                  { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                                  {
                                    example: { body_text: [['Mark', 'FALL25']] },
                                    text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                                    type: 'BODY',
                                  },
                                  {
                                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                                    type: 'FOOTER',
                                  },
                                  {
                                    buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                                    type: 'BUTTONS',
                                  },
                                ],
                              ],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['920070352646140'] }),
                          ),
                          language: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['en_US'] }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['REJECTED'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              category: 'MARKETING',
                              components: [
                                { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                                {
                                  example: { body_text: [['Mark', 'FALL25']] },
                                  text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                                  type: 'BODY',
                                },
                                {
                                  text: 'Not interested in any of our sales? Tap Stop Promotions',
                                  type: 'FOOTER',
                                },
                                {
                                  buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                                  type: 'BUTTONS',
                                },
                              ],
                              id: '920070352646140',
                              language: 'en_US',
                              name: '2023_april_promo',
                              status: 'REJECTED',
                            },
                          ],
                        ],
                      }),
                    ),
                    paging: Schema.optionalKey(
                      Schema.Struct({
                        cursors: Schema.optionalKey(
                          Schema.Struct({
                            after: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['MjQZD'] }),
                            ),
                            before: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['MAZDZD'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Example response': {
                  value: {
                    data: [
                      {
                        category: 'MARKETING',
                        components: [
                          { format: 'TEXT', text: 'Hello World', type: 'HEADER' },
                          {
                            text: 'Welcome and congratulations!! This message demonstrates your ability to send a message notification from WhatsApp Business Platform’s Cloud API. Thank you for taking the time to test with us.',
                            type: 'BODY',
                          },
                          { text: 'WhatsApp Business API Team', type: 'FOOTER' },
                        ],
                        id: '1192339204654487',
                        language: 'en_US',
                        name: 'hello_world',
                        previous_category: 'ACCOUNT_UPDATE',
                        status: 'APPROVED',
                      },
                      {
                        category: 'MARKETING',
                        components: [
                          { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                          {
                            example: { body_text: [['Mark', 'FALL25']] },
                            text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                            type: 'BODY',
                          },
                          {
                            text: 'Not interested in any of our sales? Tap Stop Promotions',
                            type: 'FOOTER',
                          },
                          {
                            buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                            type: 'BUTTONS',
                          },
                        ],
                        id: '920070352646140',
                        language: 'en_US',
                        name: '2023_april_promo',
                        status: 'APPROVED',
                      },
                    ],
                    paging: { cursors: { after: 'MjQZD', before: 'MAZDZD' } },
                  },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    describeRoute({
      tags: ['Flows', 'Send Flow'],
      summary: 'Create authentication template w/ OTP copy code button',
      description:
        '- Guide: [Authentication Templates with OTP Buttons](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/authentication-templates/authentication-templates)\n- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'createAuthenticationTemplateWOtpCopyCodeButton',
      responses: {
        '200': {
          description:
            'Example response / Example response / Example response / Example response / Example response / Example response / Example response / Example response / Create Flow Template Message by Name / Create Flow Template Message by Flow JSON / Create Flow Template Message by ID',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    category: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['AUTHENTICATION'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1473688840035974'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['APPROVED'] }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Create Flow Template Message by Flow JSON': {
                  value: { category: 'MARKETING', id: 'template-1', status: 'PENDING' },
                },
                'Create Flow Template Message by ID': {
                  value: { category: 'MARKETING', id: 'template-1', status: 'PENDING' },
                },
                'Create Flow Template Message by Name': {
                  value: { category: 'MARKETING', id: 'template-1', status: 'PENDING' },
                },
                'Example response': {
                  value: { category: 'UTILITY', id: '1689556908129832', status: 'PENDING' },
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      flow_action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['navigate'] }),
                      ),
                      flow_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['{{Flow-ID}}'] }),
                      ),
                      navigate_screen: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['<SCREEN_ID>'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Check out this offer!'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['FLOW'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          flow_action: 'navigate',
                          flow_id: '{{Flow-ID}}',
                          navigate_screen: '<SCREEN_ID>',
                          text: 'Check out this offer!',
                          type: 'FLOW',
                        },
                      ],
                    ],
                  }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Check out this new offer'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['body'] })),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { text: 'Check out this new offer', type: 'body' },
                  {
                    buttons: [
                      {
                        flow_action: 'navigate',
                        flow_id: '{{Flow-ID}}',
                        navigate_screen: '<SCREEN_ID>',
                        text: 'Check out this offer!',
                        type: 'FLOW',
                      },
                    ],
                    type: 'BUTTONS',
                  },
                ],
              ],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    describeRoute({
      tags: ['Templates'],
      summary: 'Delete template by name',
      description:
        '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
      operationId: 'deleteTemplateByName',
      responses: {
        '200': {
          description: 'Example response / Example response',
          headers: {
            'Access-Control-Allow-Origin': {
              $ref: '#/components/headers/Access-Control-Allow-Origin',
            },
            'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
            'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
            Connection: { $ref: '#/components/headers/Connection' },
            'Content-Length': { $ref: '#/components/headers/Content-Length' },
            Date: { $ref: '#/components/headers/Date' },
            Expires: { $ref: '#/components/headers/Expires' },
            Pragma: { $ref: '#/components/headers/Pragma' },
            'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
            Vary: { $ref: '#/components/headers/Vary' },
            'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
            'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
            'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
            'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
            'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
            'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              examples: { 'Example response': { value: { success: true } } },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
          hsm_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<HSM_ID>'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    describeRoute({
      summary: 'Get WhatsApp Business Account Activities',
      description:
        'Retrieve activity logs and audit trails for a WhatsApp Business Account.\nThis endpoint returns a chronological list of activities performed on the account,\nincluding administrative actions, configuration changes, and operational events.\n\n**Use Cases:**\n- Monitor account configuration changes and administrative actions\n- Generate compliance and audit reports for regulatory requirements\n- Track user activities and permission modifications\n- Investigate security incidents and unauthorized access attempts\n- Monitor API usage patterns and operational events\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nActivity data can be cached for short periods, but recent activities may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountActivities',
      tags: ['WhatsApp Business Account Activities'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Account activities',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivityListSchema)),
              examples: {
                recent_activities: {
                  summary: 'Recent account activities',
                  value: {
                    data: [
                      {
                        id: '1234567890123456',
                        activity_type: 'PHONE_NUMBER_VERIFIED',
                        timestamp: '2023-10-15T14:30:00Z',
                        actor_type: 'USER',
                        actor_id: '9876543210987654',
                        actor_name: 'John Smith',
                        description: 'Phone number +1234567890 was successfully verified',
                        details: { phone_number: '+1234567890', verification_method: 'SMS' },
                        ip_address: '192.168.1.100',
                      },
                      {
                        id: '1234567890123457',
                        activity_type: 'USER_ADDED',
                        timestamp: '2023-10-15T13:15:00Z',
                        actor_type: 'ADMIN',
                        actor_id: '1111222233334444',
                        actor_name: 'Admin User',
                        description: 'New user Jane Doe was added to the account',
                        details: {
                          user_id: '5555666677778888',
                          user_name: 'Jane Doe',
                          role: 'DEVELOPER',
                        },
                      },
                    ],
                    paging: {
                      cursors: { after: 'NDMyNzQyODI3OTQw', before: 'MTAxNTExOTQ1MjAwNzI5NDE=' },
                      next: 'https://graph.facebook.com/v23.0/1234567890123456/activities?limit=25&after=NDMyNzQyODI3OTQw',
                    },
                  },
                },
                filtered_activities: {
                  summary: 'Filtered activities by type',
                  value: {
                    data: [
                      {
                        id: '1234567890123458',
                        activity_type: 'TEMPLATE_CREATED',
                        timestamp: '2023-10-14T16:45:00Z',
                        actor_type: 'USER',
                        actor_id: '9876543210987654',
                        actor_name: 'Marketing Team',
                        description: "New message template 'welcome_message' was created",
                        details: {
                          template_name: 'welcome_message',
                          template_language: 'en_US',
                          template_category: 'MARKETING',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: limit must be between 1 and 100',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access WhatsApp Business Account activities",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested date range is too large. Maximum range is 90 days',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    describeRoute({
      summary: 'Get WhatsApp Business Account Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Account, including its\nconfiguration, status, and settings.\n\n**Use Cases:**\n- Retrieve WhatsApp Business Account configuration and details\n- Monitor account status and verification state\n- Check account ownership and business information\n- Validate account state before messaging operations\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount details can be cached for moderate periods, but verification status may change.\nImplement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountDetails',
      tags: ['WhatsApp Business Account'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Account details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessAccountSchema)),
              examples: {
                verified_account: {
                  summary: 'Verified WhatsApp Business Account with full details',
                  value: {
                    id: '1234567890123456',
                    name: 'My Business WhatsApp Account',
                    timezone_id: '1',
                    message_template_namespace: 'ba30dd89_2ebd_41e4_b805_f2c05ae04cc9',
                    account_review_status: 'APPROVED',
                    business_verification_status: 'VERIFIED',
                    country: 'US',
                    ownership_type: 'SELF_OWNED',
                    primary_business_location: 'US',
                  },
                },
                basic_account: {
                  summary: 'Basic WhatsApp Business Account with minimal details',
                  value: {
                    id: '2345678901234567',
                    name: 'Test Business Account',
                    timezone_id: '1',
                    account_review_status: 'PENDING',
                    business_verification_status: 'UNVERIFIED',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Invalid parameter: whatsapp_business_account_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this account',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    describeRoute({
      summary: 'Update WhatsApp Business Account',
      description:
        'Update configuration and settings for a WhatsApp Business Account.\n\n**Use Cases:**\n- Update WhatsApp Business Account name and configuration\n- Modify account settings and preferences\n- Update business information and verification details\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'updateWhatsAppBusinessAccount',
      tags: ['WhatsApp Business Account'],
      responses: {
        '200': {
          description: 'Successfully updated WhatsApp Business Account',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
              example: { success: true },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: name must be a non-empty string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to modify this WhatsApp Business Account",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to modify this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Account ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Account not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The account cannot be updated at this time',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Updated name for the WhatsApp Business Account',
              jsonSchemaExamples: ['Updated Business Name'],
            }),
          ),
          timezone_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Updated timezone identifier for the WhatsApp Business Account',
              jsonSchemaExamples: ['2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    describeRoute({
      summary: 'Get WhatsApp Business Bot Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Bot, including its prompts,\ncommands, and welcome message configuration.\n\n\n**Use Cases:**\n- Retrieve bot configuration and automated response settings\n- Monitor available bot commands and their descriptions\n- Check welcome message enablement status\n- Validate bot state before implementing automation\n- Audit bot configuration for business compliance\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBot details can be cached for moderate periods, but configuration may change\nwhen bot settings are updated. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessBotDetails',
      tags: ['WhatsApp Business Bot'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Bot details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessBotSchema)),
              examples: {
                full_bot_config: {
                  summary: 'Complete bot configuration with all features',
                  value: {
                    id: '1234567890123456',
                    prompts: [
                      'Welcome to our customer service!',
                      'How can I assist you today?',
                      'Please select from the options below',
                    ],
                    commands: [
                      {
                        command_name: 'help',
                        command_description: 'Display available commands and help information',
                      },
                      { command_name: 'status', command_description: 'Check your order status' },
                      {
                        command_name: 'support',
                        command_description: 'Connect with customer support',
                      },
                    ],
                    enable_welcome_message: true,
                  },
                },
                minimal_bot_config: {
                  summary: 'Basic bot configuration',
                  value: {
                    id: '2345678901234567',
                    prompts: ["Hello! I'm here to help"],
                    commands: [],
                    enable_welcome_message: false,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: waba_bot_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: "Your app doesn't have permission to access this WhatsApp Business Bot",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - Bot ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Bot not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this bot',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-Bot-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    describeRoute({
      summary: 'Get WhatsApp Business Profile Details',
      description:
        'Retrieve comprehensive details about a WhatsApp Business Profile, including business information,\ncontact details, and profile configuration.\n\n\n**Use Cases:**\n- Retrieve business profile information and metadata\n- Verify profile configuration and contact details\n- Check profile status and business information\n- Validate profile state before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nProfile details can be cached for moderate periods, but business information may change\noccasionally. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessProfileDetails',
      tags: ['WhatsApp Business Profiles'],
      responses: {
        '200': {
          description: 'Successfully retrieved WhatsApp Business Profile details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WhatsAppBusinessProfileNodeSchema)),
              examples: {
                complete_profile: {
                  summary: 'Complete business profile with all details',
                  value: {
                    id: '1234567890123456',
                    account_name: 'E-commerce Business Account',
                    description: 'Leading e-commerce platform for quality products',
                    email: 'contact@business-example.com',
                    about: 'Quality products delivered worldwide',
                    address: '123 Business Street, Commerce City, CC 12345',
                    vertical: 'RETAIL',
                    websites: [
                      'https://www.business-example.com',
                      'https://shop.business-example.com',
                    ],
                    profile_picture_url: 'https://pps.whatsapp.net/v/profile-picture-url',
                    messaging_product: 'whatsapp',
                  },
                },
                minimal_profile: {
                  summary: 'Minimal business profile with required fields only',
                  value: { id: '2345678901234567' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    'Invalid parameter: whatsapp_business_profile_id must be a valid numeric string',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to access this WhatsApp Business Profile",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to access this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Profile ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Profile not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The requested fields are not available for this profile',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    describeRoute({
      summary: 'Update WhatsApp Business Profile',
      description:
        'Update the WhatsApp Business Profile information such as business description, email, address,\nand other profile details. This operation corresponds to the GraphWhatsAppBusinessProfilePost functionality.\n\n\n**Use Cases:**\n- Update business profile information and metadata\n- Modify contact details and business description\n- Change business vertical classification\n- Update website URLs and profile picture\n- Maintain current business profile information\n\n\n**Profile Picture Upload:**\nIt is recommended to use the Resumable Upload API to obtain an upload ID, then use this\nupload ID to obtain the picture handle for the `profile_picture_handle` field.\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
      operationId: 'updateWhatsAppBusinessProfile',
      tags: ['WhatsApp Business Profiles'],
      responses: {
        '200': {
          description: 'Successfully updated WhatsApp Business Profile',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateResponseSchema),
              ),
              examples: {
                successful_update: {
                  summary: 'Successful profile update response',
                  value: { id: '1234567890123456', success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid parameters or malformed request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid parameter: messaging_product is required',
                  type: 'OAuthException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Invalid or missing access token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Invalid OAuth access token',
                  type: 'OAuthException',
                  code: 190,
                  error_subcode: 463,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions or access denied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message:
                    "Your app doesn't have permission to update this WhatsApp Business Profile",
                  type: 'OAuthException',
                  code: 200,
                  error_subcode: 1349174,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  error_user_title: 'Permission Denied',
                  error_user_msg: "Your app doesn't have permission to modify this resource",
                },
              },
            },
          },
        },
        '404': {
          description:
            'Not Found - WhatsApp Business Profile ID does not exist or is not accessible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'WhatsApp Business Profile not found',
                  type: 'GraphMethodException',
                  code: 803,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - Request parameters are valid but cannot be processed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'The provided profile picture handle is invalid or expired',
                  type: 'GraphMethodException',
                  code: 100,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'Application request limit reached',
                  type: 'OAuthException',
                  code: 4,
                  error_subcode: 2446079,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - Unexpected server error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GraphAPIErrorSchema)),
              example: {
                error: {
                  message: 'An unexpected error occurred. Please retry your request',
                  type: 'GraphMethodException',
                  code: 2,
                  fbtrace_id: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
                  is_transient: true,
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
