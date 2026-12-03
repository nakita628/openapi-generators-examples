import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VtexMapperRegistrationSchema, SendCategoryMappingToVtexMapperSchema } from '../components'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    sValidator('param', z.object({ id: z.string().default('123456789') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SendCategoryMappingToVtexMapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    sValidator('query', z.object({ an: z.string().meta({ examples: ['accountName'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', VtexMapperRegistrationSchema),
    (c) => { throw new Error('Not implemented') },
  )
