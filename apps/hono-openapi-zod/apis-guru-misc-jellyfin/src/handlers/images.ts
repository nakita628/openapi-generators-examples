import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ImageByNameInfoSchema, ProblemDetailsSchema } from '../components'

export const imagesHandler = new Hono()
  .get(
    '/Images/General',
    describeRoute({
      operationId: 'GetGeneralImages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ImageByNameInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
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
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/octet-stream': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get General Image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'The name of the image.' }),
        type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
      }),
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
            'application/json': { schema: resolver(z.array(ImageByNameInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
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
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/octet-stream': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get media info image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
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
            'application/json': { schema: resolver(z.array(ImageByNameInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ImageByNameInfoSchema)),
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
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream retrieved.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/octet-stream': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Image not found.',
        },
      },
      summary: 'Get rating image.',
      tags: ['ImageByName'],
    }),
    validator(
      'param',
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    describeRoute({
      operationId: 'GetRemoteImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Remote image returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/octet-stream': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Remote image not found.',
        },
      },
      summary: 'Gets a remote image.',
      tags: ['RemoteImage'],
    }),
    validator('query', z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
