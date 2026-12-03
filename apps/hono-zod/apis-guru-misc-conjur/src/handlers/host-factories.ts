import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  sValidator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
    }),
  ),
  sValidator(
    'form',
    z
      .object({
        annotations: z
          .object({})
          .meta({
            description: 'Annotations to apply to the new host',
            examples: [{ description: 'new db host', puppet: 'true' }],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Identifier of the host to be created. It will be created within the account of the host factory.',
            examples: ['my-new-host'],
          }),
      })
      .meta({ examples: [{ id: 'new-host' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
