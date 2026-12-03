import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VtexMapperRegistrationSchema, SendCategoryMappingToVtexMapperSchema } from '../components'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    tbValidator('param', Type.Object({ id: Type.Optional(Type.String({ default: '123456789' })) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SendCategoryMappingToVtexMapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    tbValidator('query', Type.Object({ an: Type.String({ examples: ['accountName'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', VtexMapperRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
