import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountApiKeyCreateRequestSchema, AccountApiKeyUpdateRequestSchema } from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/api_key',
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_key',
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    sValidator('json', AccountApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
      }),
    ),
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
      }),
    ),
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    sValidator('json', AccountApiKeyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_key/:api_key_id',
    sValidator(
      'param',
      z.object({
        api_key_id: z
          .string()
          .regex(/^[0-9a-fA-F]{40}$/)
          .length(40),
      }),
    ),
    sValidator('query', z.object({ account_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
