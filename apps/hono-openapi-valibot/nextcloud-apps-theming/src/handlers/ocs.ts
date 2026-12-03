import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/theming/api/v1/theme/:themeId/enable',
    describeRoute({
      operationId: 'user_theme-enable-theme',
      summary: 'Enable theme',
      tags: ['user_theme'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Theme enabled successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Enabling theme is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ themeId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/theming/api/v1/theme/:themeId',
    describeRoute({
      operationId: 'user_theme-disable-theme',
      summary: 'Disable theme',
      tags: ['user_theme'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Theme disabled successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Disabling theme is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ themeId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
