import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AppSchema, OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/applist/:newVersion',
    describeRoute({
      operationId: 'api-get-app-list',
      summary: 'List available updates for apps',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Apps returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      missing: type(AppSchema).array(),
                      available: type(AppSchema).array(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'New versions not found',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ appstore_disabled: 'boolean', 'already_on_latest?': 'boolean' }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiVersion: "'v1'", newVersion: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/changelog/:appId',
    describeRoute({
      operationId: 'api-get-app-changelog-entry',
      summary: 'Get changelog entry for an app',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Changelog entry returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ appName: 'string', content: 'string', version: 'string' }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The `version` parameter is not a valid version format',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'No changelog found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ apiVersion: "'v1'", appId: 'string' })),
    validator('query', type({ 'version?': 'string | null' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
