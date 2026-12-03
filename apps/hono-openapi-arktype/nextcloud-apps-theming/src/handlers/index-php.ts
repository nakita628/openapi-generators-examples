import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/css': { schema: resolver(type('File')) } },
        },
        '404': {
          description: 'Theme not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ themeId: 'string' })),
    validator(
      'query',
      type({
        'plain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'withCustomCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '404': {
          description: 'Image not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator('param', type({ key: 'string' })),
    validator(
      'query',
      type({
        'useSvg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({
                  name: 'string',
                  short_name: 'string',
                  start_url: 'string',
                  theme_color: 'string',
                  background_color: 'string',
                  description: 'string',
                  icons: type(
                    type({
                      src: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      type: 'string',
                      sizes: 'string',
                    }),
                  ).array(),
                  display_override: 'string[]',
                  display: 'string',
                }),
              ),
            },
          },
        },
        '404': { description: 'App not found', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ app: 'string' })),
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
            'image/png': { schema: resolver(type('File')) },
            'image/x-icon': { schema: resolver(type('File')) },
          },
        },
        '404': {
          description: 'Favicon not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator('param', type({ app: 'string' })),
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
            'image/png': { schema: resolver(type('File')) },
            '*/*': { schema: resolver(type('File')) },
          },
        },
        '404': {
          description: 'Touch icon not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator('param', type({ app: 'string' })),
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
          content: { 'image/svg+xml': { schema: resolver(type('File')) } },
        },
        '404': {
          description: 'Themed icon not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator('param', type({ app: 'string', image: type('string').and(/^.+$/) })),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Background image not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
      },
    }),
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
          content: { 'application/json': { schema: resolver(type({ error: 'string' })) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': {
          description: '',
          content: { 'application/json': { schema: resolver(type({ error: 'string' })) } },
        },
      },
    }),
    validator('param', type({ type: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'value?': type('string').describe('Path of the background image'),
        'color?': type('string | null').describe('Color for the background'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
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
