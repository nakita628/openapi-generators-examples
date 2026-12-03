import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AndroidAppSchema,
  AndroidAppsResponseSchema,
  AndroidCertificatesResponseSchema,
  BillingEntitiesResponseSchema,
  CompanySchema,
  CompanyApiCredentialSchema,
  CompanyUserSchema,
  CreateCompanyApiCredentialRequestSchema,
  CreateCompanyApiCredentialResponseSchema,
  CreateCompanyUserRequestSchema,
  CreateCompanyUserResponseSchema,
  CreateCompanyWebhookRequestSchema,
  ExternalTerminalActionSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  ListCompanyApiCredentialsResponseSchema,
  ListCompanyResponseSchema,
  ListCompanyUsersResponseSchema,
  ListExternalTerminalActionsResponseSchema,
  ListMerchantResponseSchema,
  ListWebhooksResponseSchema,
  LogoSchema,
  ReprocessAndroidAppResponseSchema,
  RestServiceErrorSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  TerminalModelsResponseSchema,
  TerminalOrderSchema,
  TerminalOrderRequestSchema,
  TerminalOrdersResponseSchema,
  TerminalProductsResponseSchema,
  TerminalSettingsSchema,
  TestCompanyWebhookRequestSchema,
  TestWebhookResponseSchema,
  UpdateCompanyApiCredentialRequestSchema,
  UpdateCompanyUserRequestSchema,
  UpdateCompanyWebhookRequestSchema,
  UploadAndroidAppResponseSchema,
  UploadAndroidCertificateResponseSchema,
  WebhookSchema,
  AssetUploadRequestSchema,
  CampaignStatusTransitionSchema,
  CertificateSearchResponseSchema,
  ClientCertificateRequestSchema,
  ClientCertificateWithChainSchema,
  CreateThemeRequestSchema,
  CreateThemeResponseSchema,
  DefaultErrorResponseEntitySchema,
  DonationCampaignSchema,
  DonationCampaignRequestSchema,
  DonationCampaignUpdateSchema,
  ListDonationCampaignsResponseSchema,
  ListNonprofitsRequestSchema,
  ListNonprofitsResponseSchema,
  ListThemesResponseSchema,
  ThemeAssetSchema,
  ThemeUpdateRequestSchema,
  ThemeWithAssetDetailsSchema,
  UpdateThemeResponseSchema,
} from '../components'

