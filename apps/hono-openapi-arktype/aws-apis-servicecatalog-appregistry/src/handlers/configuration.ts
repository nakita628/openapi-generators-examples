import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  GetConfigurationResponseSchema,
  TagQueryConfigurationSchema,
} from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
    describeRoute({
      operationId: 'GetConfiguration',
      description: ' Retrieves a <code>TagKey</code> configuration from an account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetConfigurationResponseSchema) } },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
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
  .put(
    '/configuration',
    describeRoute({
      operationId: 'PutConfiguration',
      description: ' Associates a <code>TagKey</code> configuration to an account. ',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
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
        configuration: type({
          'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
            type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
          ),
        }).describe(' Includes all of the AppRegistry settings. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
