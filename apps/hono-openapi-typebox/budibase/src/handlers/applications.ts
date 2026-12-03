import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationSchema,
  ApplicationOutputSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  AppExportSchema,
  NameSearchSchema,
} from '../components'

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

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    describeRoute({
      deprecated: true,
      operationId: 'appCreate',
      summary: 'Create an application',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the created application.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationOutputSchema)),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:appId',
    describeRoute({
      deprecated: true,
      operationId: 'appGetById',
      summary: 'Retrieve an application',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the retrieved application.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationOutputSchema)),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/applications/:appId',
    describeRoute({
      deprecated: true,
      operationId: 'appUpdate',
      summary: 'Update an application',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the updated application.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationOutputSchema)),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/applications/:appId',
    describeRoute({
      deprecated: true,
      operationId: 'appDestroy',
      summary: 'Delete an application',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the deleted application.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationOutputSchema)),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/unpublish',
    describeRoute({
      deprecated: true,
      operationId: 'appUnpublish',
      summary: 'Unpublish an application',
      tags: ['applications'],
      responses: { '204': { description: 'The app was published successfully.' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/publish',
    describeRoute({
      deprecated: true,
      operationId: 'appPublish',
      summary: 'Publish an application',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the deployment object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeploymentOutputSchema)),
              examples: { deployment: { $ref: '#/components/examples/deploymentOutput' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/import',
    describeRoute({
      deprecated: true,
      operationId: 'appImport',
      summary: 'Import an app to an existing app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      tags: ['applications'],
      responses: { '204': { description: 'Application has been updated.' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          encryptedPassword: Type.Optional(
            Type.String({ description: 'Password for the export if it is encrypted.' }),
          ),
          appExport: Type.String({ description: 'The app export to import.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    describeRoute({
      deprecated: true,
      operationId: 'appExport',
      summary: 'Export an app 🔒',
      description: 'This endpoint is only available on a business or enterprise license.',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'A gzip tarball containing the app export, encrypted if password provided.',
          content: {
            'application/gzip': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: ['Tarball containing database and object store contents...'],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AppExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/search',
    describeRoute({
      deprecated: true,
      operationId: 'appSearch',
      summary: 'Search for applications',
      description: 'Based on application properties (currently only name) search for applications.',
      tags: ['applications'],
      responses: {
        '200': {
          description: 'Returns the applications that were found based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationSearchSchema)),
              examples: { applications: { $ref: '#/components/examples/applications' } },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
