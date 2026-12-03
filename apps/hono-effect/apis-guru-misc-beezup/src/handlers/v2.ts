import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BeezUPCommonChannelColumnIdSchema,
  BeezUPCommonEmailSchema,
  ActivateSubscriptionRequestSchema,
  AddChannelCatalogRequestSchema,
  ChangeCustomColumnExpressionRequestSchema,
  ChangeCustomColumnRequestSchema,
  ChangeEmailRequestSchema,
  ChangeOrderListRequestSchema,
  ChangeOrderRequestSchema,
  ChangePasswordRequestSchema,
  ChangeUserColumnNameRequestSchema,
  ChannelCatalogColumnMappingListSchema,
  ChannelCatalogProductByChannelCatalogRequestSchema,
  ClearMerchantOrderInfoListRequestSchema,
  CompanyInfoSchema,
  ComputeExpressionRequestSchema,
  ConfigureAutoImportIntervalRequestSchema,
  ConfigureAutomaticTransitionRequestSchema,
  ConfigureCatalogColumnCatalogRequestSchema,
  ConfigureCategoryRequestSchema,
  CopyOptimisationRequestSchema,
  CostSettingsSchema,
  CreateContractSchema,
  CreateCustomColumnRequestSchema,
  CreateRuleRequestSchema,
  CreateStoreRequestSchema,
  CreateSubscriptionRequestSchema,
  CreditCardInfoSchema,
  ExclusionFiltersSchema,
  ExportOrderListRequestSchema,
  FriendEmailSchema,
  GeneralSettingsSchema,
  GenerateBatchOrderInvoiceRequestSchema,
  GenerateOrderInvoiceRequestSchema,
  GetChannelCatalogProductInfoListRequestSchema,
  GetImportationProductsReportRequestSchema,
  GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema,
  GetProductsRequestSchema,
  LoginRequestSchema,
  MapBeezUPColumnRequestSchema,
  OfferRequestSchema,
  OptimiseAllRequestSchema,
  OptimiseRequestSchema,
  OrderInvoiceDesignSettingsSchema,
  OrderInvoiceGeneralSettingsSchema,
  OrderListRequestSchema,
  PersonalInfoSchema,
  PreviewOrderInvoiceRequestSchema,
  ProductOverridesSchema,
  ProfilePictureInfoSchema,
  PublishCatalogToMarketplaceRequestSchema,
  RegisterRequestSchema,
  ReportByCategoryRequestSchema,
  ReportByChannelRequestSchema,
  ReportByDayRequestSchema,
  ReportByProductRequestSchema,
  SaveReportFilterRequestSchema,
  SaveStoreAlertsRequestSchema,
  ScheduleAutoImportRequestSchema,
  SetChannelCatalogMarketplaceSettingsRequestSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
  StartManualImportRequestSchema,
  TerminateContractSchema,
  UpdateRuleRequestSchema,
  UpdateStoreRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/public/channels/',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/channels/:countryIsoCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ countryIsoCode: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/public/lov/:listName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/lostpassword',
    sValidator('json', Schema.toStandardSchemaV1(BeezUPCommonEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/public/security/register',
    sValidator('json', Schema.toStandardSchemaV1(RegisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/analytics/', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/analytics/reports/byday',
    sValidator('json', Schema.toStandardSchemaV1(ReportByDayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/analytics/tracking/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/analytics/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/all/:actionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OptimiseAllRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bycategory/:catalogCategoryId/:actionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          catalogCategoryId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        )
          .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
          .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/bychannel/:channelId/:actionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/byproduct/:productId/:actionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        )
          .check(Schema.isBetweenLength(1, 1), Schema.isUnique())
          .annotate({ jsonSchemaExamples: [['a2d38563-50f0-43f1-be2b-b16e7ec4f007']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CopyOptimisationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/optimisations/:actionName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          actionName: Schema.Literals(['reenable', 'disable']),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OptimiseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bycategory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportByCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/bychannel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportByChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byday',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportByDayRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/reports/byproduct',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReportByProductRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SaveReportFilterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/reports/filters/:reportFilterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          reportFilterId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/executions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/analytics/:storeId/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/movedown',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/moveup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/analytics/:storeId/rules/:ruleId/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          ruleId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/clicks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/externalorders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/orders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(5),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/analytics/:storeId/tracking/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/catalogs/', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/beezupColumns', (c) => { throw new Error('Not implemented') })
  .get('/v2/user/catalogs/importations', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/catalogs/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/autoImport',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/resume',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/interval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfigureAutoImportIntervalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/scheduling/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduleAutoImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/autoImport/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/catalogColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/catalogColumns/:columnId/rename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/computeExpression',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ComputeExpressionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/customColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/expression',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeCustomColumnExpressionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/customColumns/:columnId/rename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeUserColumnNameRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/start',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartManualImportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfigureCatalogColumnCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/ignore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/map',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/reattend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/catalogColumns/:columnId/unmap',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/commitColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/configureRemainingCatalogColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeCustomColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/expression',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/map',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MapBeezUPColumnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/customColumns/:columnId/unmap',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(99),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/productSamples/:productSampleIndex/customColumns/:columnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productSampleIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(99),
            ),
          columnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/importations/:executionId/products/list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetImportationProductsReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/importations/:executionId/technicalProgression',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/inputConfiguration',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ sku: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/catalogs/:storeId/products/list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetProductsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/random',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/catalogs/:storeId/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/',
    sValidator('json', Schema.toStandardSchemaV1(AddChannelCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/channelCatalogs/filterOperators', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/user/channelCatalogs/products',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ChannelCatalogProductByChannelCatalogRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/configure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfigureCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/disableMapping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/categories/reenableMapping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/columnMappings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChannelCatalogColumnMappingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/exclusionFilters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExclusionFiltersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/cache/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/exportations/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(25),
              Schema.isLessThanOrEqualTo(100),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/counters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['xlsx', 'csv']) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetChannelCatalogProductInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductOverridesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/overrides/:channelColumnId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          channelColumnId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channelCatalogs/:channelCatalogId/products/:productId/reenable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          productId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/cost',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CostSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/channelCatalogs/:channelCatalogId/settings/general',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GeneralSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/channels/:channelId/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/channels/:channelId/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BeezUPCommonChannelColumnIdSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/activate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.check(
          Schema.isPattern(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changeEmail',
    sValidator('json', Schema.toStandardSchemaV1(ChangeEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/account/changePassword',
    sValidator('json', Schema.toStandardSchemaV1(ChangePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/companyInfo',
    sValidator('json', Schema.toStandardSchemaV1(CompanyInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account/creditCardInfo',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/creditCardInfo',
    sValidator('json', Schema.toStandardSchemaV1(CreditCardInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/personalInfo',
    sValidator('json', Schema.toStandardSchemaV1(PersonalInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/account/profilePictureInfo',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/user/customer/account/profilePictureInfo',
    sValidator('json', Schema.toStandardSchemaV1(ProfilePictureInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/account/resendEmailActivation', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/billingPeriods',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/contracts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/contracts',
    sValidator('json', Schema.toStandardSchemaV1(CreateContractSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/contracts/current/disableAutoRenewal',
    sValidator('json', Schema.toStandardSchemaV1(TerminateContractSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/contracts/current/reenableAutoRenewal', (c) => { throw new Error('Not implemented') })
  .delete('/v2/user/customer/contracts/next', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/friends/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/invoices',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/offers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/offers',
    sValidator('json', Schema.toStandardSchemaV1(OfferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/user/customer/security/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/customer/stores',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores',
    sValidator('json', Schema.toStandardSchemaV1(CreateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/user/customer/stores/:storeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SaveStoreAlertsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/rights',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/customer/stores/:storeId/shares',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FriendEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/customer/stores/:storeId/shares/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          userId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/customer/zendeskToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/legacyTracking/channelCatalogs/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/legacyTracking/channelCatalogs/:channelCatalogId/migrate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/lov/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/lov/:listName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ listName: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          publicationTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'PublishProducts',
                  'PublishOffers',
                  'Unpublish',
                  'PublishRelationshipsEnum',
                  'PublishProductImagesEnum',
                  'PublishInventoryEnum',
                  'PublishPricingEnum',
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/publications/:marketplaceTechnicalCode/:accountId/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublishCatalogToMarketplaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectionPageUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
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
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/channelcatalogs/:channelCatalogId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelCatalogId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SetChannelCatalogMarketplaceSettingsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/automaticTransitions',
    sValidator('json', Schema.toStandardSchemaV1(ConfigureAutomaticTransitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/changeOrders/:changeOrderType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changeOrderType: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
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
    sValidator('json', Schema.toStandardSchemaV1(ChangeOrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/clearMerchantOrderInfos',
    sValidator('json', Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/batches/setMerchantOrderInfos',
    sValidator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/exportations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(25),
              Schema.isLessThanOrEqualTo(100),
            ),
          storeId: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/exportations',
    sValidator('json', Schema.toStandardSchemaV1(ExportOrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/harvest',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/generate',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GenerateBatchOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/getPdfInvoice',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GetOrderInvoicePdfFromHtmlInvoiceUrlRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/design', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/design',
    sValidator('json', Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/settings/design/preview',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderInvoiceDesignSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/invoices/settings/general', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/user/marketplaces/orders/invoices/settings/general',
    sValidator('json', Schema.toStandardSchemaV1(OrderInvoiceGeneralSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/generate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String,
          beezUPOrderUUID: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ userName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GenerateOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/invoices/:marketplaceTechnicalCode/:accountId/:beezUPOrderUUID/preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String,
          beezUPOrderUUID: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreviewOrderInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/full',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/list/light',
    sValidator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/user/marketplaces/orders/subscriptions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/user/marketplaces/orders/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ActivateSubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/deactivate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/subscriptions/:id/reporting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/subscriptions/:id/retry',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/user/marketplaces/orders/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          changeOrderType: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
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
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChangeOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
