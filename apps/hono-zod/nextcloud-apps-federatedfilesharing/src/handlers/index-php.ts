import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  sValidator(
    'json',
    z.object({
      shareWith: z.string().meta({ description: 'Username to share with' }),
      token: z.string().meta({ description: 'Token of the share' }),
      password: z
        .string()
        .default('')
        .meta({ description: 'Password of the share' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
