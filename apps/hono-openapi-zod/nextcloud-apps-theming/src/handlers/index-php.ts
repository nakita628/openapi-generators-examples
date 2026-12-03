import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BackgroundSchema, OCSMetaSchema } from '../components'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/theming/theme/:themeId.css',
    describeRoute({
      operationId: 'theming-get-theme-stylesheet',
      summary: 'Get the CSS stylesheet for a theme',
      tags: ['theming'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Stylesheet returned',
          content: { 'text/css': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Theme not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ themeId: z.string() })),
    validator(
      'query',
      z.object({
        plain: z.stringbool().default(false).exactOptional(),
        withCustomCss: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/image/:key',
    describeRoute({
      operationId: 'theming-get-image',
      summary: 'Get an image',
      tags: ['theming'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Image returned',
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Image not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ key: z.string() })),
    validator('query', z.object({ useSvg: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/manifest/:app',
    describeRoute({
      operationId: 'theming-get-manifest',
      summary: 'Get the manifest for an app',
      tags: ['theming'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Manifest returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  name: z.string(),
                  short_name: z.string(),
                  start_url: z.string(),
                  theme_color: z.string(),
                  background_color: z.string(),
                  description: z.string(),
                  icons: z.array(
                    z.object({ src: z.string().min(1), type: z.string(), sizes: z.string() }),
                  ),
                  display_override: z.array(z.string()),
                  display: z.string(),
                }),
              ),
            },
          },
        },
        '404': { description: 'App not found', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', z.object({ app: z.string().default('core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/favicon/:app',
    describeRoute({
      operationId: 'icon-get-favicon',
      summary: 'Return a 32x32 favicon as png',
      tags: ['icon'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Favicon returned',
          content: {
            'image/png': { schema: resolver(z.file()) },
            'image/x-icon': { schema: resolver(z.file()) },
          },
        },
        '404': {
          description: 'Favicon not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ app: z.string().default('core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/icon/:app',
    describeRoute({
      operationId: 'icon-get-touch-icon',
      summary: 'Return a 512x512 icon for touch devices',
      tags: ['icon'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Touch icon returned',
          content: {
            'image/png': { schema: resolver(z.file()) },
            '*/*': { schema: resolver(z.file()) },
          },
        },
        '404': {
          description: 'Touch icon not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ app: z.string().default('core') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/img/:app/:image',
    describeRoute({
      operationId: 'icon-get-themed-icon',
      summary: 'Get a themed icon',
      tags: ['icon'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Themed icon returned',
          content: { 'image/svg+xml': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Themed icon not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('param', z.object({ app: z.string(), image: z.string().regex(/^.+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/theming/background',
    describeRoute({
      operationId: 'user_theme-get-background',
      summary: 'Get the background image',
      tags: ['user_theme'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Background image returned',
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Background image not found',
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/theming/background/:type',
    describeRoute({
      operationId: 'user_theme-set-background',
      summary: 'Set the background',
      tags: ['user_theme'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Background set successfully',
          content: { 'application/json': { schema: resolver(BackgroundSchema) } },
        },
        '400': {
          description: 'Setting background is not possible',
          content: { 'application/json': { schema: resolver(z.object({ error: z.string() })) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({ error: z.string() })) } },
        },
      },
    }),
    validator('param', z.object({ type: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        value: z
          .string()
          .default('')
          .meta({ description: 'Path of the background image' })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Color for the background' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/index.php/apps/theming/background/custom',
    describeRoute({
      operationId: 'user_theme-delete-background',
      summary: 'Delete the background',
      tags: ['user_theme'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Background deleted successfully',
          content: { 'application/json': { schema: resolver(BackgroundSchema) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
