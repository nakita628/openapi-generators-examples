import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    describeRoute({
      operationId: 'postPath',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'jcr:primaryType': Schema.String, ':name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    describeRoute({
      operationId: 'getNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    describeRoute({
      operationId: 'postNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ':operation': Schema.optionalKey(Schema.String),
          deleteAuthorizable: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    describeRoute({
      operationId: 'deleteNode',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    describeRoute({
      operationId: 'postNodeRw',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ addMembers: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
