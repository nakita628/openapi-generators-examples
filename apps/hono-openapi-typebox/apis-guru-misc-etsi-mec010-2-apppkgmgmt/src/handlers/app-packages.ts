import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(AppPkgInfoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          all_fields: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          exclude_fields: Type.Optional(Type.String()),
          exclude_default: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Array(AppPkgInfoSchema))),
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
    validator('json', toStandardSchemaV1(CreateAppPkgSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AppPkgInfoSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(AppPkgInfoModificationsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
    validator('json', toStandardSchemaV1(AppPkgInfoModificationsSchema)),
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
            'application/zip': { schema: resolver(toStandardSchemaV1(AppDSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AppDSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          all_fields: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          exclude_fields: Type.Optional(Type.String()),
          exclude_default: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ appPkgId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
