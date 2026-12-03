import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AppDSchema,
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

export const onboardedAppPackagesHandler = new Hono()
  .get(
    '/onboarded_app_packages/:appDId/appd',
    describeRoute({
      description:
        'Reads the content of the AppD of on-boarded individual application package resources.',
      operationId: 'appDGET',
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
    validator('param', v.object({ appDId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          all_fields: v.string(),
          fields: v.string(),
          exclude_fields: v.string(),
          exclude_default: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/onboarded_app_packages/:appDId/package_content',
    describeRoute({
      description:
        'Fetch the onboarded application package content identified by appPkgId or appDId.',
      operationId: 'appDIdGET',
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
    validator('param', v.object({ appDId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/onboarded_app_packages/:appDId/package_content',
    describeRoute({
      description: 'Uploads the content of application package.',
      operationId: 'appDIdPUT',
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
    validator('param', v.object({ appDId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
