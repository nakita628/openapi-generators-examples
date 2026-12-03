import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema))),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AppPkgInfoSchema))),
            },
          },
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
    validator('json', Schema.toStandardSchemaV1(CreateAppPkgSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app_packages/:appPkgId',
    describeRoute({
      description: 'Queries the information related to individual application package resources',
      operationId: 'app_packageGET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AppPkgInfoSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app_packages/:appPkgId',
    describeRoute({
      description: 'Updates the operational state of an individual application package resources',
      operationId: 'app_packagePATCH',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AppPkgInfoModificationsSchema)),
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
            'application/zip': { schema: resolver(Schema.toStandardSchemaV1(AppDSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(AppDSchema)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          all_fields: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          exclude_fields: Schema.optionalKey(Schema.String),
          exclude_default: Schema.optionalKey(Schema.String),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appPkgId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
