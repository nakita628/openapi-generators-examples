import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema } from '../components'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    describeRoute({
      summary: 'Login',
      operationId: 'login_oauth2__idp_name__login_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          returnUrl: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/:idp_name/login',
    describeRoute({
      summary: 'Login',
      operationId: 'login_oauth2__idp_name__login_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          returnUrl: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/:idp_name/tokens',
    describeRoute({
      summary: 'Create Tokens',
      operationId: 'create_tokens_oauth2__idp_name__tokens_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    validator(
      'query',
      v.object({
        state: v.string(),
        code: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        error: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        error_description: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'cookie',
      v.object({
        'phoenix-oauth2-state': v.string(),
        'phoenix-oauth2-login-context': v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        'phoenix-oauth2-nonce': v.string(),
        'phoenix-oauth2-code-verifier': v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
