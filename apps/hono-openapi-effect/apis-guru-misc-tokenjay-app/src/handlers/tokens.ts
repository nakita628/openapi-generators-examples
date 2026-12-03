import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CheckResponseSchema, GenuineTokenSchema, TokenPriceSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    describeRoute({
      operationId: 'checkToken',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(CheckResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Check a token verification',
      tags: ['tokenVerification'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String, tokenName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/listBlocked',
    describeRoute({
      operationId: 'listBlocked',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all blocked tokens',
      tags: ['tokenVerification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/listGenuine',
    describeRoute({
      operationId: 'listGenuine',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GenuineTokenSchema))),
            },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all genuine tokens known',
      tags: ['tokenVerification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/prices/all',
    describeRoute({
      operationId: 'getTokenPrices',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TokenPriceSchema))) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists all token prices and available volume',
      tags: ['tokenPrices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/prices/:tokenId',
    describeRoute({
      operationId: 'getTokenPrice',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TokenPriceSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Conflict',
        },
      },
      summary: 'Lists price and available volume for a certain token',
      tags: ['tokenPrices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
