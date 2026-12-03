import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ connectionId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ connectionId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Data: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(131072)),
          v.description('The data to be sent to the client specified by its connection id.'),
        ),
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
    validator('param', v.object({ connectionId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
