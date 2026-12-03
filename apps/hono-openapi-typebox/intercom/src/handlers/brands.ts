import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BrandSchema, BrandListSchema, ErrorSchema, IntercomVersionSchema } from '../components'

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

export const brandsHandler = new Hono()
  .get(
    '/brands',
    describeRoute({
      summary: 'List all brands',
      tags: ['Brands'],
      operationId: 'listBrands',
      description:
        'Retrieves all brands for the workspace, including the default brand.\nThe default brand id always matches the workspace id.\n\nRequires the `read_brands` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BrandListSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'brand',
                        id: 'tlkp1d91',
                        name: 'Default Brand',
                        is_default: true,
                        created_at: 1673778600,
                        updated_at: 1711031100,
                        help_center_id: '11',
                        default_address_settings_id: '13',
                      },
                      {
                        type: 'brand',
                        id: '3',
                        name: 'Premium Brand',
                        is_default: false,
                        created_at: 1686387300,
                        updated_at: 1709229600,
                        help_center_id: '10',
                        default_address_settings_id: '15',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/brands/:id',
    describeRoute({
      summary: 'Retrieve a brand',
      tags: ['Brands'],
      operationId: 'retrieveBrand',
      description:
        'Fetches a specific brand by its unique identifier\n\nRequires the `read_brands` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BrandSchema)),
              examples: {
                'Successful response': {
                  value: {
                    type: 'brand',
                    id: '15',
                    name: 'Premium Brand',
                    is_default: false,
                    created_at: 1686387300,
                    updated_at: 1709229600,
                    help_center_id: '20',
                    default_address_settings_id: '15',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Brand not found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                'Brand not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'req_12345',
                    errors: [{ code: 'brand_not_found', message: 'Brand not found' }],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
