import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CheckoutErrorResponseEntitySchema,
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from '../components'

export const verifyShopperTaxIdentificationHandler = new Hono().post(
  '/verifyShopperTaxIdentification',
  describeRoute({
    tags: ['Utility'],
    summary: "Verify the shopper's tax identification.",
    description:
      "In some countries, collecting and verifying tax information is required for regulatory compliance. Submit the shopper's tax identification for verification; when the verification succeeds, the response returns an opaque token that you submit in /payments.",
    operationId: 'post-verifyShopperTaxIdentification',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(VerifyShopperTaxIdentificationResponseSchema),
            ),
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(VerifyShopperTaxIdentificationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
