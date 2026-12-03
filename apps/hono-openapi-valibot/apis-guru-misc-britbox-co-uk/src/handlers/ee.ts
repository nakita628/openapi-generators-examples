import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Failure',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['ee'],
    }),
    validator('query', v.partial(v.object({ lang: v.string() }))),
    validator('json', ItvAssignMsisdnRequestSchema),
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
          content: { 'application/json': { schema: resolver(EeOffersResponseSchema) } },
          description: 'The list of eligible offers value.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', EeOffersRequestSchema),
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
          content: { 'application/json': { schema: resolver(EeCreatePinResponseSchema) } },
          description: 'The PIN reference value.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', EeCreatePinRequestSchema),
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
          content: { 'application/json': { schema: resolver(EeValidatePinResponseSchema) } },
          description: 'The validation status - success.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', EeValidatePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ee/plans',
    describeRoute({
      description:
        'Returns all the plans available for EE flow including additional description data.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EePlansSchema) } },
          description: 'List of available plans.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    validator('query', v.partial(v.object({ lang: v.string() }))),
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
          content: { 'application/json': { schema: resolver(EePlanListItemSchema) } },
          description: 'List of available plans.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ lang: v.string() }))),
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
          content: { 'application/json': { schema: resolver(EeCreateTokenResponseSchema) } },
          description: 'The token.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['ee'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
