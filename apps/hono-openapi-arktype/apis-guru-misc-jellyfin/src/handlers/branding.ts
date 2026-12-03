import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { BrandingOptionsSchema } from '../components'

export const brandingHandler = new Hono()
  .get(
    '/Branding/Configuration',
    describeRoute({
      operationId: 'GetBrandingOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BrandingOptionsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BrandingOptionsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BrandingOptionsSchema) },
          },
          description: 'Branding configuration returned.',
        },
      },
      summary: 'Gets branding configuration.',
      tags: ['Branding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Branding/Css',
    describeRoute({
      operationId: 'GetBrandingCss',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/json; profile="CamelCase"': { schema: resolver(type('string')) },
            'application/json; profile="PascalCase"': { schema: resolver(type('string')) },
            'text/css': { schema: resolver(type('string')) },
          },
          description: 'Branding css returned.',
        },
        '204': { description: 'No branding css configured.' },
      },
      summary: 'Gets branding css.',
      tags: ['Branding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Branding/Css.css',
    describeRoute({
      operationId: 'GetBrandingCss_2',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/json; profile="CamelCase"': { schema: resolver(type('string')) },
            'application/json; profile="PascalCase"': { schema: resolver(type('string')) },
            'text/css': { schema: resolver(type('string')) },
          },
          description: 'Branding css returned.',
        },
        '204': { description: 'No branding css configured.' },
      },
      summary: 'Gets branding css.',
      tags: ['Branding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
