import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllowedOriginSchema,
  CreateCompanyApiCredentialRequestSchema,
  CreateCompanyUserRequestSchema,
  CreateCompanyWebhookRequestSchema,
  LogoSchema,
  ShippingLocationSchema,
  TerminalOrderRequestSchema,
  TerminalSettingsSchema,
  TestCompanyWebhookRequestSchema,
  UpdateCompanyApiCredentialRequestSchema,
  UpdateCompanyUserRequestSchema,
  UpdateCompanyWebhookRequestSchema,
  AssetUploadRequestSchema,
  CampaignStatusTransitionSchema,
  ClientCertificateRequestSchema,
  CreateThemeRequestSchema,
  DonationCampaignRequestSchema,
  DonationCampaignUpdateSchema,
  ListNonprofitsRequestSchema,
  ThemeUpdateRequestSchema,
} from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
          packageName: Schema.optionalKey(Schema.String),
          versionCode: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidCertificates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
          certificateName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidCertificates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCompanyApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCompanyApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AllowedOriginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/billingEntities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/merchants',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/shippingLocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/shippingLocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ShippingLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions/:actionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, actionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalModels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerOrderReference: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalProducts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          terminalModelId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCompanyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCompanyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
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
              .check(Schema.isInt32()),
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TestCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DonationCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, accountHolderId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DonationCampaignUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          donationCampaignId: Schema.String,
          status: CampaignStatusTransitionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The unique identifier of the company account.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The unique identifier of the company account.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientCertificateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/nonprofits',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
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
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          goal: Schema.optionalKey(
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
    sValidator('json', Schema.toStandardSchemaV1(ListNonprofitsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ThemeUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
