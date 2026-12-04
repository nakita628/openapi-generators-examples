import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      ],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
      ],
    }),
    validator(
      'param',
      v.object({ taxRateGroupId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
