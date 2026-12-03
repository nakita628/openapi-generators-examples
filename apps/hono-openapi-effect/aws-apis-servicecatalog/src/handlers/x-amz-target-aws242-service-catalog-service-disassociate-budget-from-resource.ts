import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  DisassociateBudgetFromResourceOutputSchema,
  DisassociateBudgetFromResourceInputSchema,
} from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDisassociateBudgetFromResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    describeRoute({
      operationId: 'DisassociateBudgetFromResource',
      description: 'Disassociates the specified budget from the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DisassociateBudgetFromResourceOutputSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AWS242ServiceCatalogService.DisassociateBudgetFromResource',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisassociateBudgetFromResourceInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
