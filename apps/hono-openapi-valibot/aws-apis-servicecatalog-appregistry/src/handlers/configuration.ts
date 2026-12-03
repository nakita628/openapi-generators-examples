import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        configuration: v.pipe(
          v.partial(
            v.object({
              tagQueryConfiguration: v.intersect([
                TagQueryConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(' Includes the definition of a <code>tagQuery</code>. '),
                ),
              ]),
            }),
          ),
          v.description(' Includes all of the AppRegistry settings. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
