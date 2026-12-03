import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponse } from '../components'

export const radioHandler = new Hono()
  .get(
    '/radio',
    describeRoute({
      description: 'Returns a collection of transmitters',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'transmitters',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign',
    describeRoute({
      description: 'Returns a single transmitter',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'transmitter',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ callSign: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign/broadcast',
    describeRoute({
      description: 'Returns NOAA Weather Radio broadcast script for a transmitter',
      externalDocs: { url: 'https://www.w3.org/TR/speech-synthesis/' },
      operationId: 'area_radio',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ssml+xml': { schema: {} } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ callSign: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
