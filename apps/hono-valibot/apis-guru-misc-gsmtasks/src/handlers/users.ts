import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  OnDutySchema,
  PatchedAuthenticatedUserUpdateSchema,
  UserActivationSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          format: v.picklist(['json', 'xml']),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    sValidator('json', AuthenticatedUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    sValidator('json', AuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    sValidator('json', PatchedAuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/activate/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    sValidator('json', UserActivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/on_duty/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/on_duty/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    sValidator('json', OnDutySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/on_duty/',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
