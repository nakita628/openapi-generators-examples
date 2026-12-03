import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'text/css': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description: 'Theme not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          plain: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          withCustomCss: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description: 'Image not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useSvg: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.String,
                    short_name: Schema.String,
                    start_url: Schema.String,
                    theme_color: Schema.String,
                    background_color: Schema.String,
                    description: Schema.String,
                    icons: Schema.Array(
                      Schema.Struct({
                        src: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        type: Schema.String,
                        sizes: Schema.String,
                      }),
                    ),
                    display_override: Schema.Array(Schema.String),
                    display: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
        }),
      ),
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
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/x-icon': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '404': {
          description: 'Favicon not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
        }),
      ),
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
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': {
          description: 'Touch icon not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
        }),
      ),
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
          content: {
            'image/svg+xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '404': {
          description: 'Themed icon not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ app: Schema.String, image: Schema.String.check(Schema.isPattern(/^.+$/)) }),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Background image not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BackgroundSchema)) },
          },
        },
        '400': {
          description: 'Setting background is not possible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ error: Schema.String }))),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ error: Schema.String }))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Path of the background image',
          }),
          color: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Color for the background' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BackgroundSchema)) },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
