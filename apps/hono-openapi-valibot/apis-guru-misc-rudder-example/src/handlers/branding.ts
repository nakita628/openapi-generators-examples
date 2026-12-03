import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BrandingConfSchema } from '../components'

export const brandingHandler = new Hono()
  .get(
    '/branding',
    describeRoute({
      description: 'Get all web interface customization parameters',
      operationId: 'getBrandingConf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('getBrandingConf'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ branding: BrandingConfSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Branding configuration',
        },
      },
      summary: 'Get branding configuration',
      tags: ['🧩 Branding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/branding',
    describeRoute({
      description: 'change color, logo, label etc.',
      operationId: 'updateBRandingConf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('updateBRandingConf'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ branding: BrandingConfSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Update web interface customization',
      tags: ['🧩 Branding'],
    }),
    validator('json', BrandingConfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/branding/reload',
    describeRoute({
      description: 'Reload the configuration from file',
      operationId: 'reloadBrandingConf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  action: v.pipe(
                    v.literal('getBrandingConf'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ branding: BrandingConfSchema }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
                }),
              ),
            },
          },
          description: 'Branding configuration',
        },
      },
      summary: 'Reload branding file',
      tags: ['🧩 Branding'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
