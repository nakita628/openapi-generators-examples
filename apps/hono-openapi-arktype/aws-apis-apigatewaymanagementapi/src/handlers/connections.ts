import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GoneExceptionSchema,
  LimitExceededExceptionSchema,
  ForbiddenExceptionSchema,
  GetConnectionResponseSchema,
  PayloadTooLargeExceptionSchema,
} from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'GetConnection',
      description: 'Get information about the connection with the provided id.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetConnectionResponseSchema) } },
        },
        '480': {
          description: 'GoneException',
          content: { 'application/json': { schema: resolver(GoneExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'PostToConnection',
      description: 'Sends the provided data to the specified connection.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'GoneException',
          content: { 'application/json': { schema: resolver(GoneExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'PayloadTooLargeException',
          content: { 'application/json': { schema: resolver(PayloadTooLargeExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        Data: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
          )
          .describe('The data to be sent to the client specified by its connection id.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/@connections/:connectionId',
    describeRoute({
      operationId: 'DeleteConnection',
      description: 'Delete the connection with the provided id.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'GoneException',
          content: { 'application/json': { schema: resolver(GoneExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
      },
    }),
    validator('param', type({ connectionId: 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
