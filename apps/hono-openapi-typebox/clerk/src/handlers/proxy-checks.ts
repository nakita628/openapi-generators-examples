import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClerkErrorsResponse, UnprocessableEntityResponse, ProxyCheckResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
