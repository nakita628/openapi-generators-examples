import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        numItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sort: z.string().default('name').exactOptional(),
        sortType: z.string().default('ASC').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'content-type': z.string().default('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    sValidator(
      'query',
      z.object({
        numItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sort: z.string().default('id').exactOptional(),
        sortType: z.string().default('ASC').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'content-type': z.string().default('application/json') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/license-manager/users', sValidator('json', CreateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/license-manager/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.array(z.int32()).meta({ description: 'Array containing IDs of the roles' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    sValidator('param', z.object({ userId: z.string(), roleId: z.string() })),
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/vlm/account', (c) => { throw new Error('Not implemented') })
  .get('/api/vlm/account/stores', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/vlm/appkeys',
    sValidator(
      'header',
      z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/vlm/appkeys', sValidator('json', CreatenewappkeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/vlm/appkeys/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateappkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
