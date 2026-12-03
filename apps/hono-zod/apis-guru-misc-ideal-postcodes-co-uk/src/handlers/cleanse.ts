import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyParamSchema } from '../components'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  sValidator('query', z.object({ api_key: ApiKeyParamSchema.exactOptional() })),
  sValidator(
    'json',
    z.object({
      query: z
        .string()
        .meta({
          description: 'Freeform address input to cleanse\n',
          examples: ['10 Downing Street, London, SW2A 2BN'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
