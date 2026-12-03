import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    tbValidator(
      'query',
      Type.Object({
        date: Type.String(),
        'date-format': Type.Optional(
          Type.Union(
            [
              Type.Literal('YYYY-MM-DD'),
              Type.Literal('YYYY-DD-MM'),
              Type.Literal('DD-MM-YYYY'),
              Type.Literal('MM-DD-YYYY'),
            ],
            { default: 'YYYY-MM-DD' },
          ),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    tbValidator(
      'query',
      Type.Object({
        code: Type.String(),
        date: Type.String(),
        'date-format': Type.Optional(
          Type.Union(
            [
              Type.Literal('YYYY-MM-DD'),
              Type.Literal('YYYY-DD-MM'),
              Type.Literal('DD-MM-YYYY'),
              Type.Literal('MM-DD-YYYY'),
            ],
            { default: 'YYYY-MM-DD' },
          ),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        date: Type.String(),
        'date-format': Type.Optional(
          Type.Union(
            [
              Type.Literal('YYYY-MM-DD'),
              Type.Literal('YYYY-DD-MM'),
              Type.Literal('DD-MM-YYYY'),
              Type.Literal('MM-DD-YYYY'),
            ],
            { default: 'YYYY-MM-DD' },
          ),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        'date-format': Type.Optional(
          Type.Union(
            [
              Type.Literal('YYYY-MM-DD'),
              Type.Literal('YYYY-DD-MM'),
              Type.Literal('DD-MM-YYYY'),
              Type.Literal('MM-DD-YYYY'),
            ],
            { default: 'YYYY-MM-DD' },
          ),
        ),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
