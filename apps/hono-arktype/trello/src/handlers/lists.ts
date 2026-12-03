import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrelloIDSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idBoard?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    sValidator(
      'query',
      type({
        name: 'string',
        idBoard: TrelloIDSchema,
        'idListSource?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lists/:id/archiveAllCards', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/lists/:id/moveAllCards',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/closed',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'value?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/idBoard',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/:field',
    sValidator('param', type({ id: TrelloIDSchema, field: "'name' | 'pos' | 'subscribed'" })),
    sValidator(
      'query',
      type({
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The new name for the List'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('The new position for the List'),
            type("'top' | 'bottom'").describe('The new position for the List'),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/actions',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/board',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:id/cards', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
