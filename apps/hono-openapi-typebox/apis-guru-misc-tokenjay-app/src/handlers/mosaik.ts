import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErgoPayResponseSchema,
  FetchActionResponseSchema,
  MosaikAppSchema,
  NotificationCheckResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const mosaikHandler = new Hono()
  .get(
    '/mosaik/babelfee/',
    describeRoute({
      operationId: 'getBabelFeeOverview',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(MosaikAppSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(MosaikAppSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(FetchActionResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      tags: ['babel-fee-new-offer-controller'],
    }),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    describeRoute({
      operationId: 'replaceTokenAmountInputFields',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(FetchActionResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      tags: ['babel-fee-new-offer-controller'],
    }),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/babelfee/notificationcheck',
    describeRoute({
      operationId: 'checkForNotifications',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(NotificationCheckResponseSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(MosaikAppSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErgoPayResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      tags: ['box-consolidation-controller'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ p2pkaddress: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mosaik/tokenburn',
    describeRoute({
      operationId: 'mainApp',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(MosaikAppSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ErgoPayResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      tags: ['token-burn-controller'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    describeRoute({
      operationId: 'prepareTransaction',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(FetchActionResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      tags: ['token-burn-controller'],
    }),
    validator('json', toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
    (c) => { throw new Error('Not implemented') },
  )
