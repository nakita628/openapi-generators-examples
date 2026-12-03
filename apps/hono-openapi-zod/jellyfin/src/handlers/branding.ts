import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BrandingOptionsDtoSchema, ImageFormatSchema, ProblemDetailsSchema } from '../components'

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
            'application/json': { schema: resolver(BrandingOptionsDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BrandingOptionsDtoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(BrandingOptionsDtoSchema),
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
            'text/css': { schema: resolver(z.string()) },
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
            'text/css': { schema: resolver(z.string()) },
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
          content: { 'image/*': { schema: resolver(z.file()) } },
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
      z.object({ tag: z.string().exactOptional(), format: ImageFormatSchema.exactOptional() }),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to upload splashscreen..',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
