import { Elysia, t } from 'elysia'
import { BrandingOptionsDtoSchema, ProblemDetailsSchema } from '../../components/schemas'
import { BrandingModel } from './model'

export const branding = new Elysia()
  .model({ BrandingOptionsDto: BrandingOptionsDtoSchema, ProblemDetails: ProblemDetailsSchema })
  .get('/Branding/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BrandingOptionsDto', 503: t.Void() },
    detail: {
      tags: ['Branding'],
      summary: 'Gets branding configuration.',
      operationId: 'GetBrandingOptions',
    },
  })
  .get('/Branding/Css', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.GetBrandingCssResponse200, 204: t.Void(), 503: t.Void() },
    detail: { tags: ['Branding'], summary: 'Gets branding css.', operationId: 'GetBrandingCss' },
  })
  .get('/Branding/Css.css', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.GetBrandingCss_2Response200, 204: t.Void(), 503: t.Void() },
    detail: { tags: ['Branding'], summary: 'Gets branding css.', operationId: 'GetBrandingCss_2' },
  })
  .get('/Branding/Splashscreen', ({ query }) => { throw new Error('Not implemented') }, {
    query: BrandingModel.GetSplashscreenQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Generates or gets the splashscreen.',
      operationId: 'GetSplashscreen',
    },
  })
  .post('/Branding/Splashscreen', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: t.Void(),
      403: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Image'],
      summary:
        'Uploads a custom splashscreen.\nThe body is expected to the image contents base64 encoded.',
      operationId: 'UploadCustomSplashscreen',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Branding/Splashscreen', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Delete a custom splashscreen.',
      operationId: 'DeleteCustomSplashscreen',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
