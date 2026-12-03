import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenerateTemporaryVolumeCredentialSchema, TemporaryCredentialsSchema } from '../components'

export const temporaryVolumeCredentialsHandler = new Hono().post(
  '/temporary-volume-credentials',
  describeRoute({
    operationId: 'generateTemporaryVolumeCredentials',
    tags: ['TemporaryCredentials'],
    summary: 'Generate temporary volume credentials.',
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
  validator('json', Schema.toStandardSchemaV1(GenerateTemporaryVolumeCredentialSchema)),
  (c) => { throw new Error('Not implemented') },
)
