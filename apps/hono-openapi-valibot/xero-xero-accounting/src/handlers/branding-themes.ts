import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BrandingThemesSchema, PaymentServicesSchema, _400ErrorResponse } from '../components'

export const brandingThemesHandler = new Hono()
  .get(
    '/BrandingThemes',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getBrandingThemes',
      summary: 'Retrieves all the branding themes',
      responses: {
        '200': {
          description: 'Success - return response of type BrandingThemes',
          content: {
            'application/json': {
              schema: resolver(BrandingThemesSchema),
              example: {
                Id: 'd1a1beea-bdfe-4ee4-9dbc-27226a26cd68',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550881711906)/',
                BrandingThemes: [
                  {
                    BrandingThemeID: 'dabc7637-62c1-4941-8a6e-ee44fa5090e7',
                    Name: 'Standard',
                    SortOrder: 0,
                    CreatedDateUTC: '/Date(1464967643813+0000)/',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getBrandingTheme',
      summary: 'Retrieves a specific branding theme using a unique branding theme Id',
      responses: {
        '200': {
          description: 'Success - return response of type BrandingThemes with one BrandingTheme',
          content: {
            'application/json': {
              schema: resolver(BrandingThemesSchema),
              example: {
                Id: 'df671650-cf14-4a7f-b609-4166933719bc',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550881713071)/',
                BrandingThemes: [
                  {
                    BrandingThemeID: 'dabc7637-62c1-4941-8a6e-ee44fa5090e7',
                    Name: 'Standard',
                    SortOrder: 0,
                    CreatedDateUTC: '/Date(1464967643813+0000)/',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BrandingThemeID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    describeRoute({
      security: [{ OAuth2: ['paymentservices'] }],
      tags: ['Accounting'],
      operationId: 'getBrandingThemePaymentServices',
      summary: 'Retrieves the payment services for a specific branding theme',
      responses: {
        '200': {
          description:
            'Success - return response of type PaymentServices array with 0 to N PaymentService',
          content: {
            'application/json': {
              schema: resolver(PaymentServicesSchema),
              example: {
                Id: 'bfd5adbe-0e92-48f0-8c5a-39072f6c4ed3',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551139339419)/',
                PaymentServices: [
                  {
                    PaymentServiceID: '8cc53aa4-ae01-45b9-b06c-69c42eeae61f',
                    PaymentServiceName: 'Buzz Lightyear',
                    PaymentServiceType: 'PayPal',
                  },
                  {
                    PaymentServiceID: 'dede7858-14e3-4a46-bf95-4d4cc491e645',
                    PaymentServiceName: 'ACME Payment',
                    PaymentServiceUrl: 'https://www.payupnow.com/',
                    PaymentServiceType: 'Custom',
                    PayNowText: 'Pay Now',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BrandingThemeID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BrandingThemes/:BrandingThemeID/PaymentServices',
    describeRoute({
      security: [{ OAuth2: ['paymentservices'] }],
      tags: ['Accounting'],
      operationId: 'createBrandingThemePaymentServices',
      summary: 'Creates a new custom payment service for a specific branding theme',
      responses: {
        '200': {
          description:
            'Success - return response of type PaymentServices array with newly created PaymentService',
          content: {
            'application/json': {
              schema: resolver(PaymentServicesSchema),
              example: {
                Id: '918feecb-067a-4ed9-841b-571c04eaada3',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551139338915)/',
                PaymentServices: [
                  {
                    PaymentServiceID: '00000000-0000-0000-0000-000000000000',
                    PaymentServiceName: 'ACME Payments',
                    PaymentServiceUrl: 'https://www.payupnow.com/',
                    PaymentServiceType: 'Custom',
                    PayNowText: 'Pay Now',
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        BrandingThemeID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', PaymentServicesSchema),
    (c) => { throw new Error('Not implemented') },
  )
