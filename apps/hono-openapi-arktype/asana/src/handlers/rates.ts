import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RateRequestSchema,
  RateUpdateRequestSchema,
  RateResponseSchema,
  RateOrPlaceholderCompactSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const ratesHandler = new Hono()
  .get(
    '/rates',
    describeRoute({
      summary: 'Get multiple rates',
      description:
        'Returns a list of `rate` records. The possible types for `parent` in this request are `project`. An additional `resource` (`user` GID or `placeholder` GID) can be passed in to filter to a specific rate.\n\nModifying placeholder rates is only available for Enterprise and Enterprise+ users.',
      tags: ['Rates'],
      operationId: 'getRates',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested rates.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(RateOrPlaceholderCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent?': 'string',
        'resource?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'offset' | 'path' | 'uri'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rates',
    describeRoute({
      summary: 'Create a rate',
      description: 'Creates a new rate for a `parent` + `resource` combination.',
      tags: ['Rates'],
      operationId: 'createRate',
      responses: {
        '201': {
          description: 'Successfully created a new rate.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': RateResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      }),
    ),
    validator('json', type({ 'data?': RateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rates/:rate_gid',
    describeRoute({
      summary: 'Get a rate',
      description: 'Returns the complete rate record for a single rate.',
      tags: ['Rates'],
      operationId: 'getRate',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single rate.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': RateResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ rate_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rates/:rate_gid',
    describeRoute({
      summary: 'Update a rate',
      description:
        'An existing rate can be updated by making a PUT request on the URL for\nthat rate. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `rate` field.)\n\nReturns the complete updated rate record.',
      tags: ['Rates'],
      operationId: 'updateRate',
      responses: {
        '200': {
          description: 'Successfully updated the rate.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': RateResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ rate_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'currency_code' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'rate' | 'resource' | 'resource.name'",
          ).array(),
        ),
      }),
    ),
    validator('json', type({ 'data?': RateUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rates/:rate_gid',
    describeRoute({
      summary: 'Delete a rate',
      description: 'Deletes a rate.',
      tags: ['Rates'],
      operationId: 'deleteRate',
      responses: {
        '200': {
          description: 'Successfully deleted the rate.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ rate_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
