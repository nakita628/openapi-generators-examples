import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BackgroundSchema, OCSMetaSchema } from '../components'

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
          content: { 'text/css': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Theme not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ themeId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          plain: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          withCustomCss: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Image not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          useSvg: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    name: Type.String(),
                    short_name: Type.String(),
                    start_url: Type.String(),
                    theme_color: Type.String(),
                    background_color: Type.String(),
                    description: Type.String(),
                    icons: Type.Array(
                      Type.Object({
                        src: Type.String({ minLength: 1 }),
                        type: Type.String(),
                        sizes: Type.String(),
                      }),
                    ),
                    display_override: Type.Array(Type.String()),
                    display: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'App not found', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app: Type.Optional(Type.String({ default: 'core' })) })),
    ),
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
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/x-icon': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'Favicon not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app: Type.Optional(Type.String({ default: 'core' })) })),
    ),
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
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
            '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'Touch icon not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ app: Type.Optional(Type.String({ default: 'core' })) })),
    ),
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
          content: { 'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Themed icon not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ app: Type.String(), image: Type.String({ pattern: '^.+$' }) }),
      ),
    ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Background image not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackgroundSchema)) },
          },
        },
        '400': {
          description: 'Setting background is not possible',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.String({ description: 'Path of the background image', default: '' }),
          ),
          color: Type.Optional(
            Type.Union([
              Type.String({ description: 'Color for the background', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackgroundSchema)) },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
