import { Elysia } from 'elysia'
import {
  BrandingThemeSchema,
  BrandingThemesSchema,
  ElementSchema,
  ErrorSchema,
  PaymentServiceSchema,
  PaymentServicesSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { BrandingthemesModel } from './model'

export const brandingthemes = new Elysia()
  .model({
    BrandingTheme: BrandingThemeSchema,
    BrandingThemes: BrandingThemesSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    PaymentService: PaymentServiceSchema,
    PaymentServices: PaymentServicesSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/BrandingThemes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BrandingthemesModel.getBrandingThemesHeaders,
    response: { 200: 'BrandingThemes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves all the branding themes',
      operationId: 'getBrandingThemes',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/BrandingThemes/:BrandingThemeID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BrandingthemesModel.getBrandingThemeParams,
    headers: BrandingthemesModel.getBrandingThemeHeaders,
    response: { 200: 'BrandingThemes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific branding theme using a unique branding theme Id',
      operationId: 'getBrandingTheme',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .get('/BrandingThemes/:BrandingThemeID/PaymentServices', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BrandingthemesModel.getBrandingThemePaymentServicesParams,
    headers: BrandingthemesModel.getBrandingThemePaymentServicesHeaders,
    response: { 200: 'PaymentServices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves the payment services for a specific branding theme',
      operationId: 'getBrandingThemePaymentServices',
      security: [{ OAuth2: ['paymentservices'] }],
    },
  })
  .post('/BrandingThemes/:BrandingThemeID/PaymentServices', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BrandingthemesModel.createBrandingThemePaymentServicesParams,
    headers: BrandingthemesModel.createBrandingThemePaymentServicesHeaders,
    body: 'PaymentServices',
    response: { 200: 'PaymentServices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a new custom payment service for a specific branding theme',
      operationId: 'createBrandingThemePaymentServices',
      security: [{ OAuth2: ['paymentservices'] }],
    },
  })
