import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BrandingConfSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getBrandingConf', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ branding: BrandingConfSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateBRandingConf', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ branding: BrandingConfSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(BrandingConfSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getBrandingConf', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ branding: BrandingConfSchema }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
