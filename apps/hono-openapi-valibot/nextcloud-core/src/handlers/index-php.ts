import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.minCodePoints(1)),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        guestFallback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v: v.optional(v.string(), ''),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      v.object({
        userId: v.pipe(v.string(), v.minCodePoints(1)),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        guestFallback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v: v.optional(v.string(), ''),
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
          content: { 'application/json': { schema: resolver(v.object({ token: v.string() })) } },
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
    validator('json', v.object({ token: v.pipe(v.string(), v.description('Token of the flow')) })),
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
    validator('header', v.partial(v.object({ 'user-agent': v.string() }))),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      v.object({
        guestName: v.string(),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        darkTheme: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          'false',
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      v.object({
        guestName: v.string(),
        size: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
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
                v.object({
                  lastLogin: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
        },
        '403': {
          description: 'Password confirmation failed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      v.object({ password: v.pipe(v.string(), v.description('The password of the user')) }),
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
                v.object({
                  enabled: v.boolean(),
                  apiVersion: v.string(),
                  endPoint: v.string(),
                  resourceTypes: v.array(
                    v.object({
                      name: v.string(),
                      shareTypes: v.array(v.string()),
                      protocols: v.object({ webdav: v.string() }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'OCM not supported',
          content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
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
          content: { '*/*': { schema: resolver(v.file()) } },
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
          content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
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
      v.object({
        file: v.optional(v.string(), ''),
        x: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
        a: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        forceIcon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
        mimeFallback: v.optional(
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
    '/index.php/core/preview',
    describeRoute({
      operationId: 'preview-get-preview-by-file-id',
      summary: 'Get a preview by file ID',
      tags: ['preview'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Preview returned',
          content: { '*/*': { schema: resolver(v.file()) } },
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
          content: { 'application/json': { schema: resolver(v.object({ message: v.string() })) } },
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
      v.object({
        fileId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        x: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
        a: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        forceIcon: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
        mimeFallback: v.optional(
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
    validator('query', v.object({ mime: v.optional(v.string(), 'application/octet-stream') })),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '404': {
          description: 'Reference not found',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ referenceId: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ wipe: v.boolean() })) } },
        },
        '404': {
          description: 'Device should not be wiped',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('json', v.object({ token: v.pipe(v.string(), v.description('App password')) })),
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
    validator('json', v.object({ token: v.pipe(v.string(), v.description('App password')) })),
    (c) => { throw new Error('Not implemented') },
  )
