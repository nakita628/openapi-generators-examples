import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../components'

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

export const sslHandler = new Hono()
  .get(
    '/ssl',
    describeRoute({
      description: 'Retrieve the ssl settings.\n**Access policy**: administrator',
      operationId: 'SSLInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortainerSSLSettingsSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access settings' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect the ssl settings',
      tags: ['ssl'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ssl',
    describeRoute({
      description: 'Update the ssl settings.\n**Access policy**: administrator',
      operationId: 'SSLUpdate',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access settings' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update the ssl settings',
      tags: ['ssl'],
    }),
    validator('json', toStandardSchemaV1(SslSslUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
