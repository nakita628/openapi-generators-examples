import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AftermarketListingActionSchema,
  AftermarketListingExpiryCreateSchema,
  ErrorSchema,
  ErrorLimitSchema,
} from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    describeRoute({
      operationId: 'deleteListings',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: '\tRequired parameters must be specified in correct format',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Remove listings from GoDaddy Auction',
      tags: ['v1'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    describeRoute({
      operationId: 'addExpiryListings',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AftermarketListingActionSchema)),
            },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '422': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Required parameters must be specified in correct format<br>Too many Listings provided<br>Invalid Losing Registrar Id',
        },
        '429': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Add expiry listings into GoDaddy Auction',
      tags: ['v1'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(AftermarketListingExpiryCreateSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
