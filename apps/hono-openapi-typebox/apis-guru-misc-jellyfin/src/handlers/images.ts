import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ImageByNameInfoSchema, ProblemDetailsSchema } from '../components'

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

export const imagesHandler = new Hono()
  .get(
    '/Images/General',
    describeRoute({
      operationId: 'GetGeneralImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
          },
          description: 'Retrieved list of images.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all general images.',
      tags: ['ImageByName'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/General/:name/:type',
    describeRoute({
      operationId: 'GetGeneralImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get General Image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the image.' }),
          type: Type.String({ description: 'Image Type (primary, backdrop, logo, etc).' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/MediaInfo',
    describeRoute({
      operationId: 'GetMediaInfoImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
          },
          description: 'Image list retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all media info images.',
      tags: ['ImageByName'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/MediaInfo/:theme/:name',
    describeRoute({
      operationId: 'GetMediaInfoImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get media info image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          theme: Type.String({ description: 'The theme to get the image from.' }),
          name: Type.String({ description: 'The name of the image.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Ratings',
    describeRoute({
      operationId: 'GetRatingImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImageByNameInfoSchema))),
            },
          },
          description: 'Retrieved list of images.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get all general images.',
      tags: ['ImageByName'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Ratings/:theme/:name',
    describeRoute({
      operationId: 'GetRatingImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get rating image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          theme: Type.String({ description: 'The theme to get the image from.' }),
          name: Type.String({ description: 'The name of the image.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    describeRoute({
      operationId: 'GetRemoteImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Remote image returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Remote image not found.',
        },
      },
      summary: 'Gets a remote image.',
      tags: ['RemoteImage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ imageUrl: Type.String({ format: 'uri', description: 'The image url.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
