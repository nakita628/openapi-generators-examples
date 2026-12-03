import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const validateHandler = new Hono().get(
  '/validate',
  describeRoute({
    description:
      'Endpoint used to test the validity and some basic information about a specific API Key.',
    operationId: 'getValidity',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                  .meta({
                    description:
                      'The basic response containing the unique ID of the request and the response status',
                  }),
                z.object({
                  data: z
                    .object({ permissions: z.array(z.string()) })
                    .meta({ description: 'Validation of API Key' }),
                }),
              ),
            ),
          },
        },
        description: 'Key validation',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                  .meta({
                    description:
                      'The basic response containing the unique ID of the request and the response status',
                  }),
                z
                  .object({ message: z.string() })
                  .meta({ description: 'The message specifies what is done' }),
              ),
            ),
          },
        },
        description: 'No API Key was provided or the key is not authorised to perform the action',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                  .meta({
                    description:
                      'The basic response containing the unique ID of the request and the response status',
                  }),
                z
                  .object({ message: z.string() })
                  .meta({ description: 'The message specifies what is done' }),
              ),
            ),
          },
        },
        description: 'The API Key provided is currently not enabled',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '429': {
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                  .meta({
                    description:
                      'The basic response containing the unique ID of the request and the response status',
                  }),
                z
                  .object({ message: z.string() })
                  .meta({ description: 'The message specifies what is done' }),
              ),
            ),
          },
        },
        description: 'Too many API requests were send',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
                  .meta({
                    description:
                      'The basic response containing the unique ID of the request and the response status',
                  }),
                z
                  .object({ message: z.string() })
                  .meta({ description: 'The message specifies what is done' }),
              ),
            ),
          },
        },
        description: 'An unexpected error occurred',
        headers: {
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Validate API key',
    tags: ['Validation'],
  }),
  (c) => { throw new Error('Not implemented') },
)
