import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ImageByNameInfoSchema, ProblemDetailsSchema } from '../components'

export const imagesHandler = new Hono()
  .get(
    '/Images/General',
    describeRoute({
      operationId: 'GetGeneralImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the image.' }),
          type: Schema.String.annotate({
            description: 'Image Type (primary, backdrop, logo, etc).',
          }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ImageByNameInfoSchema))),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Remote image returned.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { description: 'The image url.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
