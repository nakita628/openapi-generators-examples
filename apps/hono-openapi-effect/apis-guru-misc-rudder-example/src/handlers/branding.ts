import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getBrandingConf').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ branding: BrandingConfSchema }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateBRandingConf').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ branding: BrandingConfSchema }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Update web interface customization',
      tags: ['🧩 Branding'],
    }),
    validator('json', Schema.toStandardSchemaV1(BrandingConfSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getBrandingConf').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ branding: BrandingConfSchema }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
