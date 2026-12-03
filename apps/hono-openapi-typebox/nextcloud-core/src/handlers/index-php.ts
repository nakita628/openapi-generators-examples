import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LoginFlowV2Schema, LoginFlowV2CredentialsSchema } from '../components'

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
    '/index.php/avatar/:userId/:size/dark',
    describeRoute({
      operationId: 'avatar-get-avatar-dark',
      summary: 'Get the dark avatar',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ minLength: 1 }),
          size: Type.Union([Type.Literal(64), Type.Literal(512)]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          guestFallback: Type.Optional(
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
          v: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/:userId/:size',
    describeRoute({
      operationId: 'avatar-get-avatar',
      summary: 'Get the avatar',
      tags: ['avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ minLength: 1 }),
          size: Type.Union([Type.Literal(64), Type.Literal(512)]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          guestFallback: Type.Optional(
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
          v: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/csrftoken',
    describeRoute({
      operationId: 'csrf_token-index',
      summary: 'Returns a new CSRF token.',
      tags: ['csrf_token'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'CSRF token returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ token: Type.String() }))),
            },
          },
        },
        '403': {
          description: 'Strict cookie check failed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/v2/poll',
    describeRoute({
      operationId: 'client_flow_login_v2-poll',
      summary: 'Poll the login flow credentials',
      tags: ['client_flow_login_v2'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Login flow credentials returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LoginFlowV2CredentialsSchema)),
            },
          },
        },
        '404': {
          description: 'Login flow not found or completed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String({ description: 'Token of the flow' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/v2',
    describeRoute({
      operationId: 'client_flow_login_v2-init',
      summary: 'Init a login flow',
      tags: ['client_flow_login_v2'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Login flow init returned',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoginFlowV2Schema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'user-agent': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size',
    describeRoute({
      operationId: 'guest_avatar-get-avatar',
      summary: 'Returns a guest avatar image response',
      tags: ['guest_avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Custom avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestName: Type.String(),
          size: Type.Union([Type.Literal(64), Type.Literal(512)]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          darkTheme: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size/dark',
    describeRoute({
      operationId: 'guest_avatar-get-avatar-dark',
      summary: 'Returns a dark guest avatar image response',
      tags: ['guest_avatar'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Custom avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          guestName: Type.String(),
          size: Type.Union([Type.Literal(64), Type.Literal(512)]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/confirm',
    describeRoute({
      operationId: 'login-confirm-password',
      summary: 'Confirm the user password',
      tags: ['login'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Password confirmation succeeded',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ lastLogin: Type.Integer() }))),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
        '403': {
          description: 'Password confirmation failed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ password: Type.String({ description: 'The password of the user' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/ocm-provider',
    describeRoute({
      operationId: 'ocm-discovery',
      summary:
        'generate a OCMProvider with local data and send it as DataResponse. This replaces the old PHP file ocm-provider/index.php',
      tags: ['ocm'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'OCM Provider details returned',
          headers: { 'X-NEXTCLOUD-OCM-PROVIDERS': { schema: { type: 'boolean', enum: [true] } } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean(),
                    apiVersion: Type.String(),
                    endPoint: Type.String(),
                    resourceTypes: Type.Array(
                      Type.Object({
                        name: Type.String(),
                        shareTypes: Type.Array(Type.String()),
                        protocols: Type.Object({ webdav: Type.String() }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'OCM not supported',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/preview.png',
    describeRoute({
      operationId: 'preview-get-preview',
      summary: 'Get a preview by file path',
      tags: ['preview'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '303': {
          description: 'Redirect to the mime icon url if mimeFallback is true',
          headers: { Location: { schema: { type: 'string' } } },
        },
        '400': {
          description: 'Getting preview is not possible',
          content: { 'application/json': { schema: {} } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
        '403': {
          description: 'Getting preview is not allowed',
          content: { 'application/json': { schema: {} } },
        },
        '404': {
          description: 'Preview not found',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(Type.String({ default: '' })),
          x: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          y: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          a: Type.Optional(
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
          forceIcon: Type.Optional(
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
          mode: Type.Optional(
            Type.Union([Type.Literal('fill'), Type.Literal('cover')], { default: 'fill' }),
          ),
          mimeFallback: Type.Optional(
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
    '/index.php/core/preview',
    describeRoute({
      operationId: 'preview-get-preview-by-file-id',
      summary: 'Get a preview by file ID',
      tags: ['preview'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '303': {
          description: 'Redirect to the mime icon url if mimeFallback is true',
          headers: { Location: { schema: { type: 'string' } } },
        },
        '400': {
          description: 'Getting preview is not possible',
          content: { 'application/json': { schema: {} } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
        '403': {
          description: 'Getting preview is not allowed',
          content: { 'application/json': { schema: {} } },
        },
        '404': {
          description: 'Preview not found',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fileId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          x: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          y: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '32' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -1,
                () => 'must be >= -1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          a: Type.Optional(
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
          forceIcon: Type.Optional(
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
          mode: Type.Optional(
            Type.Union([Type.Literal('fill'), Type.Literal('cover')], { default: 'fill' }),
          ),
          mimeFallback: Type.Optional(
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
    '/index.php/core/mimeicon',
    describeRoute({
      operationId: 'preview-get-mime-icon-url',
      summary: 'Get a preview by mime',
      tags: ['preview'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '303': {
          description: 'The mime icon url',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mime: Type.Optional(Type.String({ default: 'application/octet-stream' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/references/preview/:referenceId',
    describeRoute({
      operationId: 'reference-preview',
      summary: 'Get a preview for a reference',
      tags: ['reference'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Reference not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ referenceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/check',
    describeRoute({
      operationId: 'wipe-check-wipe',
      summary: 'Check if the device should be wiped',
      tags: ['wipe'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Device should be wiped',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ wipe: Type.Boolean() }))),
            },
          },
        },
        '404': {
          description: 'Device should not be wiped',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String({ description: 'App password' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/success',
    describeRoute({
      operationId: 'wipe-wipe-done',
      summary: 'Finish the wipe',
      tags: ['wipe'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Wipe finished successfully',
          content: { 'application/json': { schema: {} } },
        },
        '404': {
          description: 'Device should not be wiped',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String({ description: 'App password' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
