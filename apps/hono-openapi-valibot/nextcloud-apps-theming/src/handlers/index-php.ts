import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/css': { schema: resolver(v.file()) } },
        },
        '404': {
          description: 'Theme not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ themeId: v.string() })),
    validator(
      'query',
      v.object({
        plain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        withCustomCss: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '404': {
          description: 'Image not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ key: v.string() })),
    validator(
      'query',
      v.object({
        useSvg: v.optional(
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
                v.object({
                  name: v.string(),
                  short_name: v.string(),
                  start_url: v.string(),
                  theme_color: v.string(),
                  background_color: v.string(),
                  description: v.string(),
                  icons: v.array(
                    v.object({
                      src: v.pipe(v.string(), v.minCodePoints(1)),
                      type: v.string(),
                      sizes: v.string(),
                    }),
                  ),
                  display_override: v.array(v.string()),
                  display: v.string(),
                }),
              ),
            },
          },
        },
        '404': { description: 'App not found', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', v.object({ app: v.optional(v.string(), 'core') })),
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
            'image/png': { schema: resolver(v.file()) },
            'image/x-icon': { schema: resolver(v.file()) },
          },
        },
        '404': {
          description: 'Favicon not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ app: v.optional(v.string(), 'core') })),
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
            'image/png': { schema: resolver(v.file()) },
            '*/*': { schema: resolver(v.file()) },
          },
        },
        '404': {
          description: 'Touch icon not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ app: v.optional(v.string(), 'core') })),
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
          content: { 'image/svg+xml': { schema: resolver(v.file()) } },
        },
        '404': {
          description: 'Themed icon not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('param', v.object({ app: v.string(), image: v.pipe(v.string(), v.regex(/^.+$/)) })),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Background image not found',
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
      },
    }),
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
          content: { 'application/json': { schema: resolver(v.object({ error: v.string() })) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(v.object({ error: v.string() })) } },
        },
      },
    }),
    validator('param', v.object({ type: v.string() })),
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
    validator(
      'json',
      v.object({
        value: v.pipe(v.optional(v.string(), ''), v.description('Path of the background image')),
        color: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Color for the background'),
        ),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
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
