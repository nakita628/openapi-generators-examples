import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AuthenticationProviderCreateSchema,
  UpdateAuthenticationProviderRequestSchema,
} from '../components'

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authentication_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication_providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateAuthenticationProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