export const companiesHandler = new Hono()
  .get(
    '/companies',
    describeRoute({
      tags: ['Account - company level'],
      summary: 'Get a list of company accounts',
      description:
        'Returns the list of company accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Account read',
      operationId: 'get-companies',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCompanyResponseSchema)),
              examples: { success: { $ref: '#/components/examples/get-companies-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    describeRoute({
      tags: ['Account - company level'],
      summary: 'Get a company account',
      description:
        'Returns the company account specified in the path. Your API credential must have access to the company account. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      operationId: 'get-companies-companyId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanySchema)),
              examples: {
                success: { $ref: '#/components/examples/get-companies-companyId-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps',
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Get a list of Android apps',
      description:
        'Returns a list of the Android apps that are available for the company identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidApps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AndroidAppsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-androidApps-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Upload Android App',
      description:
        'Uploads an Android APK file to Adyen.\nThe maximum APK file size is 200 MB.\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      operationId: 'post-companies-companyId-androidApps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadAndroidAppResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Get Android app',
      description:
        'Returns the details of the Android app identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidApps-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AndroidAppSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Reprocess Android App',
      description:
        'Reuploads the Android app identified in the path. \nTo make this request, your API credential must have this [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      operationId: 'patch-companies-companyId-androidApps-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReprocessAndroidAppResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidCertificates',
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Get a list of Android certificates',
      description:
        'Returns a list of the Android certificates that are available for the company identified in the path.\nTypically, these certificates enable running apps on Android payment terminals. The certificates in the list have been uploaded to Adyen and can be installed or uninstalled on Android terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidCertificates',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AndroidCertificatesResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-androidCertificates-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Android files - company level'],
      summary: 'Upload Android certificate',
      description:
        'Uploads an Android certificate file to Adyen.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-androidCertificates',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadAndroidCertificateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials',
    describeRoute({
      tags: ['API credentials - company level'],
      summary: 'Get a list of API credentials',
      description:
        'Returns the list of [API credentials](https://docs.adyen.com/development-resources/api-credentials) for the company account. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCompanyApiCredentialsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-apiCredentials-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['API credentials - company level'],
      summary: 'Create an API credential.',
      description:
        "Creates an [API credential](https://docs.adyen.com/development-resources/api-credentials) for the company account identified in the path. In the request, you can specify which merchant accounts the new API credential will have access to, as well as its roles and allowed origins.\n\nThe response includes several types of authentication details:\n* [API key](https://docs.adyen.com/development-resources/api-authentication#api-key-authentication): used for API request authentication.\n* [Client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works): public key used for client-side authentication.\n* [Username and password](https://docs.adyen.com/development-resources/api-authentication#using-basic-authentication): used for basic authentication.\n\n> Make sure you store the API key securely in your system. You won't be able to retrieve it later.\n\nIf your API key is lost or compromised, you need to [generate a new API key](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      operationId: 'post-companies-companyId-apiCredentials',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCompanyApiCredentialResponseSchema)),
              examples: {
                'post-company-credential': {
                  $ref: '#/components/examples/post-companies-companyId-apiCredentials-post-company-credential-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCompanyApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    describeRoute({
      tags: ['API credentials - company level'],
      summary: 'Get an API credential',
      description:
        'Returns the [API credential](https://docs.adyen.com/development-resources/api-credentials) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials-apiCredentialId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyApiCredentialSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-apiCredentials-apiCredentialId-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    describeRoute({
      tags: ['API credentials - company level'],
      summary: 'Update an API credential.',
      description:
        "Changes the API credential's roles, merchant account access, or allowed origins. The request has the new values for the fields you want to change. The response contains the full updated API credential, including the new values from the request. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      operationId: 'patch-companies-companyId-apiCredentials-apiCredentialId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompanyApiCredentialSchema)),
              examples: {
                'patch-company-credential': {
                  $ref: '#/components/examples/patch-companies-companyId-apiCredentials-apiCredentialId-patch-company-credential-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCompanyApiCredentialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    describeRoute({
      tags: ['Allowed origins - company level'],
      summary: 'Get a list of allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowedOriginsResponseSchema)),
              examples: {
                'get-allowed-origins': {
                  $ref: '#/components/examples/get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-get-allowed-origins-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    describeRoute({
      tags: ['Allowed origins - company level'],
      summary: 'Create an allowed origin',
      description:
        "Adds a new [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) to the API credential's list of allowed origins.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowedOriginSchema)),
              examples: {
                'add-allowed-origin': {
                  $ref: '#/components/examples/post-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-add-allowed-origin-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AllowedOriginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    describeRoute({
      tags: ['Allowed origins - company level'],
      summary: 'Get an allowed origin',
      description:
        'Returns the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-originId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllowedOriginSchema)),
              examples: {
                'get-allowed-origin': {
                  $ref: '#/components/examples/get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-originId-get-allowed-origin-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    describeRoute({
      tags: ['Allowed origins - company level'],
      summary: 'Delete an allowed origin',
      description:
        'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path. As soon as an allowed origin is removed, we no longer accept client-side requests from that domain.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId:
        'delete-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-originId',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    describeRoute({
      tags: ['API key - company level'],
      summary: 'Generate new API key',
      description:
        'Returns a new API key for the API credential. You can use the new API key a few minutes after generating it. The old API key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-generateApiKey',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateApiKeyResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    describeRoute({
      tags: ['Client key - company level'],
      summary: 'Generate new client key',
      description:
        'Returns a new [client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works) for the API credential identified in the path. You can use the new client key a few minutes after generating it. The old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-generateClientKey',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/billingEntities',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of billing entities',
      description:
        'Returns the billing entities of the company identified in the path and all merchant accounts belonging to the company.\nA billing entity is a legal entity where we charge orders to. An order for terminal products must contain the ID of a billing entity.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-billingEntities',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillingEntitiesResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-billingEntities-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/merchants',
    describeRoute({
      tags: ['Account - company level'],
      summary: 'Get a list of merchant accounts',
      description:
        'Returns the list of merchant accounts under the company account specified in the path. The list only includes merchant accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      operationId: 'get-companies-companyId-merchants',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListMerchantResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-merchants-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of shipping locations',
      description:
        'Returns the shipping locations for the company identified in the path and all merchant accounts belonging to the company.\nA shipping location includes the address where orders can be delivered, and an ID which you need to specify when ordering terminal products.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-shippingLocations',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShippingLocationsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-shippingLocations-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Create a shipping location',
      description:
        'Creates a shipping location for the company identified in the path. A shipping location defines an address where orders can be delivered.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-shippingLocations',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShippingLocationSchema)),
              examples: {
                'create-shipping-location': {
                  $ref: '#/components/examples/post-companies-companyId-shippingLocations-create-shipping-location-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ShippingLocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions',
    describeRoute({
      tags: ['Terminal actions - company level'],
      summary: 'Get a list of terminal actions',
      description:
        "Returns the [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) that have been scheduled for the company identified in the path.The response doesn't include actions that are scheduled by Adyen.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'get-companies-companyId-terminalActions',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListExternalTerminalActionsResponseSchema),
              ),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalActions-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal actions - company level'],
      summary: 'Get terminal action',
      description:
        'Returns the details of the [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) identified in the path.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalActions-actionId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalTerminalActionSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalActions-actionId-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, actionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - company level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the company identified in the path. \n\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalLogos-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    describeRoute({
      tags: ['Terminal settings - company level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo that is configured for a specific payment terminal model at the company identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal). \n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from the Adyen PSP level, specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-companies-companyId-terminalLogos',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LogoSchema)),
              examples: {
                'remove-logo': {
                  $ref: '#/components/examples/patch-companies-companyId-terminalLogos-remove-logo-200',
                },
                'upload-logo': {
                  $ref: '#/components/examples/patch-companies-companyId-terminalLogos-upload-logo-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ model: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalModels',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of terminal models',
      description:
        'Returns a list of payment terminal models that the company identified in the path has access to.\nThe response includes the terminal model ID, which can be used as a query parameter when getting a list of terminals or a list of products for ordering.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalModels',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalModelsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalModels-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of orders',
      description:
        'Returns a lists of terminal products orders for the company identified in the path.\nTo filter the list, use one or more of the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalOrders',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalOrdersResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalOrders-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Create an order',
      description:
        'Creates an order for payment terminal products for the company identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n>Requests to the Management API test endpoint do not create actual orders for test terminals. To order test terminals, you need to [submit a sales order](https://docs.adyen.com/point-of-sale/managing-terminals/order-terminals/#sales-order-steps) in your Customer Area.\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-terminalOrders',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalOrderSchema)),
              examples: {
                'create-order': {
                  $ref: '#/components/examples/post-companies-companyId-terminalOrders-create-order-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get an order',
      description:
        'Returns the details of the terminal products order identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalOrders-orderId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalOrderSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalOrders-orderId-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Update an order',
      description:
        'Updates the terminal products order identified in the path.\nUpdating is only possible while the order has the status **Placed**.\n\nThe request body only needs to contain what you want to change. \nHowever, to update the products in the `items` array, you must provide the entire array. For example, if the array has three items:\n To remove one item, the array must include the remaining two items. Or to add one item, the array must include all four items.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-companies-companyId-terminalOrders-orderId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalOrderSchema)),
              examples: {
                'update-order': {
                  $ref: '#/components/examples/patch-companies-companyId-terminalOrders-orderId-update-order-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TerminalOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Cancel an order',
      description:
        'Cancels the terminal products order identified in the path.\nCancelling is only possible while the order has the status **Placed**.\nTo cancel an order, make a POST call without a request body. The response returns the full order details, but with the status changed to **Cancelled**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-terminalOrders-orderId-cancel',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalOrderSchema)),
              examples: {
                'cancel-order': {
                  $ref: '#/components/examples/post-companies-companyId-terminalOrders-orderId-cancel-cancel-order-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalProducts',
    describeRoute({
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of terminal products',
      description:
        'Returns a country-specific list of payment terminal packages and parts that the company identified in the path has access to.\n \nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalProducts',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalProductsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalProducts-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal settings - company level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-companies-companyId-terminalSettings-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    describeRoute({
      tags: ['Terminal settings - company level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from the Adyen PSP level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'patch-companies-companyId-terminalSettings',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalSettingsSchema)),
              examples: {
                'add-eap-peap-and-psk-wifi-profiles': {
                  $ref: '#/components/examples/patch-companies-companyId-terminalSettings-add-eap-peap-and-psk-wifi-profiles-200',
                },
                'add-eap-tls-wifi-profile': {
                  $ref: '#/components/examples/patch-companies-companyId-terminalSettings-add-eap-tls-wifi-profile-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users',
    describeRoute({
      tags: ['Users - company level'],
      summary: 'Get a list of users',
      description:
        'Returns the list of users for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'get-companies-companyId-users',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCompanyUsersResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Users - company level'],
      summary: 'Create a new user',
      description:
        'Creates the user for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'post-companies-companyId-users',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCompanyUserResponseSchema)),
              examples: {
                'create-user': {
                  $ref: '#/components/examples/post-companies-companyId-users-create-user-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCompanyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users/:userId',
    describeRoute({
      tags: ['Users - company level'],
      summary: 'Get user details',
      description:
        'Returns user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'get-companies-companyId-users-userId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CompanyUserSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/users/:userId',
    describeRoute({
      tags: ['Users - company level'],
      summary: 'Update user details',
      description:
        'Updates user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'patch-companies-companyId-users-userId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CompanyUserSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '409': {
          description:
            'Conflict - the user already has access to an account, account group, or role specified in the request, or the specified username is already in use.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: {
                'user-already-has-account': {
                  $ref: '#/components/examples/patch-companies-companyId-users-userId-user-already-has-account-409',
                },
                'user-already-has-account-group': {
                  $ref: '#/components/examples/patch-companies-companyId-users-userId-user-already-has-account-group-409',
                },
                'user-already-has-role': {
                  $ref: '#/components/examples/patch-companies-companyId-users-userId-user-already-has-role-409',
                },
                'username-already-in-use': {
                  $ref: '#/components/examples/patch-companies-companyId-users-userId-username-already-in-use-409',
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, userId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCompanyUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'List all webhooks',
      description:
        'Lists all webhook configurations for the company account.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      operationId: 'get-companies-companyId-webhooks',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListWebhooksResponseSchema)),
              examples: {
                'get-company-webhooks': {
                  $ref: '#/components/examples/get-companies-companyId-webhooks-get-company-webhooks-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Set up a webhook',
      description:
        'Subscribe to receive webhook notifications about events related to your company account. You can add basic authentication to make sure the data is secure.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)),
              examples: {
                'post-company-webhook': {
                  $ref: '#/components/examples/post-companies-companyId-webhooks-post-company-webhook-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Get a webhook',
      description:
        'Returns the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      operationId: 'get-companies-companyId-webhooks-webhookId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)),
              examples: {
                'get-company-webhook': {
                  $ref: '#/components/examples/get-companies-companyId-webhooks-webhookId-get-company-webhook-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Remove a webhook',
      description:
        'Remove the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'delete-companies-companyId-webhooks-webhookId',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Update a webhook',
      description:
        'Make changes to the configuration of the webhook identified in the path. The request contains the new values you want to have in the webhook configuration. The response contains the full configuration for the webhook, which includes the new values from the request.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'patch-companies-companyId-webhooks-webhookId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)),
              examples: {
                'patch-company-webhook': {
                  $ref: '#/components/examples/patch-companies-companyId-webhooks-webhookId-patch-company-webhook-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Generate an HMAC key',
      description:
        'Returns an [HMAC key](https://en.wikipedia.org/wiki/HMAC) for the webhook identified in the path. This key allows you to check the integrity and the origin of the notifications you receive.By creating an HMAC key, you start receiving [HMAC-signed notifications](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures#enable-hmac-signatures) from Adyen. Find out more about how to [verify HMAC signatures](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks-webhookId-generateHmac',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenerateHmacKeyResponseSchema)),
              examples: {
                'post-company-webhook-generateHmac': {
                  $ref: '#/components/examples/post-companies-companyId-webhooks-webhookId-generateHmac-post-company-webhook-generateHmac-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    describeRoute({
      tags: ['Webhooks - company level'],
      summary: 'Test a webhook',
      description:
        'Sends sample notifications to test if the webhook is set up correctly.\n\nWe send sample notifications for maximum 20 of the merchant accounts that the webhook is configured for. If the webhook is configured for more than 20 merchant accounts, use the `merchantIds` array to specify a subset of the merchant accounts for which to send test notifications.\n\nWe send four test notifications for each event code you choose. They cover success and failure scenarios for the hard-coded currencies EUR and GBP, regardless of the currencies configured in the merchant accounts. For custom notifications, we only send the specified custom notification.\n\nThe response describes the result of the test. The `status` field tells you if the test was successful or not. You can use the other response fields to troubleshoot unsuccessful tests.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks-webhookId-test',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestWebhookResponseSchema)),
              examples: {
                'post-company-webhook-test': {
                  $ref: '#/components/examples/post-companies-companyId-webhooks-webhookId-test-post-company-webhook-test-200',
                },
                'post-company-webhook-test-custom': {
                  $ref: '#/components/examples/post-companies-companyId-webhooks-webhookId-test-post-company-webhook-test-custom-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TestCompanyWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement',
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Create a donation campaign',
      description:
        'Creates a new donation campaign, to give shoppers the option to donate to a nonprofit organization when making a payment. A campaign can be for online payments, in-person payments, or both online and in-person payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'post-companies-companyId-campaignManagement',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DonationCampaignSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DonationCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Get the donation campaigns for an account holder',
      description:
        'Returns a paginated list of donation campaigns associated with the account holder specified in the path. You can filter the list by campaign status.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read\n* Management API—Campaign Management read and write',
      operationId: 'get-companies-companyId-campaignManagement-accountHolders-accountHolderId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListDonationCampaignsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, accountHolderId: Schema.String }),
      ),
    ),
    validator(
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
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Delete a donation campaign',
      description:
        'Removes the donation campaign specified in the path. This request is only allowed if the campaign has the status **inactive**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'delete-companies-companyId-campaignManagement-donationCampaignId',
      responses: {
        '204': {
          description:
            'No Content - the request has been successfully processed, but there is no additional content.',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Update a donation campaign',
      description:
        'Updates the properties of the donation campaign specified in the path. Note the following restrictions: \n\n* You cannot use a PATCH request to update the campaign status. To activate or end a campaign, make a POST request to the `/campaignManagement/{campaignId}/status/{status}` endpoint.\n* You get a validation error if you add account holders that are not compatible with the nonprofit.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'patch-companies-companyId-campaignManagement-donationCampaignId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DonationCampaignSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DonationCampaignUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Activate or end a donation campaign',
      description:
        'Starts or stops the donation campaign specified in the path, by providing a path parameter. \nUse the path parameter **activate** to start an inactive campaign, or **end** to stop an active campaign. Other status transitions are not allowed.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'post-companies-companyId-campaignManagement-donationCampaignId-status-status',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DonationCampaignSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    describeRoute({
      tags: ['Client certificates - company level'],
      summary: 'Retrieve all valid client certificates for this company\n',
      description:
        'Retrieve all previously issued client certificates under this company account which are still valid (neither expired nor revoked).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read\n',
      operationId: 'get-companies-companyId-clientCertificates',
      responses: {
        '200': {
          description: 'OK - All valid client certificates were returned successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CertificateSearchResponseSchema)),
              examples: {
                'search-client-certificates-200': {
                  summary: 'All valid client certificates were returned successfully',
                  description: 'search-client-certificates-200',
                  value: {
                    data: [
                      {
                        caChain: [
                          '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',
                          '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',
                        ],
                        id: 'CC_28C8D8EA0BA0303D793FD392ECF9D09ED865C6E',
                        leaf: 'MIIDBjCCAougAwIBAgIUAoyNjqC6AwPXk/05Ls+dCe2GXG4wCgYIKoZIzj0EAwMwgY8xLDAqBgNVBAMMI0FkeWVuIEV4dGVybmFsIG1UTFMgSXNzdWluZyBDQSBURVNUMREwDwYDVQQLDAhTZWN1cml0eTETMBEGA1UECgwKQWR5ZW4gTi5WLjESMBAGA1UEBwwJQW1zdGVyZGFtMRYwFAYDVQQIDA1Ob29yZC1Ib2xsYW5kMQswCQYDVQQGEwJOTDAeFw0yNjA3MjIyMzI5MzJaFw0yNzA4MjQyMzI5MzFaMIGdMUEwPwYKCZImiZPyLGQBAQwxd3NfMzU2OTUwQENvbXBhbnkuVGVzdENvbXBhbnktQ29tcGFueS5UZXN0Q29tcGFueTE6MDgGA1UEAwwxd3NfMzU2OTUwQENvbXBhbnkuVGVzdENvbXBhbnktQ29tcGFueS5UZXN0Q29tcGFueTEcMBoGA1UECgwTQ29tcGFueS5UZXN0Q29tcGFueTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABHKaJ9C6EnANXGCRimjHIeiTwZzs43TP+QbAQo9Lvoj53GlQg9sgPfZJnpbTqTAvIz9q8vjwHMZJDv/mBp+o+72jgbQwgbEwDAYDVR0TAQH/BAIwADAfBgNVHSMEGDAWgBRJVVwdmjg6yAUViluQJ+hg9EBr5jA8BgNVHREENTAzgjF3c18zNTY5NTBAQ29tcGFueS5UZXN0Q29tcGFueS1Db21wYW55LlRlc3RDb21wYW55MBMGA1UdJQQMMAoGCCsGAQUFBwMCMB0GA1UdDgQWBBRw7SxtVVblB8ftKYbRgSrtPDdXCTAOBgNVHQ8BAf8EBAMCBeAwCgYIKoZIzj0EAwMDaQAwZgIxAM+H5e9Rum6O4y+zny4iIeIdGqevvv1gx2QbayvwTf7cBVbG12nKygnlhS+bo06i3gIxAI77QLZSHLrbTLS9NlYH5CvytIi8g/VtJRqYQQQDbZaWUafkq/aMa/xCxauQ8ATJsA==',
                        serialNumber: '28C8D8EA0BA0303D793FD392ECF9D09ED865C6E',
                        subjectDN:
                          'UID=ws_356950@Company.TestCompany-Company.TestCompany,CN=ws_356950@Company.TestCompany-Company.TestCompany,O=Company.TestCompany',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - The API credential used in the request is invalid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Request rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description:
            'Internal Server Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    describeRoute({
      tags: ['Client certificates - company level'],
      summary: 'Generate a client certificate\n',
      description:
        'Generates a client certificate for secure communication with Adyen using mutual TLS (mTLS). Provide a certificate signing request (CSR). Adyen signs it and returns the client certificate.\n\nThe CSR must be generated by a key pair that meets the following criteria:\n* Key ownership: the CSR must be signed by the associated private key.\n* Key type: RSA with a minimum key size of 2048 bits, or ECC with a minimum key size of 224 bits.\n\nA company account can have a maximum of 10 valid client certificates at a time.\n\nThe subject distinguished name (`subjectDN`) of the issued certificate is constructed by Adyen from the path `companyId` and the request `apiCredential`. The subject in your CSR is not used. The returned `subjectDN` has the format `UID={apiCredential}-Company.{companyId},CN={apiCredential}-Company.{companyId},O=Company.{companyId}`.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read and write\n',
      operationId: 'post-companies-companyId-clientCertificates',
      responses: {
        '201': {
          description: 'Created - Client certificate was generated successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientCertificateWithChainSchema)),
              examples: {
                'enroll-client-certificate-201': {
                  summary: 'Client certificate was generated successfully',
                  description: 'enroll-client-certificate-201',
                  value: {
                    caChain: [
                      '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',
                      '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',
                    ],
                    id: 'CC_28C8D8EA0BA0303D793FD392ECF9D09ED865C6E',
                    leaf: 'MIIDBjCCAougAwIBAgIUAoyNjqC6AwPXk/05Ls+dCe2GXG4wCgYIKoZIzj0EAwMwgY8xLDAqBgNVBAMMI0FkeWVuIEV4dGVybmFsIG1UTFMgSXNzdWluZyBDQSBURVNUMREwDwYDVQQLDAhTZWN1cml0eTETMBEGA1UECgwKQWR5ZW4gTi5WLjESMBAGA1UEBwwJQW1zdGVyZGFtMRYwFAYDVQQIDA1Ob29yZC1Ib2xsYW5kMQswCQYDVQQGEwJOTDAeFw0yNjA3MjIyMzI5MzJaFw0yNzA4MjQyMzI5MzFaMIGdMUEwPwYKCZImiZPyLGQBAQwxd3NfMzU2OTUwQENvbXBhbnkuVGVzdENvbXBhbnktQ29tcGFueS5UZXN0Q29tcGFueTE6MDgGA1UEAwwxd3NfMzU2OTUwQENvbXBhbnkuVGVzdENvbXBhbnktQ29tcGFueS5UZXN0Q29tcGFueTEcMBoGA1UECgwTQ29tcGFueS5UZXN0Q29tcGFueTBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABHKaJ9C6EnANXGCRimjHIeiTwZzs43TP+QbAQo9Lvoj53GlQg9sgPfZJnpbTqTAvIz9q8vjwHMZJDv/mBp+o+72jgbQwgbEwDAYDVR0TAQH/BAIwADAfBgNVHSMEGDAWgBRJVVwdmjg6yAUViluQJ+hg9EBr5jA8BgNVHREENTAzgjF3c18zNTY5NTBAQ29tcGFueS5UZXN0Q29tcGFueS1Db21wYW55LlRlc3RDb21wYW55MBMGA1UdJQQMMAoGCCsGAQUFBwMCMB0GA1UdDgQWBBRw7SxtVVblB8ftKYbRgSrtPDdXCTAOBgNVHQ8BAf8EBAMCBeAwCgYIKoZIzj0EAwMDaQAwZgIxAM+H5e9Rum6O4y+zny4iIeIdGqevvv1gx2QbayvwTf7cBVbG12nKygnlhS+bo06i3gIxAI77QLZSHLrbTLS9NlYH5CvytIi8g/VtJRqYQQQDbZaWUafkq/aMa/xCxauQ8ATJsA==',
                    serialNumber: '28C8D8EA0BA0303D793FD392ECF9D09ED865C6E',
                    subjectDN:
                      'UID=ws_356950@Company.TestCompany-Company.TestCompany,CN=ws_356950@Company.TestCompany-Company.TestCompany,O=Company.TestCompany',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The provided CSR is malformed or of an incorrect format.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - The API credential used in the request is invalid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description:
            'Unprocessable Entity - a request validation error: missing or invalid request fields, a certificate signing request that does not meet our requirements, or the company has reached its limit of 10 client certificates.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Request rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description:
            'Internal Server Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ClientCertificateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/nonprofits',
    describeRoute({
      tags: ['Donation campaigns'],
      summary: 'Get a list of nonprofits',
      description:
        'Returns a list of supported nonprofit organizations to choose from when creating a donation campaign. The list only contains nonprofits that are compatible with all the account holders specified in the request.',
      operationId: 'post-companies-companyId-nonprofits',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListNonprofitsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '503': {
          description:
            'Managing donation campaigns is temporarily not possible for this account. The donations themselves are not affected.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(ListNonprofitsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'List terminal themes',
      description:
        'Returns a paginated list of terminal themes for the company specified in the path and all the associated merchant accounts. The response provides only the metadata of the themes. Assets (images and videos) are not included. To obtain the URLs for the assets of a specific theme, make a GET request to the `/companies/{companyId}/terminalThemes/{id}` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'get-companies-companyId-terminalThemes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListThemesResponseSchema)),
              examples: {
                'list-terminal-themes-200': {
                  summary: 'Themes listed successfully',
                  description: 'list-terminal-themes-200',
                  value: {
                    data: [
                      { id: 'THEM_001ABC', name: 'BrandDark', mode: 'dark' },
                      { id: 'THEM_002DEF', name: 'BrandLight', mode: 'light' },
                    ],
                    hasNextPage: false,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-400': {
                  summary: 'Bad request — invalid pagination parameters',
                  description: 'list-terminal-themes-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'list-terminal-themes-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-403': {
                  summary: 'Forbidden — caller does not own the account',
                  description: 'list-terminal-themes-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the requested account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-404': {
                  summary: 'Not Found — account not found or not accessible',
                  description: 'list-terminal-themes-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Cannot find or cannot access the account',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-422': {
                  summary: 'Unprocessable entity — invalid page or pageSize',
                  description: 'list-terminal-themes-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      {
                        name: 'pageSize',
                        value: '200',
                        message: 'pageSize must be between 1 and 100',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'list-terminal-themes-500': {
                  summary: 'Internal server error',
                  description: 'list-terminal-themes-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator(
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
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Create a terminal theme',
      description:
        'Creates a terminal theme for the company specified in the path, to customize screens shown on Android payment terminals. This request only creates a basic theme with a name and a dark or light mode. We refer to this as the metadata of the theme. \n\nNext steps are to add terminal model-specific assets (images or videos) to the theme, and to apply (activate) the theme. \n\nThe theme name must be unique for the company account; other accounts can have a theme with the same name. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateThemeResponseSchema)),
              examples: {
                'create-terminal-theme-201': {
                  summary: 'Theme was created successfully',
                  description: 'create-terminal-theme-201',
                  value: { id: 'THEM_001ABC', name: 'MyBrandTheme', mode: 'dark' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-400': {
                  summary: 'Bad request — malformed JSON or missing body',
                  description: 'create-terminal-theme-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'create-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-403': {
                  summary: 'Forbidden — caller does not own the account',
                  description: 'create-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the requested account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-404': {
                  summary: 'Not Found — account not found or not accessible',
                  description: 'create-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Cannot find or cannot access the account',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-422': {
                  summary: 'Unprocessable entity — validation failed',
                  description: 'create-terminal-theme-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [{ name: 'name', value: '', message: 'must not be blank' }],
                  },
                },
                'create-terminal-theme-422-duplicate-name': {
                  summary: 'Unprocessable entity — theme name already exists',
                  description: 'create-terminal-theme-422-duplicate-name',
                  value: {
                    type: 'https://docs.adyen.com/errors/conflict',
                    title: 'The request is missing required fields or contains invalid data.',
                    detail: 'A theme with this name already exists for this account',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      {
                        name: 'name',
                        value: 'DuplicatedName',
                        message: 'Theme name already exists',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'create-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'create-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateThemeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the company specified in the path. The terminals under this company will switch to the default Adyen theme. However, if a custom theme is applied at a lower level (merchant account, store, or individual terminal) those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the company, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes-unapply',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-200': {
                  summary: 'Theme unapplied successfully',
                  description: 'unapply-terminal-theme-200',
                  value: { status: 'success' },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'unapply-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-403': {
                  summary: 'Forbidden — caller does not have access to the account',
                  description: 'unapply-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the requested account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-404': {
                  summary: 'Not Found — account not found or not accessible',
                  description: 'unapply-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Cannot find or cannot access the account',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'unapply-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'unapply-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Get a terminal theme',
      description:
        'Returns the details of the terminal theme specified in the path. The response includes the metadata of the theme and the content delivery network (CDN) URLs for all assets that have been added to the theme. \nThe URL for the logo of the theme will lead to the Adyen logo if the theme is not associated with the permission to customize terminal logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'get-companies-companyId-terminalThemes-id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeWithAssetDetailsSchema)),
              examples: {
                'get-terminal-theme-200': {
                  summary: 'Theme retrieved successfully',
                  description: 'get-terminal-theme-200',
                  value: {
                    id: 'THEM_001ABC',
                    name: 'MyBrandTheme',
                    mode: 'dark',
                    assets: [
                      {
                        type: 'homeScreen',
                        model: 'AMS1',
                        url: 'https://cdn.adyen.com/external/TestCompany/themeAssets/abc123.png?token=****************',
                      },
                      {
                        type: 'logo',
                        model: 'All',
                        url: 'https://cdn.adyen.com/external/default/themeAssets/defaultAdyenLogo.svg?token=****************',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'get-terminal-theme-400': {
                  summary: 'Bad request — invalid path parameters',
                  description: 'get-terminal-theme-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'get-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'get-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'get-terminal-theme-403': {
                  summary: 'Forbidden — missing required API role',
                  description: 'get-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail:
                      'Missing required role: Management API - Terminal settings read and write',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'get-terminal-theme-404': {
                  summary: 'Not Found — account or theme not found or not accessible',
                  description: 'get-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'No theme found with the given ID for the specified account',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'get-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'get-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Delete a terminal theme',
      description:
        'Deletes the terminal theme identified in the path. If the theme is currently in use, you must first deactivate it using a call to the `/companies/{companyId}/terminalThemes/unapply` endpoint before you can delete the theme. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'delete-companies-companyId-terminalThemes-id',
      responses: {
        '204': { description: 'No Content - theme deleted' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-401': {
                  summary: 'Unauthorized, missing or invalid credentials',
                  description: 'delete-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-403': {
                  summary: 'Forbidden, caller does not have access to the account',
                  description: 'delete-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the specified account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-404': {
                  summary: 'Not Found, account or theme not found',
                  description: 'delete-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Account not found or not accessible',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-409': {
                  summary: 'Conflict, theme is currently in use',
                  description: 'delete-terminal-theme-409',
                  value: {
                    type: 'https://docs.adyen.com/errors/conflict',
                    title: 'Conflict',
                    status: 409,
                    errorCode: '00_409',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'delete-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Update the metadata of a terminal theme',
      description:
        'Changes the metadata, consisting of the name and dark or light mode, of the terminal theme specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'patch-companies-companyId-terminalThemes-id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateThemeResponseSchema)),
              examples: {
                'update-terminal-theme-200': {
                  summary: 'Theme updated successfully',
                  description: 'update-terminal-theme-200',
                  value: { id: 'THEM_001ABC', name: 'ThemeLive', mode: 'light' },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-400': {
                  summary: 'Bad request — malformed JSON or missing body',
                  description: 'update-terminal-theme-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'update-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-403': {
                  summary: 'Forbidden — caller does not own the account',
                  description: 'update-terminal-theme-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'You do not have access to the requested account',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-404': {
                  summary: 'Not found — theme does not exist or is not accessible',
                  description: 'update-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail:
                      'Cannot find a theme with the given ID for the specified owner and company context',
                    requestId: 'f7a1c89db4f2ca31e82734bc10da9f21',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-422': {
                  summary: 'Unprocessable entity — validation failed or duplicate name',
                  description: 'update-terminal-theme-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      {
                        name: 'name',
                        value: 'ThemeLive',
                        message:
                          'A theme with this name already exists for the same owner and company context.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'update-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'update-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ThemeUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this company, unless a different theme is applied at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes-id-apply',
      responses: {
        '200': { description: 'OK' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'apply-terminal-theme-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-company-403': {
                  summary: 'Forbidden — theme is not owned by this company',
                  description: 'apply-terminal-theme-company-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'Only company-owned themes can be applied at company level',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-404': {
                  summary: 'Not Found — account or theme not found',
                  description: 'apply-terminal-theme-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'Account not found or not accessible',
                    requestId: 'f7a3b2c1d4e5f6a7b8c9d0e1f2a3b4c5',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'apply-terminal-theme-500': {
                  summary: 'Internal server error',
                  description: 'apply-terminal-theme-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Add an asset to a terminal theme',
      description:
        "Adds an image or video (an 'asset') to a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n\nAn asset is used for a specific screen type or screen element, and a specific Android terminal model. You must specify this using the query parameters `type` and `model`. The asset binary itself is uploaded as multipart/form-data with a single file part called `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\n\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** and **M450**, or 10 MB for all other `model` values.\n\nIf the theme already has an asset for the same combination of `type` and `model`, the request fails and you need to upload the new asset using the `/companies/{companyId}/terminalThemes/{id}/assets/replace` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
      operationId: 'post-companies-companyId-terminalThemes-id-assets',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeAssetSchema)),
              examples: {
                'add-terminal-theme-asset-201': {
                  summary: 'Asset added successfully',
                  description: 'add-terminal-theme-asset-201',
                  value: {
                    type: 'homeScreen',
                    model: 'AMS1',
                    url: 'https://cdn.adyen.com/external/TestCompany/themeAssets/abc123.png?token=****************',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-400': {
                  summary: 'Bad request — malformed multipart request',
                  description: 'add-terminal-theme-asset-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'add-terminal-theme-asset-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-403': {
                  summary: 'Forbidden — logo editing not allowed for the theme owner',
                  description: 'add-terminal-theme-asset-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'Logo editing is not allowed for this theme',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-404': {
                  summary: 'Not Found — account or theme not found or not accessible',
                  description: 'add-terminal-theme-asset-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'No theme found with the given ID for the specified account',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-422': {
                  summary: 'Unprocessable entity — validation failed',
                  description: 'add-terminal-theme-asset-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      {
                        name: 'fileSize',
                        value: 'homeScreen for model AMS1',
                        message: 'Maximum allowed: 10MB',
                      },
                    ],
                  },
                },
                'add-terminal-theme-asset-422-duplicate': {
                  summary: 'Unprocessable entity — duplicate asset (type, model)',
                  description: 'add-terminal-theme-asset-422-duplicate',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title:
                      "A 'homeScreen' for model 'AMS1' already exists in this theme. Use the endpoint '/terminalThemes/{id}/assets/replace' to replace it.",
                    status: 422,
                    errorCode: '29_001',
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-429': {
                  summary: 'Too many requests — asset upload rate limit exceeded',
                  description: 'add-terminal-theme-asset-429',
                  value: {
                    type: 'https://docs.adyen.com/errors/too-many-requests',
                    title: 'Too many requests',
                    detail: 'Request rate exceeds configured rate limit',
                    status: 429,
                    errorCode: '429_001',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'add-terminal-theme-asset-500': {
                  summary: 'Internal server error',
                  description: 'add-terminal-theme-asset-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    validator(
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
    validator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id/assets',
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Delete an asset from a terminal theme',
      description:
        'Deletes a single asset from a terminal theme owned by the company specified in the path. To identify the asset you want to remove, you must use the query parameters `type` and `model`.\n\nWhen the `type` is **logo**, deleting the asset is blocked if the theme owner is not allowed to edit logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'delete-companies-companyId-terminalThemes-id-assets',
      responses: {
        '204': { description: 'No Content - asset deleted' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-asset-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'delete-terminal-theme-asset-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-asset-403': {
                  summary: 'Forbidden — logo editing not allowed for the theme owner',
                  description: 'delete-terminal-theme-asset-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'Modifying a logo is not allowed for this theme',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-asset-404': {
                  summary: 'Not Found — account, theme, or asset not found or not accessible',
                  description: 'delete-terminal-theme-asset-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'No asset found with the given type and model for the specified theme',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-asset-422': {
                  summary: 'Unprocessable entity — invalid asset type or model',
                  description: 'delete-terminal-theme-asset-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      { name: 'type', value: 'invalidType', message: 'Invalid asset type' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'delete-terminal-theme-asset-500': {
                  summary: 'Internal server error',
                  description: 'delete-terminal-theme-asset-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    validator(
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
    describeRoute({
      tags: ['Terminal themes - company level'],
      summary: 'Replace a theme asset',
      description:
        "Replaces an existing image or video (an 'asset') of a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\\n\\n\"\nAn asset is used for a specific screen type or screen element, and a specific Android \nterminal model. You must specify this using the query parameters `type` and `model`. \nThe asset binary itself is uploaded as multipart/form-data with a single file part \ncalled `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** \nand **M450**, or 10 MB for all other `model` values.\n\nYou can upload an asset using this endpoint if the theme already has an asset with the specified combination of `type` and `model`. If that is not the case, the request fails and you need to use the endpoint `/companies/{companyId}/terminalThemes/{id}/assets` instead.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
      operationId: 'post-companies-companyId-terminalThemes-id-assets-replace',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThemeAssetSchema)),
              examples: {
                'edit-terminal-theme-asset-200': {
                  summary: 'Asset replaced successfully',
                  description: 'edit-terminal-theme-asset-200',
                  value: {
                    type: 'homeScreen',
                    model: 'AMS1',
                    url: 'https://cdn.adyen.com/external/TestCompany/themeAssets/abc123.png?token=****************',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-400': {
                  summary: 'Bad request — malformed multipart request',
                  description: 'edit-terminal-theme-asset-400',
                  value: {
                    type: 'https://docs.adyen.com/errors/invalid-request',
                    title: 'Bad Request',
                    status: 400,
                    errorCode: '00_400',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-401': {
                  summary: 'Unauthorized — missing or invalid credentials',
                  description: 'edit-terminal-theme-asset-401',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-403': {
                  summary: 'Forbidden — logo editing not allowed for the theme owner',
                  description: 'edit-terminal-theme-asset-403',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    title: 'Forbidden',
                    detail: 'Modifying the logo is not allowed for this theme',
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                    errorCode: '00_403',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-404': {
                  summary: 'Not Found — account or theme not found or not accessible',
                  description: 'edit-terminal-theme-asset-404',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail: 'No theme found with the given ID for the specified account',
                    status: 404,
                    errorCode: '00_404',
                  },
                },
                'edit-terminal-theme-asset-404-asset': {
                  summary: 'Not Found — asset (type, model) does not exist on theme',
                  description: 'edit-terminal-theme-asset-404-asset',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    title: 'Not Found',
                    detail:
                      "No 'homeScreen' for model 'AMS1' exists in this theme. Use the endpoint '/terminalThemes/{id}/assets' to create it.",
                    status: 404,
                    errorCode: '00_404',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-422': {
                  summary: 'Unprocessable entity — validation failed',
                  description: 'edit-terminal-theme-asset-422',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: '22ccfa81a92dcba49c7fc13992412b4a',
                    status: 422,
                    errorCode: '29_001',
                    invalidFields: [
                      {
                        name: 'fileSize',
                        value: 'homeScreen for model AMS1',
                        message: 'Maximum allowed: 10MB',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-429': {
                  summary: 'Too many requests — asset upload rate limit exceeded',
                  description: 'edit-terminal-theme-asset-429',
                  value: {
                    type: 'https://docs.adyen.com/errors/too-many-requests',
                    title: 'Too many requests',
                    detail: 'Request rate exceeds configured rate limit',
                    status: 429,
                    errorCode: '429_001',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': {
              examples: {
                'edit-terminal-theme-asset-500': {
                  summary: 'Internal server error',
                  description: 'edit-terminal-theme-asset-500',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    title: 'Internal Server Error',
                    status: 500,
                    errorCode: '00_500',
                  },
                },
              },
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    ),
    validator(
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
    validator('form', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
