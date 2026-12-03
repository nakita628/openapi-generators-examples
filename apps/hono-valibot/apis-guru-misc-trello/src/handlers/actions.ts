import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ActionsSchema, ActionsTextSchema } from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:idAction',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.string(), 'all'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', ActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/display',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/entities',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction/text',
    sValidator('param', v.object({ idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', ActionsTextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/:field',
    sValidator('param', v.object({ idAction: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
