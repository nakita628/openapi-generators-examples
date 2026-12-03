import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const requirementTypesHandler = new Hono()
  .get(
    '/requirement_types',
    tbValidator(
      'query',
      Type.Object({
        'filter[name][contains]': Type.Optional(Type.String({ examples: ['utility bill'] })),
        'sort[]': Type.Optional(
          Type.Union(
            [Type.Literal('created_at'), Type.Literal('name'), Type.Literal('updated_at')],
            { examples: ['country_code'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requirement_types/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
