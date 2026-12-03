import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the domain that will be updated.' }),
        ),
        proxy_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
