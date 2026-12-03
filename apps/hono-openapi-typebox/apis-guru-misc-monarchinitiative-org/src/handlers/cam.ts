import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationSchema } from '../components'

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

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    describeRoute({
      operationId: 'get_activity_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models',
      tags: ['cam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instance/:id',
    describeRoute({
      operationId: 'get_instance_object',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['cam'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/instances',
    describeRoute({
      operationId: 'get_model_instances',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all instances',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model',
    describeRoute({
      operationId: 'get_model_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of ALL models',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/contributors',
    describeRoute({
      operationId: 'get_model_contributors',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all contributors across all models',
      tags: ['cam'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/properties',
    describeRoute({
      operationId: 'get_model_properties',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of all properties used across all models',
      tags: ['cam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/property_values',
    describeRoute({
      operationId: 'get_model_property_values',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list property-values for all models',
      tags: ['cam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/query',
    describeRoute({
      operationId: 'get_model_query',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models matching query',
      tags: ['cam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/model/:id',
    describeRoute({
      operationId: 'get_model_object',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns a complete model',
      tags: ['cam'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cam/physical_interaction',
    describeRoute({
      operationId: 'get_physical_interaction',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns list of models',
      tags: ['cam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
