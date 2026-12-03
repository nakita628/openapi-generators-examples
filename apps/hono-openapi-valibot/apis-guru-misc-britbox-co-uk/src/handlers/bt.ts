import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BtPlanListItemSchema,
  BtPlansSchema,
  ItvAssignBtTokenRequestSchema,
  ServiceErrorSchema,
} from '../components'

export const btHandler = new Hono()
  .get(
    '/bt/plan/:token',
    describeRoute({
      description:
        'Returns all the plans available for BT flow including additional description data.',
      operationId: 'getPlanByToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BtPlanListItemSchema) } },
          description: 'Available plan for current user.',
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
      tags: ['bt'],
    }),
    validator('param', v.object({ token: v.string() })),
    validator('query', v.partial(v.object({ lang: v.string() }))),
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
          content: { 'application/json': { schema: resolver(BtPlansSchema) } },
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
      tags: ['bt'],
    }),
    validator('query', v.partial(v.object({ lang: v.string() }))),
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
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Failure',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['bt'],
    }),
    validator('query', v.partial(v.object({ lang: v.string() }))),
    validator('json', ItvAssignBtTokenRequestSchema),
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
      tags: ['bt'],
    }),
    validator(
      'query',
      v.object({
        id: v.string(),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
