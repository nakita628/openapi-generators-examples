import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type(
                    type({
                      'blocking?': type("'enabled' | 'disabled' | 'failed' | 'unknown'").describe(
                        'Blocking status',
                      ),
                    }),
                  ).and(Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type(Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      'error?': type({
                        'key?': type('string').describe('Machine-readable error type'),
                        'message?': type('string').describe('Human-readable error message'),
                        'hint?': type('string | null').describe('Additional data (if available)'),
                      }),
                    }).describe('No JSON payload found'),
                  ).or(
                    type({
                      'error?': type({
                        'key?': type('string').describe('Machine-readable error type'),
                        'message?': type('string').describe('Human-readable error message'),
                        'hint?': type('string | null').describe('Additional data (if available)'),
                      }),
                    }).describe('Item to be modified is missing'),
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type(type({ 'blocking?': type('boolean').describe('Blocking status') })).and(
        type({
          'timer?': type('number | null').describe(
            'Remaining seconds until blocking mode is automatically changed',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
