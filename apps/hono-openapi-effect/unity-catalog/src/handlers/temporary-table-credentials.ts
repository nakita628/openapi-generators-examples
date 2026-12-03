import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenerateTemporaryTableCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const temporaryTableCredentialsHandler = new Hono().post(
  '/temporary-table-credentials',
  describeRoute({
    operationId: 'generateTemporaryTableCredentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary table credentials.',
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
  validator('json', Schema.toStandardSchemaV1(GenerateTemporaryTableCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
