import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClerkErrorsResponse, UnprocessableEntityResponse, ProxyCheckResponse } from '../components'

export const proxyChecksHandler = new Hono().post(
  '/proxy_checks',
  describeRoute({
    summary: 'Verify the proxy configuration for your domain',
    description:
      "This endpoint can be used to validate that a proxy-enabled domain is operational.\nIt tries to verify that the proxy URL provided in the parameters maps to a functional proxy that can reach the Clerk Frontend API.\n\nYou can use this endpoint before you set a proxy URL for a domain. This way you can ensure that switching to proxy-based\nconfiguration will not lead to downtime for your instance.\n\nThe `proxy_url` parameter allows for testing proxy configurations for domains that don't have a proxy URL yet, or operate on\na different proxy URL than the one provided. It can also be used to re-validate a domain that is already configured to work with a proxy.",
    operationId: 'VerifyDomainProxy',
    tags: ['Proxy Checks'],
    responses: {
      '200': ProxyCheckResponse,
      '400': ClerkErrorsResponse,
      '422': UnprocessableEntityResponse,
    },
  }),
  validator(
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
