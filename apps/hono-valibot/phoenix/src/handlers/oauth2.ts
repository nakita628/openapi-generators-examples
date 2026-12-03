import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    sValidator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({ idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)) }),
    ),
    sValidator(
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
    sValidator(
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
