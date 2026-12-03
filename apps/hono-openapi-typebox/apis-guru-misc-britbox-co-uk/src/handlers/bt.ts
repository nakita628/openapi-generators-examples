import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BtPlanListItemSchema,
  BtPlansSchema,
  ItvAssignBtTokenRequestSchema,
  ServiceErrorSchema,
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

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    describeRoute({
      description:
        'Returns all the plans available for BT flow including additional description data.',
      operationId: 'getPlanByToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BtPlanListItemSchema)) },
          },
          description: 'Available plan for current user.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['bt'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/plans',
    describeRoute({
      description:
        'Returns all the plans available for BT flow including additional description data.',
      operationId: 'getPlans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BtPlansSchema)) } },
          description: 'List of available plans.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['bt'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bt/token/assign',
    describeRoute({
      description:
        'Assigns an UserToken to a profile on the ITV side. Currently throws an exception.',
      operationId: 'assignToken',
      responses: {
        '201': { description: 'OK' },
        '401': { description: 'User unknown' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Failure',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['bt'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ItvAssignBtTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bt/token/validate',
    describeRoute({
      description: 'Checks a provided token for BT eligible user.\n',
      operationId: 'checkUserToken',
      responses: {
        '200': { description: 'The token is eligeble for BT.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Not found.',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Internal server error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
          description: 'Service error.',
        },
      },
      tags: ['bt'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          ff: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('idp'),
                Type.Literal('ldp'),
                Type.Literal('hb'),
                Type.Literal('rpt'),
                Type.Literal('cas'),
                Type.Literal('lrl'),
                Type.Literal('cd'),
              ]),
            ),
          ),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
