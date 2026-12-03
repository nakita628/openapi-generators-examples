import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    validator(
      'query',
      z.object({
        returnUrl: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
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
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    validator(
      'query',
      z.object({
        returnUrl: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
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
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    validator(
      'query',
      z.object({
        state: z.string(),
        code: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        error: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        error_description: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    validator(
      'cookie',
      z.object({
        'phoenix-oauth2-state': z.string(),
        'phoenix-oauth2-login-context': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        'phoenix-oauth2-nonce': z.string(),
        'phoenix-oauth2-code-verifier': z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
