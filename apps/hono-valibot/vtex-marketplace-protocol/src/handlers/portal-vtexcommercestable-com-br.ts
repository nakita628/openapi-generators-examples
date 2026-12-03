import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VtexMapperRegistrationSchema, SendCategoryMappingToVtexMapperSchema } from '../components'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    sValidator('param', v.object({ id: v.optional(v.string(), '123456789') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SendCategoryMappingToVtexMapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['accountName'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', VtexMapperRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
