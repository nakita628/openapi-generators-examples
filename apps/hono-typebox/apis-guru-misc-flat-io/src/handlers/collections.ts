import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CollectionCreationSchema, CollectionModificationSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    tbValidator(
      'query',
      Type.Object({
        parent: Type.Optional(Type.String({ default: 'root' })),
        sort: Type.Optional(Type.Union([Type.Literal('creationDate'), Type.Literal('title')])),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(Type.String()),
        previous: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections', tbValidator('json', CollectionCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator('json', CollectionModificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sharingKey: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('creationDate'),
            Type.Literal('modificationDate'),
            Type.Literal('title'),
          ]),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(Type.String()),
        previous: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    tbValidator('param', Type.Object({ collection: Type.String(), score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    tbValidator('param', Type.Object({ collection: Type.String(), score: Type.String() })),
    tbValidator('query', Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
