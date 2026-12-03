import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenerateTemporaryPathCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const temporaryPathCredentialsHandler = new Hono().post(
  '/temporary-path-credentials',
  describeRoute({
    operationId: 'generateTemporaryPathCredentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary path credentials.',
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TemporaryCredentialsSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(GenerateTemporaryPathCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
