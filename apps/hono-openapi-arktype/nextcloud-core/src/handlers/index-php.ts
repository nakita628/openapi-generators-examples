import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LoginFlowV2Schema, LoginFlowV2CredentialsSchema } from '../components'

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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
      }),
    ),
    validator(
      'query',
      type({
        'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': 'string',
      }),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
      }),
    ),
    validator(
      'query',
      type({
        'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(type({ token: 'string' })) } },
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
          content: { 'application/json': { schema: resolver(LoginFlowV2CredentialsSchema) } },
        },
        '404': {
          description: 'Login flow not found or completed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('json', type({ token: type('string').describe('Token of the flow') })),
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
          content: { 'application/json': { schema: resolver(LoginFlowV2Schema) } },
        },
      },
    }),
    validator('header', type({ 'user-agent?': 'string' })),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      type({
        guestName: 'string',
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
      }),
    ),
    validator(
      'query',
      type({
        'darkTheme?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      type({
        guestName: 'string',
        size: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .to('64n | 512n'),
      }),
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
              schema: resolver(
                type({
                  lastLogin: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
        '403': {
          description: 'Password confirmation failed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('json', type({ password: type('string').describe('The password of the user') })),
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
                type({
                  enabled: 'boolean',
                  apiVersion: 'string',
                  endPoint: 'string',
                  resourceTypes: type(
                    type({
                      name: 'string',
                      shareTypes: 'string[]',
                      protocols: type({ webdav: 'string' }),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'OCM not supported',
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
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
          content: { '*/*': { schema: resolver(type('File')) } },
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
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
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
      type({
        'file?': 'string',
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': "'fill' | 'cover'",
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { '*/*': { schema: resolver(type('File')) } },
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
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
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
      type({
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'x?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': "'fill' | 'cover'",
        'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('query', type({ 'mime?': 'string' })),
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
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '404': {
          description: 'Reference not found',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ referenceId: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ wipe: 'boolean' })) } },
        },
        '404': {
          description: 'Device should not be wiped',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('json', type({ token: type('string').describe('App password') })),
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
    validator('json', type({ token: type('string').describe('App password') })),
    (c) => { throw new Error('Not implemented') },
  )
