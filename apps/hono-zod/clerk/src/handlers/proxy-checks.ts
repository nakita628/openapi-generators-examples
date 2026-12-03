import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  sValidator(
    'json',
    z.object({
      domain_id: z
        .string()
        .meta({ description: 'The ID of the domain that will be updated.' })
        .exactOptional(),
      proxy_url: z
        .string()
        .meta({
          description:
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
