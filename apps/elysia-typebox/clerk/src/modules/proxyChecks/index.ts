import { Elysia } from 'elysia'
import { ClerkErrorSchema, ClerkErrorsSchema, ProxyCheckSchema } from '../../components/schemas'
import { ProxyChecksModel } from './model'

export const proxyChecks = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    ProxyCheck: ProxyCheckSchema,
  })
  .post('/proxy_checks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProxyChecksModel.VerifyDomainProxyBody,
    response: { 200: 'ProxyCheck', 400: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Proxy Checks'],
      summary: 'Verify the proxy configuration for your domain',
      description:
        "This endpoint can be used to validate that a proxy-enabled domain is operational.\nIt tries to verify that the proxy URL provided in the parameters maps to a functional proxy that can reach the Clerk Frontend API.\n\nYou can use this endpoint before you set a proxy URL for a domain. This way you can ensure that switching to proxy-based\nconfiguration will not lead to downtime for your instance.\n\nThe `proxy_url` parameter allows for testing proxy configurations for domains that don't have a proxy URL yet, or operate on\na different proxy URL than the one provided. It can also be used to re-validate a domain that is already configured to work with a proxy.",
      operationId: 'VerifyDomainProxy',
    },
  })
