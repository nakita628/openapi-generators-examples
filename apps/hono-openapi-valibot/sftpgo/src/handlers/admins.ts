import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AdminSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const adminsHandler = new Hono()
  .get(
    '/admins',
    describeRoute({
      tags: ['admins'],
      summary: 'Get admins',
      description:
        'Returns an array with one or more admins. For security reasons hashed passwords are omitted in the response',
      operationId: 'get_admins',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(v.array(AdminSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins',
    describeRoute({
      tags: ['admins'],
      summary: 'Add admin',
      description:
        'Adds a new admin. Recovery codes and TOTP configuration cannot be set using this API: each admin must use the specific APIs',
      operationId: 'add_admin',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(AdminSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/:username',
    describeRoute({
      tags: ['admins'],
      summary: 'Find admins by username',
      description:
        'Returns the admin with the given username, if it exists. For security reasons the hashed password is omitted in the response',
      operationId: 'get_admin_by_username',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(AdminSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admins/:username',
    describeRoute({
      tags: ['admins'],
      summary: 'Update admin',
      description:
        'Updates an existing admin. Recovery codes and TOTP configuration cannot be set/updated using this API: each admin must use the specific APIs. You are not allowed to update the admin impersonated using an API key',
      operationId: 'update_admin',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Admin updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    validator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admins/:username',
    describeRoute({
      tags: ['admins'],
      summary: 'Delete admin',
      description: 'Deletes an existing admin',
      operationId: 'delete_admin',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Admin deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admins/:username/2fa/disable',
    describeRoute({
      tags: ['admins'],
      summary: 'Disable second factor authentication',
      description:
        'Disables second factor authentication for the given admin. This API must be used if the admin loses access to their second factor auth device and has no recovery codes',
      operationId: 'disable_admin_2fa',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: '2FA disabled' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/forgot-password',
    describeRoute({
      security: [],
      tags: ['admins'],
      summary: 'Send a password reset code by email',
      description:
        'You must set up an SMTP server. SFTPGo will send a code via email to reset the password if the specified admin exists and has a valid email address. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing admins',
      operationId: 'admin_forgot_password',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/reset-password',
    describeRoute({
      security: [],
      tags: ['admins'],
      summary: 'Reset the password',
      description: 'Set a new password using the code received via email',
      operationId: 'admin_reset_password',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ username: v.string() })),
    validator('json', v.partial(v.object({ code: v.string(), password: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
