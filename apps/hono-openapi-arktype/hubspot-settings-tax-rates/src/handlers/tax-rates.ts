import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionResponsePublicTaxRateGroupForwardPagingSchema,
  PublicTaxRateGroupSchema,
  ErrorResponse,
} from '../components'

export const taxRatesHandler = new Hono()
  .get(
    '/tax-rates/2026-09/tax-rates',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get all tax rates',
      description:
        'Retrieve a paginated list of all tax rates set up in the account tax rate library',
      operationId: 'get-/tax-rates/2026-09/tax-rates',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicTaxRateGroupForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['tax_rates.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    }),
    validator(
      'query',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tax-rates/2026-09/tax-rates/:taxRateGroupId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get a specific tax rate',
      description: 'Retrieve a specific tax rate by its `taxRateGroupId`.',
      operationId: 'get-/tax-rates/2026-09/tax-rates/{taxRateGroupId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTaxRateGroupSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cpq.quotes.write'] },
        { oauth2: ['crm.objects.quotes.read'] },
        { oauth2: ['tax_rates.read'] },
        { oauth2: ['crm.objects.quotes.write'] },
        { oauth2: ['cpq.quotes.read'] },
      ],
    }),
    validator('param', type({ taxRateGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
