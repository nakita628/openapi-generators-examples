import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/companies/:companyId', sValidator('param', v.object({ companyId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/companies/:companyId/androidApps',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          packageName: v.string(),
          versionCode: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidApps',
    sValidator('param', v.object({ companyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidApps/:id',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/androidApps/:id',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/androidCertificates',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          certificateName: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/androidCertificates',
    sValidator('param', v.object({ companyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', CreateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/apiCredentials/:apiCredentialId',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    sValidator('json', UpdateCompanyApiCredentialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    sValidator('json', AllowedOriginSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    sValidator(
      'param',
      v.object({ companyId: v.string(), apiCredentialId: v.string(), originId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    sValidator('param', v.object({ companyId: v.string(), apiCredentialId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/billingEntities',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/merchants',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/shippingLocations',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/shippingLocations',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', ShippingLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalActions/:actionId',
    sValidator('param', v.object({ companyId: v.string(), actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalLogos',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalLogos',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('query', v.object({ model: v.string() })),
    sValidator('json', LogoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalModels',
    sValidator('param', v.object({ companyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          customerOrderReference: v.string(),
          status: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator('param', v.object({ companyId: v.string(), orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalOrders/:orderId',
    sValidator('param', v.object({ companyId: v.string(), orderId: v.string() })),
    sValidator('json', TerminalOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalOrders/:orderId/cancel',
    sValidator('param', v.object({ companyId: v.string(), orderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalProducts',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.object({
        country: v.string(),
        terminalModelId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalSettings',
    sValidator('param', v.object({ companyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalSettings',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', TerminalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/users',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', CreateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/users/:userId',
    sValidator('param', v.object({ companyId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/users/:userId',
    sValidator('param', v.object({ companyId: v.string(), userId: v.string() })),
    sValidator('json', UpdateCompanyUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', CreateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', v.object({ companyId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', v.object({ companyId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/webhooks/:webhookId',
    sValidator('param', v.object({ companyId: v.string(), webhookId: v.string() })),
    sValidator('json', UpdateCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/generateHmac',
    sValidator('param', v.object({ companyId: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/webhooks/:webhookId/test',
    sValidator('param', v.object({ companyId: v.string(), webhookId: v.string() })),
    sValidator('json', TestCompanyWebhookRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', DonationCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    sValidator('param', v.object({ companyId: v.string(), accountHolderId: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.string()),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator('param', v.object({ companyId: v.string(), donationCampaignId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/campaignManagement/:donationCampaignId',
    sValidator('param', v.object({ companyId: v.string(), donationCampaignId: v.string() })),
    sValidator('json', DonationCampaignUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    sValidator(
      'param',
      v.object({
        companyId: v.string(),
        donationCampaignId: v.string(),
        status: CampaignStatusTransitionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique identifier of the company account.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/clientCertificates',
    sValidator(
      'param',
      v.object({
        companyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The unique identifier of the company account.'),
        ),
      }),
    ),
    sValidator('json', ClientCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/nonprofits',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.object({
        searchTerm: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        goal: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('json', ListNonprofitsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator(
      'query',
      v.object({
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes',
    sValidator('param', v.object({ companyId: v.string() })),
    sValidator('json', CreateThemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/unapply',
    sValidator('param', v.object({ companyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/companies/:companyId/terminalThemes/:id',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    sValidator('json', ThemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/apply',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/companies/:companyId/terminalThemes/:id/assets',
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
    sValidator('param', v.object({ companyId: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        type: v.picklist([
          'logo',
          'homeScreen',
          'idleScreen',
          'afterPaymentScreen',
          'shopperEngagementScreen',
        ]),
        model: v.picklist([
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
