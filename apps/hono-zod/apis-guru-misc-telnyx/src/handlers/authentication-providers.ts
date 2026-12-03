import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AuthenticationProviderCreateSchema,
  UpdateAuthenticationProviderRequestSchema,
} from '../components'

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            '-name',
            'short_name',
            '-short_name',
            'active',
            '-active',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication_providers',
    sValidator('json', AuthenticationProviderCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication_providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateAuthenticationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
