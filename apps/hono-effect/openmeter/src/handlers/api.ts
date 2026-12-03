import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddonCreateSchema,
  AddonOrderBySchema,
  AddonReplaceUpdateSchema,
  AddonStatusSchema,
  AppReplaceUpdateSchema,
  AppTypeSchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfileReplaceUpdateWithWorkflowSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCustomerPortalSessionParamsSchema,
  CurrencyCodeSchema,
  CustomInvoicingDraftSynchronizedRequestSchema,
  CustomInvoicingFinalizedRequestSchema,
  CustomInvoicingUpdatePaymentStatusRequestSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerReplaceUpdateSchema,
  CustomerSubscriptionOrderBySchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantCreateInputSchema,
  EntitlementGrantCreateInputV2Schema,
  EntitlementOrderBySchema,
  EntitlementTypeSchema,
  EntitlementV2CreateInputsSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  GrantOrderBySchema,
  IngestEventsBodySchema,
  InvoiceExpandSchema,
  InvoiceOrderBySchema,
  InvoicePendingLineCreateInputSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceReplaceUpdateSchema,
  InvoiceSimulationInputSchema,
  InvoiceStatusSchema,
  MarketplaceInstallRequestPayloadSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryRequestSchema,
  MeterUpdateSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationEventOrderBySchema,
  NotificationEventResendRequestSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonCreateSchema,
  PlanAddonOrderBySchema,
  PlanAddonReplaceUpdateSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanReplaceUpdateSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  ResetEntitlementUsageInputSchema,
  SortOrderSchema,
  StripeAPIKeyInputSchema,
  StripeCustomerAppDataBaseSchema,
  StripeWebhookEventSchema,
  SubjectUpsertSchema,
  SubscriptionAddonCreateSchema,
  SubscriptionAddonUpdateSchema,
  SubscriptionChangeSchema,
  SubscriptionCreateSchema,
  SubscriptionEditSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  VoidInvoiceActionInputSchema,
  WindowSizeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/addons',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({
                    description: 'A key is a unique string that is used to identify a resource.',
                  }),
                ),
              ),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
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
                      .check(Schema.isInt()),
                  ),
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AddonStatusSchema)),
            ),
          ),
          currency: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CurrencyCodeSchema)),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(AddonOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons',
    sValidator('json', Schema.toStandardSchemaV1(AddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeLatest: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddonReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/addons/:addonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomInvoicingDraftSynchronizedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomInvoicingFinalizedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomInvoicingUpdatePaymentStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AppReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StripeAPIKeyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StripeWebhookEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billingProfile: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          customersWithoutPinnedProfile: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeAllCustomers: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          customerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          customerName: Schema.optionalKey(Schema.String),
          customerKey: Schema.optionalKey(Schema.String),
          customerPrimaryEmail: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
            ),
          ),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(BillingProfileCustomerOverrideOrderBySchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BillingProfileCustomerOverrideExpandSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingProfileCustomerOverrideCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoicePendingLineCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceSimulationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(InvoiceStatusSchema)),
            ),
          ),
          extendedStatuses: Schema.optionalKey(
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
          issuedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          issuedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          periodStartBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(InvoiceExpandSchema)),
            ),
          ),
          customers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          includeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(InvoiceOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/invoice',
    sValidator('json', Schema.toStandardSchemaV1(InvoicePendingLinesActionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(InvoiceExpandSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['lines']))),
          includeDeletedLines: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VoidInvoiceActionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeArchived: Schema.String.check(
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
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BillingProfileExpandSchema)),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(BillingProfileOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/profiles',
    sValidator('json', Schema.toStandardSchemaV1(BillingProfileCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(BillingProfileExpandSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingProfileReplaceUpdateWithWorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(CustomerOrderBySchema),
          includeDeleted: Schema.String.check(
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
          key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          primaryEmail: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          planKey: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers',
    sValidator('json', Schema.toStandardSchemaV1(CustomerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CustomerExpandSchema)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          type: Schema.optionalKey(AppTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(CustomerAppDataCreateOrUpdateItemSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          appId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          featureKey: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StripeCustomerAppDataBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateStripeCustomerPortalSessionParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubscriptionStatusSchema)),
            ),
          ),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(CustomerSubscriptionOrderBySchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/debug/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/entitlements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(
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
          subject: Schema.optionalKey(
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
          entitlementType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EntitlementTypeSchema)),
            ),
          ),
          excludeInactive: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          ingestedAtFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ingestedAtTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          customerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/events',
    sValidator('json', Schema.toStandardSchemaV1(IngestEventsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/features',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSlug: Schema.optionalKey(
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
          includeArchived: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(FeatureOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/features',
    sValidator('json', Schema.toStandardSchemaV1(FeatureCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/features/:featureId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/features/:featureId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/grants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(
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
          subject: Schema.optionalKey(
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
          includeDeleted: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/grants/:grantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info/currencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/info/progress/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(MarketplaceInstallRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
            }),
          ),
          createBillingProfile: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
          }),
          apiKey: Schema.String.annotate({
            description: 'The API key for the provider.\nFor example, the Stripe API key.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: AppTypeSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(OAuth2AuthorizationCodeGrantErrorTypeSchema),
          error_description: Schema.optionalKey(Schema.String),
          error_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(MeterOrderBySchema),
          includeDeleted: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters',
    sValidator('json', Schema.toStandardSchemaV1(MeterCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MeterUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          groupByKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Schema.optionalKey(WindowSizeSchema),
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
          subject: Schema.optionalKey(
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
          filterCustomerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          groupBy: Schema.optionalKey(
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
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MeterQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterIdOrSlug: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          includeDisabled: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationChannelOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/channels',
    sValidator('json', Schema.toStandardSchemaV1(NotificationChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          feature: Schema.optionalKey(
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
          subject: Schema.optionalKey(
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
          rule: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          channel: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationEventOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events/:eventId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationEventResendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          includeDisabled: Schema.String.check(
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
          feature: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(
                      /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
                    ),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({
                    description:
                      'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
                  }),
                ),
              ),
            ),
          ),
          channel: Schema.optionalKey(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(NotificationRuleOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules',
    sValidator('json', Schema.toStandardSchemaV1(NotificationRuleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationRuleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({
                    description: 'A key is a unique string that is used to identify a resource.',
                  }),
                ),
              ),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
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
                      .check(Schema.isInt()),
                  ),
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PlanStatusSchema)),
            ),
          ),
          currency: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CurrencyCodeSchema)),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(PlanOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/plans', sValidator('json', Schema.toStandardSchemaV1(PlanCreateSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planIdOrKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeLatest: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
                  ).annotate({
                    description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
                    jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
                  }),
                ),
              ),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 64, {
                      expected: 'a string of at most 64 characters',
                    }),
                  ).annotate({
                    description: 'A key is a unique string that is used to identify a resource.',
                  }),
                ),
              ),
            ),
          ),
          keyVersion: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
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
                      .check(Schema.isInt()),
                  ),
                ),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(PlanAddonOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/addons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanAddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          planAddonId: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          planAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanAddonReplaceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          planAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meterSlug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9]+(?:_[a-z0-9]+)*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: Schema.optionalKey(WindowSizeSchema),
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
          filterCustomerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          filterGroupBy: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          groupBy: Schema.optionalKey(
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
    '/api/v1/portal/tokens',
    sValidator(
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/portal/tokens',
    sValidator('json', Schema.toStandardSchemaV1(PortalTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/portal/tokens/invalidate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Invalidate a portal token by ID.' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'Invalidate all portal tokens for a subject.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/stripe/checkout/sessions',
    sValidator('json', Schema.toStandardSchemaV1(CreateStripeCheckoutSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/subjects', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/subjects',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SubjectUpsertSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subjectIdOrKey: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          orderBy: GrantOrderBySchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updatedAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementGrantCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementCreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementIdOrFeatureKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subjectIdOrKey: Schema.String, entitlementId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetEntitlementUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionEditSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionAddonCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          subscriptionAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
          subscriptionAddonId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionAddonUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timing: Schema.optionalKey(
            SubscriptionTimingSchema.annotate({
              description: 'If not provided the subscription is canceled immediately.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timing: SubscriptionTimingSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('immediate')),
          ).annotate({
            description:
              'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          }),
          targetVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
            }),
          ),
          startingPhase: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
            }),
          ),
          billingAnchor: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
              jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerIdOrKey: ULIDOrExternalKeySchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementV2CreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDeleted: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementGrantCreateInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
          windowSize: WindowSizeSchema,
          windowTimeZone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('UTC'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementV2CreateInputsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetEntitlementUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerIdOrKey: ULIDOrExternalKeySchema,
          entitlementIdOrFeatureKey: Schema.String.check(
            Schema.isPattern(
              /^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-01-01T01:01:01.001Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(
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
          customerKeys: Schema.optionalKey(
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
          customerIds: Schema.optionalKey(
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
          entitlementType: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EntitlementTypeSchema)),
            ),
          ),
          excludeInactive: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(EntitlementOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String.check(
            Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
          ).annotate({ jsonSchemaExamples: ['01G65Z755AFWAKHE12NY0CQ9FH'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          clientId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/grants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.optionalKey(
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
          customer: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ULIDOrExternalKeySchema)),
            ),
          ),
          includeDeleted: Schema.String.check(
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
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: SortOrderSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('ASC'))),
          orderBy: Schema.optionalKey(GrantOrderBySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
