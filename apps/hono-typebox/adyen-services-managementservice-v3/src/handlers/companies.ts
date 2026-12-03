import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
        packageName: Type.Optional(Type.String()),
        versionCode: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidApps',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidCertificates',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
        certificateName: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidCertificates',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', CreateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    tbValidator('json', UpdateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    tbValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Type.String(),
        apiCredentialId: Type.String(),
        originId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    tbValidator(
      'param',
      Type.Object({
        companyId: Type.String(),
        apiCredentialId: Type.String(),
        originId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    tbValidator('param', Type.Object({ companyId: Type.String(), apiCredentialId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/billingEntities',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/merchants',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/shippingLocations',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/shippingLocations',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
        status: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions/:actionId',
    tbValidator('param', Type.Object({ companyId: Type.String(), actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalLogos',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('query', Type.Object({ model: Type.String() })),
    tbValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalModels',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        customerOrderReference: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    tbValidator('param', Type.Object({ companyId: Type.String(), orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    tbValidator('param', Type.Object({ companyId: Type.String(), orderId: Type.String() })),
    tbValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    tbValidator('param', Type.Object({ companyId: Type.String(), orderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalProducts',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        country: Type.String(),
        terminalModelId: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalSettings',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/users',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', CreateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users/:userId',
    tbValidator('param', Type.Object({ companyId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/users/:userId',
    tbValidator('param', Type.Object({ companyId: Type.String(), userId: Type.String() })),
    tbValidator('json', UpdateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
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
        pageSize: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', CreateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ companyId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ companyId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    tbValidator('param', Type.Object({ companyId: Type.String(), webhookId: Type.String() })),
    tbValidator('json', UpdateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    tbValidator('param', Type.Object({ companyId: Type.String(), webhookId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    tbValidator('param', Type.Object({ companyId: Type.String(), webhookId: Type.String() })),
    tbValidator('json', TestCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', DonationCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    tbValidator('param', Type.Object({ companyId: Type.String(), accountHolderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        pageNumber: Type.Optional(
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    tbValidator(
      'param',
      Type.Object({ companyId: Type.String(), donationCampaignId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    tbValidator(
      'param',
      Type.Object({ companyId: Type.String(), donationCampaignId: Type.String() }),
    ),
    tbValidator('json', DonationCampaignUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    tbValidator(
      'param',
      Type.Object({
        companyId: Type.String(),
        donationCampaignId: Type.String(),
        status: CampaignStatusTransitionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/clientCertificates',
    tbValidator(
      'param',
      Type.Object({
        companyId: Type.String({
          minLength: 1,
          description: 'The unique identifier of the company account.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/clientCertificates',
    tbValidator(
      'param',
      Type.Object({
        companyId: Type.String({
          minLength: 1,
          description: 'The unique identifier of the company account.',
        }),
      }),
    ),
    tbValidator('json', ClientCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/nonprofits',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        searchTerm: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        goal: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', ListNonprofitsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    tbValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    tbValidator('param', Type.Object({ companyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    tbValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    tbValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id/assets',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets/replace',
    tbValidator('param', Type.Object({ companyId: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('logo'),
          Type.Literal('homeScreen'),
          Type.Literal('idleScreen'),
          Type.Literal('afterPaymentScreen'),
          Type.Literal('shopperEngagementScreen'),
        ]),
        model: Type.Union([
          Type.Literal('All'),
          Type.Literal('SFO1'),
          Type.Literal('M450'),
          Type.Literal('S1F2'),
          Type.Literal('S1E2L'),
          Type.Literal('S1F2L'),
          Type.Literal('S1F4Pro'),
          Type.Literal('S1E4Pro'),
          Type.Literal('S1U2'),
          Type.Literal('S1U2M4'),
          Type.Literal('LDN1'),
          Type.Literal('AMS1'),
          Type.Literal('P630'),
        ]),
      }),
    ),
    tbValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
