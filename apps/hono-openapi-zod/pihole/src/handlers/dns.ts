import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const dnsHandler = new Hono()
  .get(
    '/dns/blocking',
    describeRoute({
      summary: 'Get current blocking status',
      tags: ['DNS control'],
      operationId: 'get_blocking',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.object({
                      blocking: z
                        .enum(['enabled', 'disabled', 'failed', 'unknown'])
                        .meta({ description: 'Blocking status', examples: ['enabled'] })
                        .exactOptional(),
                    }),
                    z.lazy(
                      () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                    ),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/blocking',
    describeRoute({
      summary: 'Change current blocking status',
      tags: ['DNS control'],
      operationId: 'set_blocking',
      description:
        'Change the current blocking mode by setting `blocking` to the desired value.\nThe optional `timer` object may used to set a timer. Once this timer elapsed, the opposite blocking mode is automatically set.\nFor instance, you can request `{blocking: false, timer: 60}` to disable Pi-hole for one minute.\nBlocking will be automatically resumed afterwards.\n\nYou can terminate a possibly running timer by setting `timer` to `null` (the set mode becomes permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.lazy(
                      () => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0,
                    ),
                    z.lazy(
                      () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                    ),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.xor([
                    z
                      .object({
                        error: z
                          .object({
                            key: z
                              .string()
                              .meta({
                                description: 'Machine-readable error type',
                                examples: ['bad_request'],
                              })
                              .exactOptional(),
                            message: z
                              .string()
                              .meta({
                                description: 'Human-readable error message',
                                examples: ['Invalid request body data (no valid JSON)'],
                              })
                              .exactOptional(),
                            hint: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'Additional data (if available)',
                                examples: [null],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'No JSON payload found' }),
                    z
                      .object({
                        error: z
                          .object({
                            key: z
                              .string()
                              .meta({
                                description: 'Machine-readable error type',
                                examples: ['body_error'],
                              })
                              .exactOptional(),
                            message: z
                              .string()
                              .meta({
                                description: 'Human-readable error message',
                                examples: ['No \\"blocking\\" boolean in body data'],
                              })
                              .exactOptional(),
                            hint: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'Additional data (if available)',
                                examples: [null],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Item to be modified is missing' }),
                  ]),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.intersection(
        z.object({
          blocking: z
            .boolean()
            .default(true)
            .meta({ description: 'Blocking status', examples: [true] })
            .exactOptional(),
        }),
        z.object({
          timer: z
            .number()
            .nullable()
            .meta({
              description: 'Remaining seconds until blocking mode is automatically changed',
              examples: [15],
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
