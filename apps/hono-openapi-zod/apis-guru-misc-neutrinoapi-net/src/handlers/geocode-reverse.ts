import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, GeocodeReverseResponseSchema } from '../components'

export const geocodeReverseHandler = new Hono().get(
  '/geocode-reverse',
  describeRoute({
    deprecated: false,
    description:
      'Convert a geographic coordinate (latitude and longitude) into a real world address',
    operationId: 'GeocodeReverse',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GeocodeReverseResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Geocode Reverse',
    tags: ['Geolocation'],
  }),
  validator(
    'query',
    z.object({
      latitude: z.string(),
      longitude: z.string(),
      'language-code': z.string().default('en').exactOptional(),
      zoom: z.string().default('address').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
