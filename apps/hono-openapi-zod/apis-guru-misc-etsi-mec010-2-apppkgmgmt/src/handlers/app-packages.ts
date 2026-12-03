import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AppDSchema,
  AppPkgInfoSchema,
  AppPkgInfoModificationsSchema,
  CreateAppPkgSchema,
  _204Response,
  _206Response,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _406Response,
  _409Response,
  _416Response,
  _429Response,
  AppPkgContent200Response,
} from '../components'

export const appPackagesHandler = new Hono()
  .get(
    '/app_packages',
    describeRoute({
      description: 'queries information relating to on-boarded application packages in the MEO',
      operationId: 'app_packagesGET',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AppPkgInfoSchema)) } },
          description: 'Contains a representation of the application package resource',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary: 'Queries information relating to on-boarded application packages in the MEO',
      tags: ['app-pkgm'],
    }),
    validator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app_packages',
    describeRoute({
      description: 'Create a resource for on-boarding an application package to a MEO',
      operationId: 'app_packagesPOST',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(z.array(AppPkgInfoSchema)) } },
          description: 'Successful response for resource creation',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary: 'Create a resource for on-boarding an application package to a MEO',
      tags: ['app-pkgm'],
    }),
    validator('json', CreateAppPkgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId',
    describeRoute({
      description: 'Queries the information related to individual application package resources',
      operationId: 'app_packageGET',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPkgInfoSchema) } },
          description: 'Contains a representation of the application package resource',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary: 'Queries the information related to individual application package resources',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app_packages/:appPkgId',
    describeRoute({
      description: 'Deletes an individual application package resources',
      operationId: 'app_packageDELETE',
      responses: {
        '204': _204Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary: 'Deletes an individual application package resources',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    describeRoute({
      description: 'Updates the operational state of an individual application package resources',
      operationId: 'app_packagePATCH',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPkgInfoModificationsSchema) } },
          description: 'Shows that the operation has been completed successfully',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '409': _409Response,
        '429': _429Response,
      },
      summary: 'Updates the operational state of an individual application package resource',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    validator('json', AppPkgInfoModificationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/appd',
    describeRoute({
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      operationId: 'appPkgIdGET',
      responses: {
        '200': {
          content: {
            'application/zip': { schema: resolver(AppDSchema) },
            'text/plain': { schema: resolver(AppDSchema) },
          },
          description: 'Content of the AppD is returned.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '429': _429Response,
      },
      summary:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId/package_content',
    describeRoute({
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      operationId: 'appPkgGET',
      responses: {
        '200': AppPkgContent200Response,
        '206': _206Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '416': _416Response,
        '429': _429Response,
      },
      summary: 'Fetch the onboarded application package content identified by appPkgId or appDId.',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app_packages/:appPkgId/package_content',
    describeRoute({
      description: 'Uploads the content of application package.',
      operationId: 'appPkgPUT',
      responses: {
        '202': {
          description:
            'The application package has been accepted for uploading, but the processing has not been completed.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '406': _406Response,
        '409': _409Response,
        '429': _429Response,
      },
      summary: 'Uploads the content of application package.',
      tags: ['app-pkgm'],
    }),
    validator('param', z.object({ appPkgId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
