import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplicationSchema,
  ApplicationOutputSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  AppExportSchema,
  NameSearchSchema,
} from '../components'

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
              schema: resolver(ApplicationOutputSchema),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    validator('json', ApplicationSchema),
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
              schema: resolver(ApplicationOutputSchema),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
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
              schema: resolver(ApplicationOutputSchema),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    validator('json', ApplicationSchema),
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
              schema: resolver(ApplicationOutputSchema),
              examples: { application: { $ref: '#/components/examples/application' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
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
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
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
              schema: resolver(DeploymentOutputSchema),
              examples: { deployment: { $ref: '#/components/examples/deploymentOutput' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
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
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    validator(
      'form',
      v.object({
        encryptedPassword: v.optional(
          v.pipe(v.string(), v.description('Password for the export if it is encrypted.')),
        ),
        appExport: v.pipe(v.file(), v.description('The app export to import.')),
      }),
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
                v.pipe(
                  v.file(),
                  v.metadata({
                    examples: ['Tarball containing database and object store contents...'],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    validator('json', AppExportSchema),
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
              schema: resolver(ApplicationSearchSchema),
              examples: { applications: { $ref: '#/components/examples/applications' } },
            },
          },
        },
      },
    }),
    validator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
