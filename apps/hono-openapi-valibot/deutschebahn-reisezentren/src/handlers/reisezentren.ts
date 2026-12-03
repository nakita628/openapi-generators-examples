import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ name: v.string() }))),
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
      v.object({
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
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
      v.object({
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        dist: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
