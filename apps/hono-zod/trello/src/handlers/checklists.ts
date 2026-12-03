import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    sValidator(
      'query',
      z.object({
        idCard: TrelloIDSchema,
        name: z.string().min(1).max(16384).exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
        fields: z.string().default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/checklists/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/checklists/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) })),
    sValidator(
      'query',
      z.object({
        value: z.union([
          z.union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ]),
          TrelloIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/board',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: z.enum(['all', 'name']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/checklists/:id/cards', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/checklists/:id/checkItems',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:id/checkItems',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        name: z.string().min(1).max(16384),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .default('bottom')
          .exactOptional(),
        checked: z.stringbool().default(false).exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    sValidator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    sValidator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
