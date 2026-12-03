import { Elysia, t } from 'elysia'
import { BrandingOptionsSchema } from '../../components/schemas'
import { BrandingModel } from './model'

export const branding = new Elysia()
  .model({ BrandingOptions: BrandingOptionsSchema })
  .get('/Branding/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BrandingOptions' },
    detail: {
      tags: ['Branding'],
      summary: 'Gets branding configuration.',
      operationId: 'GetBrandingOptions',
    },
  })
  .get('/Branding/Css', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.GetBrandingCssResponse200, 204: t.Void() },
    detail: { tags: ['Branding'], summary: 'Gets branding css.', operationId: 'GetBrandingCss' },
  })
  .get('/Branding/Css.css', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.GetBrandingCss_2Response200, 204: t.Void() },
    detail: { tags: ['Branding'], summary: 'Gets branding css.', operationId: 'GetBrandingCss_2' },
  })
