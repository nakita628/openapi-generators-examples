import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EeCreatePinRequestSchema,
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersRequestSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinRequestSchema,
  EeValidatePinResponseSchema,
  ItvAssignMsisdnRequestSchema,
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

export const eeHandler = new Hono()
  .post(
    '/ee/msisdn',
    describeRoute({
      description: 'Assigns a msisdn to a profile on ITV side.',
      operationId: 'assignMsisdn',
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
      tags: ['ee'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ItvAssignMsisdnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/offers',
    describeRoute({
      description:
        'Returns eligible partner specific offers for the querying partner for an EE MSISDN.\nThis call is supposed to be called after we have MSISDN accired.\nThis call should be followed by POST /ee/msisdn.\n',
      operationId: 'getEligibleOffers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EeOffersResponseSchema)) },
          },
          description: 'The list of eligible offers value.',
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
      tags: ['ee'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    validator('json', toStandardSchemaV1(EeOffersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ee/pin',
    describeRoute({
      description:
        'Creates a PIN request that will send an SMS to the given msisdn.\nThis call is to validate MSISDN entered by a user not comming through EE network.\nThis call should be followed by POST ee/pin.\n',
      operationId: 'createPinRequest',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EeCreatePinResponseSchema)) },
          },
          description: 'The PIN reference value.',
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
      tags: ['ee'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    validator('json', toStandardSchemaV1(EeCreatePinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ee/pin',
    describeRoute({
      description:
        'Validate PIN request created by calling POST /ee/pin This call is to validate MSISDN entered by a user not comming through EE network. This call should be called after PUT /ee/pin. This call should be followed by POST /ee/offers.',
      operationId: 'validatePinRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EeValidatePinResponseSchema)),
            },
          },
          description: 'The validation status - success.',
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
      tags: ['ee'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    validator('json', toStandardSchemaV1(EeValidatePinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/plans',
    describeRoute({
      description:
        'Returns all the plans available for EE flow including additional description data.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EePlansSchema)) } },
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
      tags: ['ee'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/plans/:id',
    describeRoute({
      description:
        'Returns the plan description for EE flow including additional description data.',
      operationId: 'getPlan',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EePlanListItemSchema)) },
          },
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
      tags: ['ee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ lang: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/token/create',
    describeRoute({
      description:
        'Returns a token for later calls to EE API. TTL is one hour. Recommended is FE refreshes this token before each call.',
      operationId: 'createToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EeCreateTokenResponseSchema)),
            },
          },
          description: 'The token.',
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
      tags: ['ee'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
