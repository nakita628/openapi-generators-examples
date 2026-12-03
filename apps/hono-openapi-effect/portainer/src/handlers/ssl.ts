import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(PortainerSSLSettingsSchema)),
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
    validator('json', Schema.toStandardSchemaV1(SslSslUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
