import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Enabling theme is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ themeId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Disabling theme is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ themeId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
