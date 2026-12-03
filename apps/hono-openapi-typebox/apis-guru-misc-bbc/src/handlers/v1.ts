import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NitroSchema } from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/brands/:pid',
    describeRoute({
      description: 'Get raw brand',
      operationId: 'Get_Raw_brand',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw brand',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brands/:pid/franchises/',
    describeRoute({
      description: 'Get raw brand franchises',
      operationId: 'Get_Raw_brand franchises',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw brand franchise',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid',
    describeRoute({
      description: 'Get raw episode',
      operationId: 'Get_Raw_episode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw episode',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/ancestors/',
    describeRoute({
      description: 'Get raw ancestors',
      operationId: 'Get_Raw_ancestors',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw ancestors',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/formats/',
    describeRoute({
      description: 'Get raw formats',
      operationId: 'Get_Raw_formats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw formats',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/genre_groups/',
    describeRoute({
      description: 'Get raw genre groups',
      operationId: 'Get_Raw_genre_groups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw genre groups',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:pid',
    describeRoute({
      description: 'Get raw image',
      operationId: 'Get_Raw_image',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw image',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/master_brands/:mbid',
    describeRoute({
      description: 'Get raw masterbrand',
      operationId: 'Get_Raw_masterbrand',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw masterbrand',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mbid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/promotions/:pid',
    describeRoute({
      description: 'Get raw promotion',
      operationId: 'Get_Raw_promotion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NitroSchema)) },
          },
          description: 'Nitro response',
        },
      },
      summary: 'Get raw promotion',
      tags: ['Raw'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
