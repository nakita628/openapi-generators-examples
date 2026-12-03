import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddonSchema,
  AddonCreateSchema,
  AddonOrderBySchema,
  AddonPaginatedResponseSchema,
  AddonReplaceUpdateSchema,
  AddonStatusSchema,
  AppSchema,
  AppPaginatedResponseSchema,
  AppReplaceUpdateSchema,
  AppTypeSchema,
  BadRequestProblemResponseSchema,
  BillingProfileSchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileCustomerOverrideWithDetailsSchema,
  BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfilePaginatedResponseSchema,
  BillingProfileReplaceUpdateWithWorkflowSchema,
  ClientAppStartResponseSchema,
  ConflictProblemResponseSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCheckoutSessionResultSchema,
  CreateStripeCustomerPortalSessionParamsSchema,
  CurrencySchema,
  CurrencyCodeSchema,
  CustomInvoicingDraftSynchronizedRequestSchema,
  CustomInvoicingFinalizedRequestSchema,
  CustomInvoicingUpdatePaymentStatusRequestSchema,
  CustomerSchema,
  CustomerAccessSchema,
  CustomerAppDataSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerAppDataPaginatedResponseSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerPaginatedResponseSchema,
  CustomerReplaceUpdateSchema,
  CustomerSubscriptionOrderBySchema,
  EntitlementSchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantSchema,
  EntitlementGrantCreateInputSchema,
  EntitlementGrantCreateInputV2Schema,
  EntitlementGrantV2Schema,
  EntitlementOrderBySchema,
  EntitlementTypeSchema,
  EntitlementV2Schema,
  EntitlementV2CreateInputsSchema,
  EntitlementV2PaginatedResponseSchema,
  EntitlementValueSchema,
  EntitlementValueV2Schema,
  FeatureSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  ForbiddenProblemResponseSchema,
  GrantOrderBySchema,
  GrantPaginatedResponseSchema,
  GrantV2PaginatedResponseSchema,
  IngestEventsBodySchema,
  IngestedEventSchema,
  IngestedEventCursorPaginatedResponseSchema,
  InternalServerErrorProblemResponseSchema,
  InvoiceSchema,
  InvoiceExpandSchema,
  InvoiceOrderBySchema,
  InvoicePaginatedResponseSchema,
  InvoicePendingLineCreateInputSchema,
  InvoicePendingLineCreateResponseSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceReplaceUpdateSchema,
  InvoiceSimulationInputSchema,
  InvoiceStatusSchema,
  ListEntitlementsResultSchema,
  ListFeaturesResultSchema,
  MarketplaceInstallRequestPayloadSchema,
  MarketplaceInstallResponseSchema,
  MarketplaceListingSchema,
  MarketplaceListingPaginatedResponseSchema,
  MeterSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryRequestSchema,
  MeterQueryResultSchema,
  MeterUpdateSchema,
  NotFoundProblemResponseSchema,
  NotificationChannelSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationChannelPaginatedResponseSchema,
  NotificationEventSchema,
  NotificationEventOrderBySchema,
  NotificationEventPaginatedResponseSchema,
  NotificationEventResendRequestSchema,
  NotificationRuleSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  NotificationRulePaginatedResponseSchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanSchema,
  PlanAddonSchema,
  PlanAddonCreateSchema,
  PlanAddonOrderBySchema,
  PlanAddonPaginatedResponseSchema,
  PlanAddonReplaceUpdateSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanPaginatedResponseSchema,
  PlanReplaceUpdateSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  PreconditionFailedProblemResponseSchema,
  ProgressSchema,
  ResetEntitlementUsageInputSchema,
  ServiceUnavailableProblemResponseSchema,
  SortOrderSchema,
  StripeAPIKeyInputSchema,
  StripeCustomerAppDataSchema,
  StripeCustomerAppDataBaseSchema,
  StripeCustomerPortalSessionSchema,
  StripeWebhookEventSchema,
  StripeWebhookResponseSchema,
  SubjectSchema,
  SubjectUpsertSchema,
  SubscriptionSchema,
  SubscriptionAddonSchema,
  SubscriptionAddonCreateSchema,
  SubscriptionAddonUpdateSchema,
  SubscriptionBadRequestErrorResponseSchema,
  SubscriptionChangeSchema,
  SubscriptionChangeResponseBodySchema,
  SubscriptionConflictErrorResponseSchema,
  SubscriptionCreateSchema,
  SubscriptionEditSchema,
  SubscriptionExpandedSchema,
  SubscriptionPaginatedResponseSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  UnauthorizedProblemResponseSchema,
  UnexpectedProblemResponseSchema,
  VoidInvoiceActionInputSchema,
  WindowSizeSchema,
  WindowedBalanceHistorySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/v1/addons',
    describeRoute({
      operationId: 'listAddons',
      summary: 'List add-ons',
      description: 'List all add-ons.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddonPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
                minLength: 1,
                maxLength: 64,
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ),
          ),
          status: Type.Optional(Type.Array(AddonStatusSchema)),
          currency: Type.Optional(Type.Array(CurrencyCodeSchema)),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(AddonOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons',
    describeRoute({
      operationId: 'createAddon',
      summary: 'Create an add-on',
      description: 'Create a new add-on.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddonSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator('json', toStandardSchemaV1(AddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/addons/:addonId',
    describeRoute({
      operationId: 'getAddon',
      summary: 'Get add-on',
      description:
        'Get add-on by id or key. The latest published version is returned if latter is used.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddonSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          addonId: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeLatest: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/addons/:addonId',
    describeRoute({
      operationId: 'updateAddon',
      summary: 'Update add-on',
      description: 'Update add-on by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddonSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          addonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddonReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/addons/:addonId',
    describeRoute({
      operationId: 'deleteAddon',
      summary: 'Delete add-on',
      description: 'Soft delete add-on by id.\n\nOnce a add-on is deleted it cannot be undeleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          addonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    describeRoute({
      operationId: 'archiveAddon',
      summary: 'Archive add-on version',
      description: 'Archive a add-on version.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddonSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          addonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    describeRoute({
      operationId: 'publishAddon',
      summary: 'Publish add-on',
      description: 'Publish a add-on version.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddonSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          addonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps',
    describeRoute({
      operationId: 'listApps',
      summary: 'List apps',
      description: 'List apps.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    describeRoute({
      operationId: 'appCustomInvoicingDraftSynchronized',
      summary: 'Submit draft synchronization results',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Custom Invoicing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomInvoicingDraftSynchronizedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    describeRoute({
      operationId: 'appCustomInvoicingIssuingSynchronized',
      summary: 'Submit issuing synchronization results',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Custom Invoicing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomInvoicingFinalizedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    describeRoute({
      operationId: 'appCustomInvoicingUpdatePaymentStatus',
      summary: 'Update payment status',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Custom Invoicing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomInvoicingUpdatePaymentStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/:id',
    describeRoute({
      operationId: 'getApp',
      summary: 'Get app',
      description: 'Get the app.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AppSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id',
    describeRoute({
      operationId: 'updateApp',
      summary: 'Update app',
      description: 'Update an app.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AppSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AppReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apps/:id',
    describeRoute({
      operationId: 'uninstallApp',
      summary: 'Uninstall app',
      description: 'Uninstall an app.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    describeRoute({
      operationId: 'updateStripeAPIKey',
      summary: 'Update Stripe API key',
      description:
        'Update the Stripe API key.\n\n⚠️ __Deprecated__: Use [`PUT /api/v1/apps/{id}`](#tag/apps/put/api/v1/apps/{id}) instead.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Stripe'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StripeAPIKeyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    describeRoute({
      operationId: 'appStripeWebhook',
      summary: 'Stripe webhook',
      description: 'Handle stripe webhooks for apps.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StripeWebhookResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Stripe'],
      security: [{}],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StripeWebhookEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers',
    describeRoute({
      operationId: 'listBillingProfileCustomerOverrides',
      summary: 'List customer overrides',
      description:
        'List customer overrides using the specified filters.\n\nThe response will include the customer override values and the merged billing profile values.\n\nIf the includeAllCustomers is set to true, the list contains all customers. This mode is\nuseful for getting the current effective billing workflow settings for all users regardless\nif they have customer orverrides or not.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  BillingProfileCustomerOverrideWithDetailsPaginatedResponseSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          billingProfile: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          customersWithoutPinnedProfile: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeAllCustomers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          customerId: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          customerName: Type.Optional(Type.String()),
          customerKey: Type.Optional(Type.String()),
          customerPrimaryEmail: Type.Optional(Type.String()),
          expand: Type.Optional(Type.Array(BillingProfileCustomerOverrideExpandSchema)),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(BillingProfileCustomerOverrideOrderBySchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    describeRoute({
      operationId: 'getBillingProfileCustomerOverride',
      summary: 'Get a customer override',
      description:
        "Get a customer override by customer id.\n\nThe response will include the customer override values and the merged billing profile values.\n\nIf the customer override is not found, the default billing profile's values are returned. This behavior\nallows for getting a merged profile regardless of the customer override existence.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(Type.Array(BillingProfileCustomerOverrideExpandSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    describeRoute({
      operationId: 'upsertBillingProfileCustomerOverride',
      summary: 'Create a new or update a customer override',
      description:
        'The customer override can be used to pin a given customer to a billing profile\ndifferent from the default one.\n\nThis can be used to test the effect of different billing profiles before making them\nthe default ones or have different workflow settings for example for enterprise customers.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingProfileCustomerOverrideWithDetailsSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BillingProfileCustomerOverrideCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    describeRoute({
      operationId: 'deleteBillingProfileCustomerOverride',
      summary: 'Delete a customer override',
      description:
        "Delete a customer override by customer id.\n\nThis will remove the customer override and the customer will be subject to the default\nbilling profile's settings again.",
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    describeRoute({
      operationId: 'createPendingInvoiceLine',
      summary: 'Create pending line items',
      description:
        "Create a new pending line item (charge).\n\nThis call is used to create a new pending line item for the customer if required a new\ngathering invoice will be created.\n\nA new invoice will be created if:\n- there is no invoice in gathering state\n- the currency of the line item doesn't match the currency of any invoices in gathering state",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoicePendingLineCreateResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoicePendingLineCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    describeRoute({
      operationId: 'simulateInvoice',
      summary: 'Simulate an invoice for a customer',
      description:
        'Simulate an invoice for a customer.\n\nThis call will simulate an invoice for a customer based on the pending line items.\n\nThe call will return the total amount of the invoice and the line items that will be included in the invoice.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceSimulationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices',
    describeRoute({
      operationId: 'listInvoices',
      summary: 'List invoices',
      description:
        'List invoices based on the specified filters.\n\nThe expand option can be used to include additional information (besides the invoice header and totals)\nin the response. For example by adding the expand=lines option the invoice lines will be included in the response.\n\nGathering invoices will always show the current usage calculated on the fly.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoicePaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          statuses: Type.Optional(Type.Array(InvoiceStatusSchema)),
          extendedStatuses: Type.Optional(Type.Array(Type.String())),
          issuedAfter: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          issuedBefore: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartAfter: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartBefore: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdAfter: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdBefore: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          expand: Type.Optional(Type.Array(InvoiceExpandSchema)),
          customers: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(InvoiceOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/invoice',
    describeRoute({
      operationId: 'invoicePendingLinesAction',
      summary: 'Invoice a customer based on the pending line items',
      description:
        "Create a new invoice from the pending line items.\n\nThis should be only called if for some reason we need to invoice a customer outside of the normal billing cycle.\n\nWhen creating an invoice, the pending line items will be marked as invoiced and the invoice will be created with the total amount of the pending items.\n\nNew pending line items will be created for the period between now() and the next billing cycle's begining date for any metered item.\n\nThe call can return multiple invoices if the pending line items are in different currencies.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InvoiceSchema))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator('json', toStandardSchemaV1(InvoicePendingLinesActionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices/:invoiceId',
    describeRoute({
      operationId: 'getInvoice',
      summary: 'Get an invoice',
      description:
        'Get an invoice by ID.\n\nGathering invoices will always show the current usage calculated on the fly.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(Type.Array(InvoiceExpandSchema, { default: ['lines'] })),
          includeDeletedLines: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    describeRoute({
      operationId: 'updateInvoice',
      summary: 'Update an invoice',
      description: 'Update an invoice\n\nOnly invoices in draft or earlier status can be updated.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    describeRoute({
      operationId: 'deleteInvoice',
      summary: 'Delete an invoice',
      description:
        'Delete an invoice\n\nOnly invoices that are in the draft (or earlier) status can be deleted.\n\nInvoices that are post finalization can only be voided.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    describeRoute({
      operationId: 'advanceInvoiceAction',
      summary: "Advance the invoice's state to the next status",
      description:
        'Advance the invoice\'s state to the next status.\n\nThe call doesn\'t "approve the invoice", it only advances the invoice to the next status if the transition would be automatic.\n\nThe action can be called when the invoice\'s statusDetails\' actions field contain the "advance" action.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    describeRoute({
      operationId: 'approveInvoiceAction',
      summary: 'Send the invoice to the customer',
      description:
        'Approve an invoice and start executing the payment workflow.\n\nThis call instantly sends the invoice to the customer using the configured billing profile app.\n\nThis call is valid in two invoice statuses:\n- `draft`: the invoice will be sent to the customer, the invluce state becomes issued\n- `manual_approval_needed`: the invoice will be sent to the customer, the invoice state becomes issued',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    describeRoute({
      operationId: 'retryInvoiceAction',
      summary: 'Retry advancing the invoice after a failed attempt.',
      description:
        'Retry advancing the invoice after a failed attempt.\n\nThe action can be called when the invoice\'s statusDetails\' actions field contain the "retry" action.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    describeRoute({
      operationId: 'snapshotQuantitiesInvoiceAction',
      summary: 'Snapshot quantities for usage based line items',
      description:
        'Snapshot quantities for usage based line items.\n\nThis call will snapshot the quantities for all usage based line items in the invoice.\n\nThis call is only valid in `draft.waiting_for_collection` status, where the collection period\ncan be skipped using this action.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    describeRoute({
      operationId: 'recalculateInvoiceTaxAction',
      summary: "Recalculate an invoice's tax amounts",
      description:
        "Recalculate an invoice's tax amounts (using the app set in the customer's billing profile)\n\nNote: charges might apply, depending on the tax provider.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    describeRoute({
      operationId: 'voidInvoiceAction',
      summary: 'Void an invoice',
      description:
        'Void an invoice\n\nOnly invoices that have been alread issued can be voided.\n\nVoiding an invoice will mark it as voided, the user can specify how to handle the voided line items.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(VoidInvoiceActionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles',
    describeRoute({
      operationId: 'listBillingProfiles',
      summary: 'List billing profiles',
      description:
        'List all billing profiles matching the specified filters.\n\nThe expand option can be used to include additional information (besides the billing profile)\nin the response. For example by adding the expand=apps option the apps used by the billing profile\nwill be included in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingProfilePaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeArchived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(Type.Array(BillingProfileExpandSchema)),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(BillingProfileOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/profiles',
    describeRoute({
      operationId: 'createBillingProfile',
      summary: 'Create a new billing profile',
      description:
        "Create a new billing profile\n\nBilling profiles are representations of a customer's billing information. Customer overrides\ncan be applied to a billing profile to customize the billing behavior for a specific customer.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillingProfileSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator('json', toStandardSchemaV1(BillingProfileCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles/:id',
    describeRoute({
      operationId: 'getBillingProfile',
      summary: 'Get a billing profile',
      description:
        'Get a billing profile by id.\n\nThe expand option can be used to include additional information (besides the billing profile)\nin the response. For example by adding the expand=apps option the apps used by the billing profile\nwill be included in the response.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillingProfileSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ expand: Type.Optional(Type.Array(BillingProfileExpandSchema)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/profiles/:id',
    describeRoute({
      operationId: 'updateBillingProfile',
      summary: 'Update a billing profile',
      description:
        'Update a billing profile by id.\n\nThe apps field cannot be updated directly, if an app change is desired a new\nprofile should be created.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillingProfileSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BillingProfileReplaceUpdateWithWorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    describeRoute({
      operationId: 'deleteBillingProfile',
      summary: 'Delete a billing profile',
      description:
        'Delete a billing profile by id.\n\nOnly such billing profiles can be deleted that are:\n- not the default one\n- not pinned to any customer using customer overrides\n- only have finalized invoices',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Billing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers',
    describeRoute({
      operationId: 'listCustomers',
      summary: 'List customers',
      description: 'List customers.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(CustomerOrderBySchema),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          key: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          primaryEmail: Type.Optional(Type.String()),
          subject: Type.Optional(Type.String()),
          planKey: Type.Optional(Type.String()),
          expand: Type.Optional(Type.Array(CustomerExpandSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers',
    describeRoute({
      operationId: 'createCustomer',
      summary: 'Create customer',
      description: 'Create a new customer.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator('json', toStandardSchemaV1(CustomerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey',
    describeRoute({
      operationId: 'getCustomer',
      summary: 'Get customer',
      description: 'Get a customer by ID or key.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.Array(CustomerExpandSchema)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    describeRoute({
      operationId: 'updateCustomer',
      summary: 'Update customer',
      description: 'Update a customer by ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CustomerSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator('json', toStandardSchemaV1(CustomerReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    describeRoute({
      operationId: 'deleteCustomer',
      summary: 'Delete customer',
      description: 'Delete a customer by ID.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    describeRoute({
      operationId: 'getCustomerAccess',
      summary: 'Get customer access',
      description: 'Get the overall access of a customer.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomerAccessSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    describeRoute({
      operationId: 'listCustomerAppData',
      summary: 'List customer app data',
      description: 'List customers app data.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerAppDataPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(AppTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    describeRoute({
      operationId: 'upsertCustomerAppData',
      summary: 'Upsert customer app data',
      description: 'Upsert customer app data.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomerAppDataSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator('json', toStandardSchemaV1(Type.Array(CustomerAppDataCreateOrUpdateItemSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    describeRoute({
      operationId: 'deleteCustomerAppData',
      summary: 'Delete customer app data',
      description: 'Delete customer app data.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          appId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    describeRoute({
      operationId: 'getCustomerEntitlementValue',
      summary: 'Get customer entitlement value',
      description:
        'Checks customer access to a given feature (by key). All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementValueSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          featureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    describeRoute({
      operationId: 'getCustomerStripeAppData',
      summary: 'Get customer stripe app data',
      description:
        'Get stripe app data for a customer.\nOnly returns data if the customer billing profile is linked to a stripe app.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StripeCustomerAppDataSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    describeRoute({
      operationId: 'upsertCustomerStripeAppData',
      summary: 'Upsert customer stripe app data',
      description:
        'Upsert stripe app data for a customer.\nOnly updates data if the customer billing profile is linked to a stripe app.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StripeCustomerAppDataSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator('json', toStandardSchemaV1(StripeCustomerAppDataBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    describeRoute({
      operationId: 'createCustomerStripePortalSession',
      summary: 'Create Stripe customer portal session',
      description:
        'Create Stripe customer portal session.\nOnly returns URL if the customer billing profile is linked to a stripe app and customer.\n\nUseful to redirect the customer to the Stripe customer portal to manage their payment methods,\nchange their billing address and access their invoice history.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StripeCustomerPortalSessionSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers', 'Apps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator('json', toStandardSchemaV1(CreateStripeCustomerPortalSessionParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    describeRoute({
      operationId: 'listCustomerSubscriptions',
      summary: 'List customer subscriptions',
      description: 'Lists all subscriptions for a customer.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Array(SubscriptionStatusSchema)),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(CustomerSubscriptionOrderBySchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/debug/metrics',
    describeRoute({
      operationId: 'getDebugMetrics',
      summary: 'Get event metrics',
      description:
        'Returns debug metrics (in OpenMetrics format) like the number of ingested events since mindnight UTC.\n\nThe OpenMetrics Counter(s) reset every day at midnight UTC.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Debug'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements',
    describeRoute({
      operationId: 'listEntitlements',
      summary: 'List all entitlements',
      description:
        'List all entitlements for all the subjects and features. This endpoint is intended for administrative purposes only.\nTo fetch the entitlements of a specific subject please use the /api/v1/subjects/{subjectKeyOrID}/entitlements endpoint.\nIf page is provided that takes precedence and the paginated response is returned.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/entitlements`](#tag/entitlements/get/api/v2/entitlements) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListEntitlementsResultSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feature: Type.Optional(Type.Array(Type.String())),
          subject: Type.Optional(Type.Array(Type.String())),
          entitlementType: Type.Optional(Type.Array(EntitlementTypeSchema)),
          excludeInactive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    describeRoute({
      operationId: 'getEntitlementById',
      summary: 'Get entitlement by ID',
      description:
        'Get entitlement by ID.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/entitlements/{entitlementId}`](#tag/entitlements/get/api/v2/entitlements/{entitlementId}) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entitlementId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/events',
    describeRoute({
      operationId: 'listEvents',
      summary: 'List ingested events',
      description:
        'List ingested events within a time range.\n\nIf the from query param is not provided it defaults to last 72 hours.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IngestedEventSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
          ingestedAtFrom: Type.Optional(Type.String({ format: 'date-time' })),
          ingestedAtTo: Type.Optional(Type.String({ format: 'date-time' })),
          id: Type.Optional(Type.String()),
          subject: Type.Optional(Type.String()),
          customerId: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          from: Type.Optional(Type.String({ format: 'date-time' })),
          to: Type.Optional(Type.String({ format: 'date-time' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/events',
    describeRoute({
      operationId: 'ingestEvents',
      description: 'Ingests an event or batch of events following the CloudEvents specification.',
      summary: 'Ingest events',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator('json', toStandardSchemaV1(IngestEventsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/features',
    describeRoute({
      operationId: 'listFeatures',
      summary: 'List features',
      description: 'List features.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListFeaturesResultSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          meterSlug: Type.Optional(Type.Array(Type.String())),
          includeArchived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(FeatureOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/features',
    describeRoute({
      operationId: 'createFeature',
      summary: 'Create feature',
      description:
        "Features are either metered or static. A feature is metered if meterSlug is provided at creation.\nFor metered features you can pass additional filters that will be applied when calculating feature usage, based on the meter's groupBy fields.\nMeters with SUM, COUNT, UNIQUE_COUNT and LATEST aggregations are supported for features.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator('json', toStandardSchemaV1(FeatureCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/features/:featureId',
    describeRoute({
      operationId: 'getFeature',
      summary: 'Get feature',
      description: 'Get a feature by ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FeatureSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ featureId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/features/:featureId',
    describeRoute({
      operationId: 'deleteFeature',
      summary: 'Delete feature',
      description:
        'Archive a feature by ID.\n\nOnce a feature is archived it cannot be unarchived. If a feature is archived, new entitlements cannot be created for it, but archiving the feature does not affect existing entitlements.\nThis means, if you want to create a new feature with the same key, and then create entitlements for it, the previous entitlements have to be deleted first on a per subject basis.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ featureId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/grants',
    describeRoute({
      operationId: 'listGrants',
      summary: 'List grants',
      description:
        'List all grants for all the subjects and entitlements. This endpoint is intended for administrative purposes only.\nTo fetch the grants of a specific entitlement please use the /api/v1/subjects/{subjectKeyOrID}/entitlements/{entitlementOrFeatureID}/grants endpoint.\nIf page is provided that takes precedence and the paginated response is returned.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/grants`](#tag/entitlements/get/api/v2/grants) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Type.Array(EntitlementGrantSchema), GrantPaginatedResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feature: Type.Optional(Type.Array(Type.String())),
          subject: Type.Optional(Type.Array(Type.String())),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/grants/:grantId',
    describeRoute({
      operationId: 'voidGrant',
      summary: 'Void grant',
      description:
        "Voiding a grant means it is no longer valid, it doesn't take part in further balance calculations. Voiding a grant does not retroactively take effect, meaning any usage that has already been attributed to the grant will remain, but future usage cannot be burnt down from the grant.\nFor example, if you have a single grant for your metered entitlement with an initial amount of 100, and so far 60 usage has been metered, the grant (and the entitlement itself) would have a balance of 40. If you then void that grant, balance becomes 0, but the 60 previous usage will not be affected.",
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ grantId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          at: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/info/currencies',
    describeRoute({
      operationId: 'listCurrencies',
      summary: 'List supported currencies',
      description: 'List all supported currencies.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencySchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Lookup Information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/info/progress/:id',
    describeRoute({
      operationId: 'getProgress',
      summary: 'Get progress',
      description: 'Get progress',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProgressSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Lookup Information'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings',
    describeRoute({
      operationId: 'listMarketplaceListings',
      summary: 'List available apps',
      description: 'List available apps of the app marketplace.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketplaceListingPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    describeRoute({
      operationId: 'getMarketplaceListing',
      summary: 'Get app details by type',
      description: 'Get a marketplace listing by type.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MarketplaceListingSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: AppTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    describeRoute({
      operationId: 'marketplaceAppInstall',
      summary: 'Install app',
      description: 'Install an app from the marketplace.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketplaceInstallResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: AppTypeSchema }))),
    validator('json', toStandardSchemaV1(MarketplaceInstallRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    describeRoute({
      operationId: 'marketplaceAppAPIKeyInstall',
      summary: 'Install app via API key',
      description: 'Install an marketplace app via API Key.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarketplaceInstallResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: AppTypeSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            }),
          ),
          createBillingProfile: Type.Optional(
            Type.Boolean({
              description:
                'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
              default: true,
            }),
          ),
          apiKey: Type.String({
            description: 'The API key for the provider.\nFor example, the Stripe API key.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    describeRoute({
      operationId: 'marketplaceOAuth2InstallGetURL',
      summary: 'Get OAuth2 install URL',
      description: 'Install an app via OAuth.\nReturns a URL to start the OAuth 2.0 flow.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClientAppStartResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: AppTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    describeRoute({
      operationId: 'marketplaceOAuth2InstallAuthorize',
      summary: 'Install app via OAuth2',
      description:
        'Authorize OAuth2 code.\nVerifies the OAuth code and exchanges it for a token and refresh token',
      responses: {
        '303': { description: 'Redirection' },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: AppTypeSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(Type.String()),
          code: Type.Optional(Type.String()),
          error: Type.Optional(OAuth2AuthorizationCodeGrantErrorTypeSchema),
          error_description: Type.Optional(Type.String()),
          error_uri: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters',
    describeRoute({
      operationId: 'listMeters',
      summary: 'List meters',
      description: 'List meters.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MeterSchema))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(MeterOrderBySchema),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters',
    describeRoute({
      operationId: 'createMeter',
      summary: 'Create meter',
      description: 'Create a meter.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MeterSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator('json', toStandardSchemaV1(MeterCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    describeRoute({
      operationId: 'getMeter',
      summary: 'Get meter',
      description: 'Get a meter by ID or slug.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MeterSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    describeRoute({
      operationId: 'updateMeter',
      summary: 'Update meter',
      description: 'Update a meter.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MeterSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MeterUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    describeRoute({
      operationId: 'deleteMeter',
      summary: 'Delete meter',
      description: 'Delete a meter.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    describeRoute({
      operationId: 'listMeterGroupByValues',
      summary: 'List meter group by values',
      description: 'List meter group by values.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
          groupByKey: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    describeRoute({
      operationId: 'queryMeter',
      description: 'Query meter for usage.',
      summary: 'Query meter',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MeterQueryResultSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Type.Optional(WindowSizeSchema),
          windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
          subject: Type.Optional(Type.Array(Type.String())),
          filterCustomerId: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
          filterGroupBy: Type.Optional(Type.Record(Type.String(), Type.String())),
          groupBy: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    describeRoute({
      operationId: 'queryMeterPost',
      summary: 'Query meter',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MeterQueryResultSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MeterQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    describeRoute({
      operationId: 'listMeterSubjects',
      summary: 'List meter subjects',
      description: 'List subjects for a meter.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Meters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterIdOrSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels',
    describeRoute({
      operationId: 'listNotificationChannels',
      summary: 'List notification channels',
      description: 'List all notification channels.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationChannelPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeDisabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(NotificationChannelOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/channels',
    describeRoute({
      operationId: 'createNotificationChannel',
      summary: 'Create a notification channel',
      description: 'Create a new notification channel.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationChannelSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels/:channelId',
    describeRoute({
      operationId: 'getNotificationChannel',
      summary: 'Get notification channel',
      description: 'Get a notification channel by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationChannelSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    describeRoute({
      operationId: 'updateNotificationChannel',
      summary: 'Update a notification channel',
      description: 'Update notification channel.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationChannelSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    describeRoute({
      operationId: 'deleteNotificationChannel',
      summary: 'Delete a notification channel',
      description:
        'Soft delete notification channel by id.\n\nOnce a notification channel is deleted it cannot be undeleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events',
    describeRoute({
      operationId: 'listNotificationEvents',
      summary: 'List notification events',
      description: 'List all notification events.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationEventPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          feature: Type.Optional(Type.Array(Type.String())),
          subject: Type.Optional(Type.Array(Type.String())),
          rule: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          channel: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(NotificationEventOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events/:eventId',
    describeRoute({
      operationId: 'getNotificationEvent',
      summary: 'Get notification event',
      description: 'Get a notification event by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationEventSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    describeRoute({
      operationId: 'resendNotificationEvent',
      summary: 'Re-send notification event',
      responses: {
        '202': {
          description:
            'The request has been accepted for processing, but processing has not yet completed.',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationEventResendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules',
    describeRoute({
      operationId: 'listNotificationRules',
      summary: 'List notification rules',
      description: 'List all notification rules.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationRulePaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeDisabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          feature: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                minLength: 1,
                maxLength: 64,
                description:
                  'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
              }),
            ),
          ),
          channel: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(NotificationRuleOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules',
    describeRoute({
      operationId: 'createNotificationRule',
      summary: 'Create a notification rule',
      description: 'Create a new notification rule.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator('json', toStandardSchemaV1(NotificationRuleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules/:ruleId',
    describeRoute({
      operationId: 'getNotificationRule',
      summary: 'Get notification rule',
      description: 'Get a notification rule by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    describeRoute({
      operationId: 'updateNotificationRule',
      summary: 'Update a notification rule',
      description: 'Update notification rule.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationRuleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    describeRoute({
      operationId: 'deleteNotificationRule',
      summary: 'Delete a notification rule',
      description:
        'Soft delete notification rule by id.\n\nOnce a notification rule is deleted it cannot be undeleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    describeRoute({
      operationId: 'testNotificationRule',
      summary: 'Test notification rule',
      description: 'Test a notification rule by sending a test event with random data.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationEventSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Notifications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans',
    describeRoute({
      operationId: 'listPlans',
      summary: 'List plans',
      description: 'List all plans.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlanPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
                minLength: 1,
                maxLength: 64,
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ),
          ),
          status: Type.Optional(Type.Array(PlanStatusSchema)),
          currency: Type.Optional(Type.Array(CurrencyCodeSchema)),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(PlanOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans',
    describeRoute({
      operationId: 'createPlan',
      summary: 'Create a plan',
      description: 'Create a new plan.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator('json', toStandardSchemaV1(PlanCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    describeRoute({
      operationId: 'nextPlan',
      summary: 'New draft plan',
      description:
        'Create a new draft version from plan.\nIt returns error if there is already a plan in draft or planId does not reference the latest published version.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planIdOrKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId',
    describeRoute({
      operationId: 'getPlan',
      summary: 'Get plan',
      description:
        'Get a plan by id or key. The latest published version is returned if latter is used.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeLatest: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId',
    describeRoute({
      operationId: 'updatePlan',
      summary: 'Update a plan',
      description: 'Update plan by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId',
    describeRoute({
      operationId: 'deletePlan',
      summary: 'Delete plan',
      description: 'Soft delete plan by plan.id.\n\nOnce a plan is deleted it cannot be undeleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons',
    describeRoute({
      operationId: 'listPlanAddons',
      summary: 'List all available add-ons for plan',
      description: 'List all available add-ons for plan.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlanAddonPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
                description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
              }),
            ),
          ),
          key: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
                minLength: 1,
                maxLength: 64,
                description: 'A key is a unique string that is used to identify a resource.',
              }),
            ),
          ),
          keyVersion: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(PlanAddonOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/addons',
    describeRoute({
      operationId: 'createPlanAddon',
      summary: 'Create new add-on assignment for plan',
      description: 'Create new add-on assignment for plan.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlanAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanAddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    describeRoute({
      operationId: 'getPlanAddon',
      summary: 'Get add-on assignment for plan',
      description: 'Get add-on assignment for plan by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlanAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
          planAddonId: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    describeRoute({
      operationId: 'updatePlanAddon',
      summary: 'Update add-on assignment for plan',
      description: 'Update add-on assignment for plan.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlanAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
          planAddonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlanAddonReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    describeRoute({
      operationId: 'deletePlanAddon',
      summary: 'Delete add-on assignment for plan',
      description:
        'Delete add-on assignment for plan.\n\nOnce a plan is deleted it cannot be undeleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
          planAddonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/archive',
    describeRoute({
      operationId: 'archivePlan',
      summary: 'Archive plan version',
      description: 'Archive a plan version.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/publish',
    describeRoute({
      operationId: 'publishPlan',
      summary: 'Publish plan',
      description: 'Publish a plan version.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlanSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Product Catalog'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          planId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    describeRoute({
      operationId: 'queryPortalMeter',
      description:
        'Query meter for consumer portal. This endpoint is publicly exposable to consumers. Query meter for consumer portal. This endpoint is publicly exposable to consumers.',
      summary: 'Query meter Query meter',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MeterQueryResultSchema)) },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Portal'],
      security: [{ PortalTokenAuth: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          meterSlug: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Type.Optional(WindowSizeSchema),
          windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
          filterCustomerId: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
          filterGroupBy: Type.Optional(Type.Record(Type.String(), Type.String())),
          groupBy: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/tokens',
    describeRoute({
      operationId: 'listPortalTokens',
      summary: 'List consumer portal tokens',
      description: 'List tokens.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortalTokenSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Portal'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/portal/tokens',
    describeRoute({
      operationId: 'createPortalToken',
      summary: 'Create consumer portal token',
      description: 'Create a consumer portal token.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortalTokenSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Portal'],
    }),
    validator('json', toStandardSchemaV1(PortalTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/portal/tokens/invalidate',
    describeRoute({
      operationId: 'invalidatePortalTokens',
      summary: 'Invalidate portal tokens',
      description: 'Invalidates consumer portal tokens by ID or subject.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Portal'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ description: 'Invalidate a portal token by ID.' })),
          subject: Type.Optional(
            Type.String({ description: 'Invalidate all portal tokens for a subject.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/stripe/checkout/sessions',
    describeRoute({
      operationId: 'createStripeCheckoutSession',
      summary: 'Create checkout session',
      description: 'Create checkout session.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateStripeCheckoutSessionResultSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['App: Stripe'],
    }),
    validator('json', toStandardSchemaV1(CreateStripeCheckoutSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects',
    describeRoute({
      operationId: 'listSubjects',
      summary: 'List subjects',
      description:
        'List subjects.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SubjectSchema))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subjects'],
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects',
    describeRoute({
      operationId: 'upsertSubject',
      summary: 'Upsert subject',
      description:
        "Upserts a subject. Creates or updates subject.\n\nIf the subject doesn't exist, it will be created.\nIf the subject exists, it will be partially updated with the provided fields.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SubjectSchema))) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subjects'],
      deprecated: true,
    }),
    validator('json', toStandardSchemaV1(Type.Array(SubjectUpsertSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    describeRoute({
      operationId: 'getSubject',
      summary: 'Get subject',
      description:
        'Get subject by ID or key.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SubjectSchema)) } },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subjects'],
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subjectIdOrKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    describeRoute({
      operationId: 'deleteSubject',
      summary: 'Delete subject',
      description:
        'Delete subject by ID or key.\n\n⚠️ __Deprecated__: Subjects as managable entities are being depracated, use customers with subject key usage attribution instead.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subjects'],
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subjectIdOrKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    describeRoute({
      operationId: 'listSubjectEntitlements',
      summary: 'List subject entitlements',
      description:
        'List all entitlements for a subject. For checking entitlement access, use the /value endpoint instead.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntitlementSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subjectIdOrKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    describeRoute({
      operationId: 'createEntitlement',
      summary: 'Create a subject entitlement',
      description:
        'OpenMeter has three types of entitlements: metered, boolean, and static. The type property determines the type of entitlement. The underlying feature has to be compatible with the entitlement type specified in the request (e.g., a metered entitlement needs a feature associated with a meter).\n\n- Boolean entitlements define static feature access, e.g. "Can use SSO authentication".\n- Static entitlements let you pass along a configuration while granting access, e.g. "Using this feature with X Y settings" (passed in the config).\n- Metered entitlements have many use cases, from setting up usage-based access to implementing complex credit systems.  Example: The customer can use 10000 AI tokens during the usage period of the entitlement.\n\nA given subject can only have one active (non-deleted) entitlement per featureKey. If you try to create a new entitlement for a featureKey that already has an active entitlement, the request will fail with a 409 error.\n\nOnce an entitlement is created you cannot modify it, only delete it.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements) instead.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subjectIdOrKey: Type.String() }))),
    validator('json', toStandardSchemaV1(EntitlementCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    describeRoute({
      operationId: 'listEntitlementGrants',
      summary: 'List subject entitlement grants',
      description:
        'List all grants issued for an entitlement. The entitlement can be defined either by its id or featureKey.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntitlementGrantSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orderBy: Type.Optional(Type.Intersect([GrantOrderBySchema], { default: 'updatedAt' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    describeRoute({
      operationId: 'createGrant',
      summary: 'Create subject entitlement grant',
      description:
        "Grants define a behavior of granting usage for a metered entitlement. They can have complicated recurrence and rollover rules, thanks to which you can define a wide range of access patterns with a single grant, in most cases you don't have to periodically create new grants. You can only issue grants for active metered entitlements.\n\nA grant defines a given amount of usage that can be consumed for the entitlement. The grant is in effect between its effective date and its expiration date. Specifying both is mandatory for new grants.\n\nGrants have a priority setting that determines their order of use. Lower numbers have higher priority, with 0 being the highest priority.\n\nGrants can have a recurrence setting intended to automate the manual reissuing of grants. For example, a daily recurrence is equal to reissuing that same grant every day (ignoring rollover settings).\n\nRollover settings define what happens to the remaining balance of a grant at a reset. Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))\n\nGrants cannot be changed once created, only deleted. This is to ensure that balance is deterministic regardless of when it is queried.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants) instead.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementGrantSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementGrantCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    describeRoute({
      operationId: 'overrideEntitlement',
      summary: 'Override subject entitlement',
      description:
        'Overriding an entitlement creates a new entitlement from the provided inputs and soft deletes the previous entitlement for the provided subject-feature pair. If the previous entitlement is already deleted or otherwise doesnt exist, the override will fail.\n\nThis endpoint is useful for upgrades, downgrades, or other changes to entitlements that require a new entitlement to be created with zero downtime.\n\n⚠️ __Deprecated__: Use [`PUT /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override`](#tag/entitlements/put/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override) instead.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    describeRoute({
      operationId: 'getEntitlementValue',
      summary: 'Get subject entitlement value',
      description:
        'This endpoint should be used for access checks and enforcement. All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.\n\nFor convenience reasons, /value works with both entitlementId and featureKey.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementValueSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    describeRoute({
      operationId: 'getEntitlement',
      summary: 'Get subject entitlement',
      description:
        'Get entitlement by id. For checking entitlement access, use the /value endpoint instead.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    describeRoute({
      operationId: 'deleteEntitlement',
      summary: 'Delete subject entitlement',
      description:
        'Deleting an entitlement revokes access to the associated feature. As a single subject can only have one entitlement per featureKey, when "migrating" features you have to delete the old entitlements as well.\nAs access and status checks can be historical queries, deleting an entitlement populates the deletedAt timestamp. When queried for a time before that, the entitlement is still considered active, you cannot have retroactive changes to access, which is important for, among other things, auditing.\n\n⚠️ __Deprecated__: Use [`DELETE /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}`](#tag/entitlements/delete/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}) instead.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    describeRoute({
      operationId: 'getEntitlementHistory',
      summary: 'Get subject entitlement history',
      description:
        'Returns historical balance and usage data for the entitlement. The queried history can span accross multiple reset events.\n\nBurndownHistory returns a continous history of segments, where the segments are seperated by events that changed either the grant burndown priority or the usage period.\n\nWindowedHistory returns windowed usage data for the period enriched with balance information and the list of grants that were being burnt down in that window.\n\n⚠️ __Deprecated__: Use [`GET /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history`](#tag/entitlements/get/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history) instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WindowedBalanceHistorySchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    describeRoute({
      operationId: 'resetEntitlementUsage',
      summary: 'Reset subject entitlement',
      description:
        'Reset marks the start of a new usage period for the entitlement and initiates grant rollover. At the start of a period usage is zerod out and grants are rolled over based on their rollover settings. It would typically be synced with the subjects billing period to enforce usage based on their subscription.\n\nUsage is automatically reset for metered entitlements based on their usage period, but this endpoint allows to manually reset it at any time. When doing so the period anchor of the entitlement can be changed if needed.\n\n⚠️ __Deprecated__: Use [`POST /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset`](#tag/entitlements/post/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset) instead.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResetEntitlementUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    describeRoute({
      operationId: 'createSubscription',
      summary: 'Create subscription',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator('json', toStandardSchemaV1(SubscriptionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'getSubscription',
      summary: 'Get subscription',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionExpandedSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          at: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'deleteSubscription',
      summary: 'Delete subscription',
      description: 'Deletes a subscription. Only scheduled subscriptions can be deleted.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'editSubscription',
      summary: 'Edit subscription',
      description:
        'Batch processing commands for manipulating running subscriptions.\nThe key format is `/phases/{phaseKey}` or `/phases/{phaseKey}/items/{itemKey}`.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionEditSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    describeRoute({
      operationId: 'listSubscriptionAddons',
      summary: 'List subscription addons',
      description:
        'List all addons of a subscription. In the returned list will match to a set unique by addonId.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionAddonSchema))),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    describeRoute({
      operationId: 'createSubscriptionAddon',
      summary: 'Create subscription addon',
      description:
        'Create a new subscription addon, either providing the key or the id of the addon.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionAddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    describeRoute({
      operationId: 'getSubscriptionAddon',
      summary: 'Get subscription addon',
      description: 'Get a subscription addon by id.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
          subscriptionAddonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    describeRoute({
      operationId: 'updateSubscriptionAddon',
      summary: 'Update subscription addon',
      description:
        'Updates a subscription addon (allows changing the quantity: purchasing more instances or cancelling the current instances)',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionAddonSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
          subscriptionAddonId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionAddonUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    describeRoute({
      operationId: 'cancelSubscription',
      summary: 'Cancel subscription',
      description:
        'Cancels the subscription.\nWill result in a scheduling conflict if there are other subscriptions scheduled to start after the cancellation time.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ timing: Type.Optional(SubscriptionTimingSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    describeRoute({
      operationId: 'changeSubscription',
      summary: 'Change subscription',
      description:
        'Closes a running subscription and starts a new one according to the specification.\nCan be used for upgrades, downgrades, and plan changes.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionChangeResponseBodySchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    describeRoute({
      operationId: 'migrateSubscription',
      summary: 'Migrate subscription',
      description:
        'Migrates a running subscription to a later version of its current plan.\nIf startingPhase is omitted and billingAnchor is omitted or unchanged, the subscription is amended in place.\nUnchanged items retain their service periods. Changed or removed items end at\nthe effective time; replacements and additions start from that time.\nFor in-place migrations, existing addons must be compatible with the target plan version.\nThe phase timeline, billing anchor, and subscription-level billing settings\nare preserved. Both response entries refer to the same subscription:\ncurrent is the before snapshot and next is the amended view.\nProviding startingPhase or a different billingAnchor uses subscription change: the current subscription\nends and a replacement starts at the effective time. This resets the phase timeline\nand can produce billing adjustments. Addons are not transferred to the replacement.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionChangeResponseBodySchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          timing: Type.Optional(
            Type.Intersect([SubscriptionTimingSchema], {
              default: 'immediate',
              description:
                'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
            }),
          ),
          targetVersion: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
            }),
          ),
          startingPhase: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
            }),
          ),
          billingAnchor: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
              examples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    describeRoute({
      operationId: 'restoreSubscription',
      summary: 'Restore subscription',
      description:
        'Restores a canceled subscription.\nAny subscription scheduled to start later will be deleted and this subscription will be continued indefinitely.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
      deprecated: true,
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    describeRoute({
      operationId: 'unscheduleCancelation',
      summary: 'Unschedule cancelation',
      description: 'Cancels the scheduled cancelation.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing). Variants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionBadRequestErrorResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.\nVariants with ErrorExtensions specific to subscriptions.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(SubscriptionConflictErrorResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subscriptionId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    describeRoute({
      operationId: 'listCustomerEntitlementsV2',
      summary: 'List customer entitlements',
      description:
        'List all entitlements for a customer. For checking entitlement access, use the /value endpoint instead.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntitlementV2PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    describeRoute({
      operationId: 'createCustomerEntitlementV2',
      summary: 'Create a customer entitlement',
      description:
        'OpenMeter has three types of entitlements: metered, boolean, and static. The type property determines the type of entitlement. The underlying feature has to be compatible with the entitlement type specified in the request (e.g., a metered entitlement needs a feature associated with a meter).\n\n- Boolean entitlements define static feature access, e.g. "Can use SSO authentication".\n- Static entitlements let you pass along a configuration while granting access, e.g. "Using this feature with X Y settings" (passed in the config).\n- Metered entitlements have many use cases, from setting up usage-based access to implementing complex credit systems.  Example: The customer can use 10000 AI tokens during the usage period of the entitlement.\n\nA given customer can only have one active (non-deleted) entitlement per featureKey. If you try to create a new entitlement for a featureKey that already has an active entitlement, the request will fail with a 409 error.\n\nOnce an entitlement is created you cannot modify it, only delete it.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    validator('json', toStandardSchemaV1(EntitlementV2CreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    describeRoute({
      operationId: 'getCustomerEntitlementV2',
      summary: 'Get customer entitlement',
      description:
        'Get entitlement by feature key. For checking entitlement access, use the /value endpoint instead.\nIf featureKey is used, the entitlement is resolved for the current timestamp.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    describeRoute({
      operationId: 'deleteCustomerEntitlementV2',
      summary: 'Delete customer entitlement',
      description:
        'Deleting an entitlement revokes access to the associated feature. As a single customer can only have one entitlement per featureKey, when "migrating" features you have to delete the old entitlements as well.\nAs access and status checks can be historical queries, deleting an entitlement populates the deletedAt timestamp. When queried for a time before that, the entitlement is still considered active, you cannot have retroactive changes to access, which is important for, among other things, auditing.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    describeRoute({
      operationId: 'listCustomerEntitlementGrantsV2',
      summary: 'List customer entitlement grants',
      description:
        'List all grants issued for an entitlement. The entitlement can be defined either by its id or featureKey.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GrantV2PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    describeRoute({
      operationId: 'createCustomerEntitlementGrantV2',
      summary: 'Create customer entitlement grant',
      description:
        "Grants define a behavior of granting usage for a metered entitlement. They can have complicated recurrence and rollover rules, thanks to which you can define a wide range of access patterns with a single grant, in most cases you don't have to periodically create new grants. You can only issue grants for active metered entitlements.\n\nA grant defines a given amount of usage that can be consumed for the entitlement. The grant is in effect between its effective date and its expiration date. Specifying both is mandatory for new grants.\n\nGrants have a priority setting that determines their order of use. Lower numbers have higher priority, with 0 being the highest priority.\n\nGrants can have a recurrence setting intended to automate the manual reissuing of grants. For example, a daily recurrence is equal to reissuing that same grant every day (ignoring rollover settings).\n\nRollover settings define what happens to the remaining balance of a grant at a reset. Balance_After_Reset = MIN(MaxRolloverAmount, MAX(Balance_Before_Reset, MinRolloverAmount))\n\nGrants cannot be changed once created, only deleted. This is to ensure that balance is deterministic regardless of when it is queried.",
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementGrantV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementGrantCreateInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    describeRoute({
      operationId: 'getCustomerEntitlementHistoryV2',
      summary: 'Get customer entitlement history',
      description:
        'Returns historical balance and usage data for the entitlement. The queried history can span accross multiple reset events.\n\nBurndownHistory returns a continous history of segments, where the segments are seperated by events that changed either the grant burndown priority or the usage period.\n\nWindowedHistory returns windowed usage data for the period enriched with balance information and the list of grants that were being burnt down in that window.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WindowedBalanceHistorySchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    describeRoute({
      operationId: 'overrideCustomerEntitlementV2',
      summary: 'Override customer entitlement',
      description:
        'Overriding an entitlement creates a new entitlement from the provided inputs and soft deletes the previous entitlement for the provided customer-feature pair. If the previous entitlement is already deleted or otherwise doesnt exist, the override will fail.\n\nThis endpoint is useful for upgrades, downgrades, or other changes to entitlements that require a new entitlement to be created with zero downtime.',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'The request could not be completed due to a conflict with the current state of the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ConflictProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementV2CreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/reset',
    describeRoute({
      operationId: 'resetCustomerEntitlementUsageV2',
      summary: 'Reset customer entitlement',
      description:
        'Reset marks the start of a new usage period for the entitlement and initiates grant rollover. At the start of a period usage is zerod out and grants are rolled over based on their rollover settings. It would typically be synced with the customers billing period to enforce usage based on their subscription.\n\nUsage is automatically reset for metered entitlements based on their usage period, but this endpoint allows to manually reset it at any time. When doing so the period anchor of the entitlement can be changed if needed.',
      responses: {
        '204': {
          description:
            'There is no content to send for this request, but the headers may be useful. ',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResetEntitlementUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    describeRoute({
      operationId: 'getCustomerEntitlementValueV2',
      summary: 'Get customer entitlement value',
      description:
        'Checks customer access to a given feature (by key). All entitlement types share the hasAccess property in their value response, but multiple other properties are returned based on the entitlement type.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementValueV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements', 'Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Type.String({
            pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            minLength: 1,
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements',
    describeRoute({
      operationId: 'listEntitlementsV2',
      summary: 'List all entitlements',
      description:
        'List all entitlements for all the customers and features. This endpoint is intended for administrative purposes only.\nTo fetch the entitlements of a specific subject please use the /api/v2/customers/{customerIdOrKey}/entitlements endpoint.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntitlementV2PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feature: Type.Optional(Type.Array(Type.String())),
          customerKeys: Type.Optional(Type.Array(Type.String())),
          customerIds: Type.Optional(Type.Array(Type.String())),
          entitlementType: Type.Optional(Type.Array(EntitlementTypeSchema)),
          excludeInactive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    describeRoute({
      operationId: 'getEntitlementByIdV2',
      summary: 'Get entitlement by ID',
      description: 'Get entitlement by ID.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntitlementV2Schema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '404': {
          description:
            'The origin server did not find a current representation for the target resource or is not willing to disclose that one exists.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotFoundProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entitlementId: Type.String({
            pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
            examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/events',
    describeRoute({
      operationId: 'listEventsV2',
      summary: 'List ingested events',
      description: 'List ingested events with advanced filtering and cursor pagination.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IngestedEventCursorPaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Events'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/grants',
    describeRoute({
      operationId: 'listGrantsV2',
      summary: 'List grants',
      description:
        'List all grants for all the customers and entitlements. This endpoint is intended for administrative purposes only.\nTo fetch the grants of a specific entitlement please use the /api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants endpoint.\nIf page is provided that takes precedence and the paginated response is returned.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GrantV2PaginatedResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to something that is perceived to be a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(BadRequestProblemResponseSchema)),
            },
          },
        },
        '401': {
          description:
            'The request has not been applied because it lacks valid authentication credentials for the target resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedProblemResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The server understood the request but refuses to authorize it.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenProblemResponseSchema)),
            },
          },
        },
        '412': {
          description:
            'One or more conditions given in the request header fields evaluated to false when tested on the server.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(PreconditionFailedProblemResponseSchema)),
            },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorProblemResponseSchema)),
            },
          },
        },
        '503': {
          description:
            'The server is currently unable to handle the request due to a temporary overload or scheduled maintenance, which will likely be alleviated after some delay.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableProblemResponseSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(UnexpectedProblemResponseSchema)),
            },
          },
        },
      },
      tags: ['Entitlements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          feature: Type.Optional(Type.Array(Type.String())),
          customer: Type.Optional(Type.Array(ULIDOrExternalKeySchema)),
          includeDeleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
          orderBy: Type.Optional(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
