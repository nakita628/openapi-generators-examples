import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateUserRequestSchema,
  CreatenewappkeyRequestSchema,
  UpdateappkeyRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    sValidator(
      'query',
      v.object({
        numItems: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        sort: v.optional(v.string(), 'name'),
        sortType: v.optional(v.string(), 'ASC'),
      }),
    ),
    sValidator('header', v.object({ 'content-type': v.optional(v.string(), 'application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    sValidator(
      'query',
      v.object({
        numItems: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        sort: v.optional(v.string(), 'id'),
        sortType: v.optional(v.string(), 'ASC'),
      }),
    ),
    sValidator('header', v.object({ 'content-type': v.optional(v.string(), 'application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/license-manager/users', sValidator('json', CreateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/license-manager/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description('Array containing IDs of the roles'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    sValidator('param', v.object({ userId: v.string(), roleId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/vlm/account', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/account/stores', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vlm/appkeys',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/vlm/appkeys', sValidator('json', CreatenewappkeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/vlm/appkeys/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateappkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
