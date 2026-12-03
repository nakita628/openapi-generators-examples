import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, TravelCenterSchema, TravelCenterListSchema } from '../components'

export const reisezentrenHandler = new Hono()
  .get(
    '/reisezentren',
    describeRoute({
      description: 'Get all station infos',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TravelCenterListSchema) } },
          description: 'List has been created',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'No travel centers could be found matching the given name',
        },
        '416': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Filtering required - specify a name fragment of at least 3 characters',
        },
      },
      summary: 'Get all station infos',
    }),
    validator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reisezentren/loc/:lat/:lon',
    describeRoute({
      description: 'Get information about a station near a location',
      operationId: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TravelCenterSchema) } },
          description: 'A station was found',
        },
      },
      summary: 'Get information about a station near a location',
    }),
    validator(
      'param',
      z.object({
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        lon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reisezentren/loc/:lat/:lon/:dist',
    describeRoute({
      description: 'Get stations in a given radius',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TravelCenterSchema) } },
          description: 'A station was found',
        },
      },
      summary: 'Get stations in a given radius',
    }),
    validator(
      'param',
      z.object({
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        lon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        dist: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reisezentren/:id',
    describeRoute({
      description: 'Get information about a specific station',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(TravelCenterSchema) } },
          description: 'The travel center was found',
        },
        '404': {
          content: { '*/*': { schema: resolver(ErrorSchema) } },
          description: 'No travel center found',
        },
      },
      summary: 'Get information about a specific station',
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
