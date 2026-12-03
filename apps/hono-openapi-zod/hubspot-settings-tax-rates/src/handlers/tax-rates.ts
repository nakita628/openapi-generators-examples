import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        active: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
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
    validator('param', z.object({ taxRateGroupId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
