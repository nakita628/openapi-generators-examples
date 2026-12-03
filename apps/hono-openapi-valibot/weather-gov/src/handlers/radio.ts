import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ cursor: v.string() }))),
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
    validator('param', v.object({ callSign: v.string() })),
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
    validator('param', v.object({ callSign: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
