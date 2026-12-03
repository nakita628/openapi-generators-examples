import { Elysia } from 'elysia'
import { BrandingConfSchema, ColorSchema, LogoSchema } from '../../components/schemas'
import { BrandingModel } from './model'

export const branding = new Elysia()
  .model({ BrandingConf: BrandingConfSchema, Color: ColorSchema, Logo: LogoSchema })
  .get('/branding', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.getBrandingConfResponse200 },
    detail: {
      tags: ['🧩 Branding'],
      summary: 'Get branding configuration',
      description: 'Get all web interface customization parameters',
      operationId: 'getBrandingConf',
    },
  })
  .post('/branding', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrandingConf',
    response: { 200: BrandingModel.updateBRandingConfResponse200 },
    detail: {
      tags: ['🧩 Branding'],
      summary: 'Update web interface customization',
      description: 'change color, logo, label etc.',
      operationId: 'updateBRandingConf',
    },
  })
  .post('/branding/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: BrandingModel.reloadBrandingConfResponse200 },
    detail: {
      tags: ['🧩 Branding'],
      summary: 'Reload branding file',
      description: 'Reload the configuration from file',
      operationId: 'reloadBrandingConf',
    },
  })
