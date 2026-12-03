import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    sValidator(
      'param',
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        idp_name: z
          .string()
          .regex(/[a-z0-9_]+/)
          .min(1),
      }),
    ),
    sValidator(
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
    sValidator(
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
