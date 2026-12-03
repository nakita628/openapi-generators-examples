import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        configuration: z
          .object({
            tagQueryConfiguration: z
              .intersection(
                TagQueryConfigurationSchema,
                z
                  .any()
                  .meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Includes all of the AppRegistry settings. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
