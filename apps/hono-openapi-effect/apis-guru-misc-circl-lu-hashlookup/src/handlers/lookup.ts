import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const lookupHandler = new Hono()
  .get(
    '/lookup/md5/:md5',
    describeRoute({
      description: 'Lookup MD5.',
      operationId: 'get_lookup_md5',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'MD5 value incorrect, expecting a MD5 value in hex format' },
        '404': { description: 'Non existing MD5' },
      },
      tags: ['default'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ md5: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha1/:sha1',
    describeRoute({
      description: 'Lookup SHA-1.',
      operationId: 'get_lookup_sha1',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'SHA1 value incorrect, expecting a SHA1 value in hex format' },
        '404': { description: 'Non existing SHA1' },
      },
      tags: ['default'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sha1: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha256/:sha256',
    describeRoute({
      description: 'Lookup SHA-256.',
      operationId: 'get_lookup_sha256',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'SHA-256 value incorrect, expecting a SHA-256 value in hex format' },
        '404': { description: 'Non existing SHA-256' },
      },
      tags: ['default'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sha256: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
