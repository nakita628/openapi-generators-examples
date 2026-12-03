import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.string().min(1),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    validator(
      'query',
      z.object({
        guestFallback: z.stringbool().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '404': { description: 'Avatar not found', content: { 'application/json': { schema: {} } } },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      z.object({
        userId: z.string().min(1),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    validator(
      'query',
      z.object({
        guestFallback: z.stringbool().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.object({ token: z.string() })) } },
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
    validator('json', z.object({ token: z.string().meta({ description: 'Token of the flow' }) })),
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
    validator('header', z.object({ 'user-agent': z.string().exactOptional() })),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      z.object({
        guestName: z.string(),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    validator(
      'query',
      z.object({
        darkTheme: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(false),
          )
          .exactOptional(),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '201': {
          description: 'Avatar returned',
          headers: { 'X-NC-IsCustomAvatar': { schema: { type: 'integer', format: 'int64' } } },
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      z.object({
        guestName: z.string(),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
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
                z.object({
                  lastLogin: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '403': {
          description: 'Password confirmation failed',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator(
      'json',
      z.object({ password: z.string().meta({ description: 'The password of the user' }) }),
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
                z.object({
                  enabled: z.boolean(),
                  apiVersion: z.string(),
                  endPoint: z.string(),
                  resourceTypes: z.array(
                    z.object({
                      name: z.string(),
                      shareTypes: z.array(z.string()),
                      protocols: z.object({ webdav: z.string() }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'OCM not supported',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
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
          content: { '*/*': { schema: resolver(z.file()) } },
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
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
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
      z.object({
        file: z.string().default('').exactOptional(),
        x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        forceIcon: z.stringbool().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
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
          content: { '*/*': { schema: resolver(z.file()) } },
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
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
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
      z.object({
        fileId: z.coerce.bigint().pipe(z.int64().min(1n)),
        x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        forceIcon: z.stringbool().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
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
    validator(
      'query',
      z.object({ mime: z.string().default('application/octet-stream').exactOptional() }),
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
          content: { '*/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Reference not found',
          content: { 'application/json': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ referenceId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.object({ wipe: z.boolean() })) } },
        },
        '404': {
          description: 'Device should not be wiped',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('json', z.object({ token: z.string().meta({ description: 'App password' }) })),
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
    validator('json', z.object({ token: z.string().meta({ description: 'App password' }) })),
    (c) => { throw new Error('Not implemented') },
  )
