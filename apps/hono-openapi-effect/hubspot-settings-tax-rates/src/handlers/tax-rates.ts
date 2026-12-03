import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicTaxRateGroupForwardPagingSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicTaxRateGroupSchema)),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateGroupId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
