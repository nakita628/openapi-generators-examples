import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ fields: z.string().default('name,closed,idBoard,pos').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
        subscribed: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        idBoard: TrelloIDSchema,
        idListSource: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:id/archiveAllCards',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:id/moveAllCards',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/closed',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/idBoard',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/:field',
    sValidator(
      'param',
      z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos', 'subscribed']) }),
    ),
    sValidator(
      'query',
      z.object({
        value: z
          .union([
            z.string().meta({ description: 'The new name for the List' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'The new position for the List' }),
            z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
            z.stringbool(),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/actions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/board',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:id/cards', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
