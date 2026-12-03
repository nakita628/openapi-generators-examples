import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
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
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Union([Type.Literal('application/json'), Type.Literal('application/vnd.flux')]),
        ),
      }),
    ),
    tbValidator('json', QuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
