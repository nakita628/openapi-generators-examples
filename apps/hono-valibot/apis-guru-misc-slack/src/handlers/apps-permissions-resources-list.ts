import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsPermissionsResourcesListHandler = new Hono().get(
  '/apps.permissions.resources.list',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
