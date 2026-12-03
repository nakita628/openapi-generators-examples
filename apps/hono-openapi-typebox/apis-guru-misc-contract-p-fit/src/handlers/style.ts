import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const styleHandler = new Hono()
  .get(
    '/style/custom.css',
    describeRoute({
      operationId: 'get_style_sheet_resource',
      responses: { '200': { description: 'File Content' }, '204': { description: 'No Style' } },
      summary: 'Get the custom CSS file',
      tags: ['style'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/custom.css',
    describeRoute({
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_sheet_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '422': { description: 'File input invalid' },
      },
      summary: 'Upload the custom logo',
      tags: ['style'],
    }),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ file: Type.String({ description: 'File to handle' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/logo.png',
    describeRoute({
      operationId: 'get_style_logo_resource',
      responses: { '200': { description: 'File Content' } },
      summary: 'Get the custom logo',
      tags: ['style'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/logo.png',
    describeRoute({
      description: '**Permission required:** edit_dashboard_settings',
      operationId: 'post_style_logo_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '422': { description: 'File input invalid' },
      },
      summary: 'Upload the custom logo',
      tags: ['style'],
    }),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ file: Type.String({ description: 'File to handle' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
