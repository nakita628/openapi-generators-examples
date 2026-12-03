import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { JsonObjectSchema } from '../components'

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    tbValidator(
      'query',
      Type.Object({
        facet: Type.Array(Type.String()),
        filter: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    tbValidator(
      'json',
      Type.Object({ facets: Type.Array(Type.String()), query: Type.Optional(JsonObjectSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
