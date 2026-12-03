import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BrandingOptionsDtoSchema, ImageFormatSchema, ProblemDetailsSchema } from '../components'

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
    '/Branding/Configuration',
    describeRoute({
      tags: ['Branding'],
      summary: 'Gets branding configuration.',
      operationId: 'GetBrandingOptions',
      responses: {
        '200': {
          description: 'Branding configuration returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrandingOptionsDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BrandingOptionsDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BrandingOptionsDtoSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Branding/Css',
    describeRoute({
      tags: ['Branding'],
      summary: 'Gets branding css.',
      operationId: 'GetBrandingCss',
      responses: {
        '200': {
          description: 'Branding css returned.',
          content: {
            'text/css': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        '204': { description: 'No branding css configured.' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Branding/Css.css',
    describeRoute({
      tags: ['Branding'],
      summary: 'Gets branding css.',
      operationId: 'GetBrandingCss_2',
      responses: {
        '200': {
          description: 'Branding css returned.',
          content: {
            'text/css': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        '204': { description: 'No branding css configured.' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Branding/Splashscreen',
    describeRoute({
      tags: ['Image'],
      summary: 'Generates or gets the splashscreen.',
      operationId: 'GetSplashscreen',
      responses: {
        '200': {
          description: 'Splashscreen returned successfully.',
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tag: Type.Optional(Type.String()),
          format: Type.Optional(ImageFormatSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Branding/Splashscreen',
    describeRoute({
      tags: ['Image'],
      summary:
        'Uploads a custom splashscreen.\nThe body is expected to the image contents base64 encoded.',
      operationId: 'UploadCustomSplashscreen',
      responses: {
        '204': { description: 'Successfully uploaded new splashscreen.' },
        '400': {
          description: 'Error reading MimeType from uploaded image.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to upload splashscreen..',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Branding/Splashscreen',
    describeRoute({
      tags: ['Image'],
      summary: 'Delete a custom splashscreen.',
      operationId: 'DeleteCustomSplashscreen',
      responses: {
        '204': { description: 'Successfully deleted the custom splashscreen.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'User does not have permission to delete splashscreen..' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
