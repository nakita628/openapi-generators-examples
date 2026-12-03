import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  tbValidator(
    'json',
    Type.Object({
      domain_id: Type.Optional(
        Type.String({ description: 'The ID of the domain that will be updated.' }),
      ),
      proxy_url: Type.Optional(
        Type.String({
          description:
            'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
