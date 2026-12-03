import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ProblemResponseSchema,
  ProductOfferingSchema,
  ProductOfferingPartialSchema,
} from '../components'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    describeRoute({
      description: 'List all (filtered) products-offerings available on the platform',
      operationId: 'product_offerings_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ProductOfferingPartialSchema).array()) },
          },
          description: 'List of: Polymorphic Product Offering',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/validation-error.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['product-offerings'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': "'exchange_lan' | 'p2p_vc' | 'mp2mp_vc' | 'p2mp_vc' | 'cloud_vc'",
        'name?': 'string',
        'handover_metro_area?': 'string',
        'handover_metro_area_network?': 'string',
        'service_metro_area?': 'string',
        'service_metro_area_network?': 'string',
        'service_provider?': 'string',
        'downgrade_allowed?': "'true' | 'true'",
        'upgrade_allowed?': "'true' | 'false'",
        'bandwidth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'physical_port_speed?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'service_provider_region?': 'string',
        'service_provider_pop?': 'string',
        'delivery_method?': "'dedicated' | 'shared'",
        'cloud_key?': 'string',
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product-offerings/:id',
    describeRoute({
      description: 'Get a single products-offering by id.',
      operationId: 'product_offerings_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductOfferingSchema) } },
          description: 'Polymorphic Product Offering',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?':
                        "'https://errors.ix-api.net/v2/authentication-error.html' | 'https://errors.ix-api.net/v2/signature-expired.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/permission-denied.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ProblemResponseSchema).and(
                    type({
                      'status?': 'unknown',
                      'title?': 'unknown',
                      'type?': "'https://errors.ix-api.net/v2/not-found.html'",
                    }),
                  ),
                ).and('unknown'),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['product-offerings'],
    }),
    validator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
