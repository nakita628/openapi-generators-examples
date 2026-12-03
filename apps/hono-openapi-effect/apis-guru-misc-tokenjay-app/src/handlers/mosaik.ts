import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErgoPayResponseSchema,
  FetchActionResponseSchema,
  MosaikAppSchema,
  NotificationCheckResponseSchema,
} from '../components'

export const mosaikHandler = new Hono()
  .get(
    '/mosaik/babelfee/',
    describeRoute({
      operationId: 'getBabelFeeOverview',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(MosaikAppSchema)) } },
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
      tags: ['babel-fee-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/babelfee/newoffer',
    describeRoute({
      operationId: 'getBabelFeeNewOffer',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(MosaikAppSchema)) } },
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
      tags: ['babel-fee-new-offer-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/doit',
    describeRoute({
      operationId: 'doCreateBabelBox',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FetchActionResponseSchema)) },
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
      tags: ['babel-fee-new-offer-controller'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    describeRoute({
      operationId: 'replaceTokenAmountInputFields',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FetchActionResponseSchema)) },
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
      tags: ['babel-fee-new-offer-controller'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/babelfee/notificationcheck',
    describeRoute({
      operationId: 'checkForNotifications',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(NotificationCheckResponseSchema)) },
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
      tags: ['babel-fee-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/boxconsolidation/',
    describeRoute({
      operationId: 'mainApp_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(MosaikAppSchema)) } },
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
      tags: ['box-consolidation-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    describeRoute({
      operationId: 'epConsolidate',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErgoPayResponseSchema)) },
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
      tags: ['box-consolidation-controller'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ p2pkaddress: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/tokenburn',
    describeRoute({
      operationId: 'mainApp',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(MosaikAppSchema)) } },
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
      tags: ['token-burn-controller'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/tokenburn/get/:uuid',
    describeRoute({
      operationId: 'getBurningTransaction',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErgoPayResponseSchema)) },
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
      tags: ['token-burn-controller'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    describeRoute({
      operationId: 'prepareTransaction',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FetchActionResponseSchema)) },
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
      tags: ['token-burn-controller'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
