import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      blocking: v.pipe(
                        v.picklist(['enabled', 'disabled', 'failed', 'unknown']),
                        v.description('Blocking status'),
                        v.metadata({ examples: ['enabled'] }),
                      ),
                    }),
                  ),
                  v.lazy(
                    () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(
                    () => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0,
                  ),
                  v.lazy(
                    () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          error: v.partial(
                            v.object({
                              key: v.pipe(
                                v.string(),
                                v.description('Machine-readable error type'),
                                v.metadata({ examples: ['bad_request'] }),
                              ),
                              message: v.pipe(
                                v.string(),
                                v.description('Human-readable error message'),
                                v.metadata({
                                  examples: ['Invalid request body data (no valid JSON)'],
                                }),
                              ),
                              hint: v.pipe(
                                v.nullable(v.string()),
                                v.description('Additional data (if available)'),
                                v.metadata({ examples: [null] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      v.description('No JSON payload found'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          error: v.partial(
                            v.object({
                              key: v.pipe(
                                v.string(),
                                v.description('Machine-readable error type'),
                                v.metadata({ examples: ['body_error'] }),
                              ),
                              message: v.pipe(
                                v.string(),
                                v.description('Human-readable error message'),
                                v.metadata({
                                  examples: ['No \\"blocking\\" boolean in body data'],
                                }),
                              ),
                              hint: v.pipe(
                                v.nullable(v.string()),
                                v.description('Additional data (if available)'),
                                v.metadata({ examples: [null] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      v.description('Item to be modified is missing'),
                    ),
                  ]),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.intersect([
        v.object({
          blocking: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Blocking status'),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.partial(
          v.object({
            timer: v.pipe(
              v.nullable(v.number()),
              v.description('Remaining seconds until blocking mode is automatically changed'),
              v.metadata({ examples: [15] }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
