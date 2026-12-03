import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/companies/:companyId', sValidator('param', z.object({ companyId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/companies/:companyId/androidApps',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        packageName: z.string().exactOptional(),
        versionCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidApps',
    sValidator('param', z.object({ companyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidCertificates',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        certificateName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidCertificates',
    sValidator('param', z.object({ companyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', CreateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    sValidator('json', UpdateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    sValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      z.object({ companyId: z.string(), apiCredentialId: z.string(), originId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator('param', z.object({ companyId: z.string(), apiCredentialId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/billingEntities',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/merchants',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/shippingLocations',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/shippingLocations',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions/:actionId',
    sValidator('param', z.object({ companyId: z.string(), actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalLogos',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('query', z.object({ model: z.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalModels',
    sValidator('param', z.object({ companyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        customerOrderReference: z.string().exactOptional(),
        status: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator('param', z.object({ companyId: z.string(), orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator('param', z.object({ companyId: z.string(), orderId: z.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    sValidator('param', z.object({ companyId: z.string(), orderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalProducts',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        country: z.string(),
        terminalModelId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalSettings',
    sValidator('param', z.object({ companyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/users',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', CreateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users/:userId',
    sValidator('param', z.object({ companyId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/users/:userId',
    sValidator('param', z.object({ companyId: z.string(), userId: z.string() })),
    sValidator('json', UpdateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', CreateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', z.object({ companyId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', z.object({ companyId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', z.object({ companyId: z.string(), webhookId: z.string() })),
    sValidator('json', UpdateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    sValidator('param', z.object({ companyId: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    sValidator('param', z.object({ companyId: z.string(), webhookId: z.string() })),
    sValidator('json', TestCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', DonationCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    sValidator('param', z.object({ companyId: z.string(), accountHolderId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator('param', z.object({ companyId: z.string(), donationCampaignId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator('param', z.object({ companyId: z.string(), donationCampaignId: z.string() })),
    sValidator('json', DonationCampaignUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    sValidator(
      'param',
      z.object({
        companyId: z.string(),
        donationCampaignId: z.string(),
        status: CampaignStatusTransitionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      z.object({
        companyId: z
          .string()
          .min(1)
          .meta({ description: 'The unique identifier of the company account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      z.object({
        companyId: z
          .string()
          .min(1)
          .meta({ description: 'The unique identifier of the company account.' }),
      }),
    ),
    sValidator('json', ClientCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/nonprofits',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        searchTerm: z.string().min(1).max(100).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        goal: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ListNonprofitsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(10000),
          )
          .default(1)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes',
    sValidator('param', z.object({ companyId: z.string() })),
    sValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    sValidator('param', z.object({ companyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    sValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id/assets',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets/replace',
    sValidator('param', z.object({ companyId: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: z.enum([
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
    sValidator('form', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
