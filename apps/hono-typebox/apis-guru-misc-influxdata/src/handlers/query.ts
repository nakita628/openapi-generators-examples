import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InfluxQLQuerySchema, LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query',
    tbValidator(
      'query',
      Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'accept-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/vnd.flux')]),
        ),
      }),
    ),
    tbValidator('json', Type.Union([QuerySchema, InfluxQLQuerySchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.Literal('application/json')),
      }),
    ),
    tbValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/ast',
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.Literal('application/json')),
      }),
    ),
    tbValidator('json', LanguageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
