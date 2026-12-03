import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  GenerateTemporaryModelVersionCredentialSchema,
  TemporaryCredentialsSchema,
} from '../components'

export const temporaryModelVersionCredentialsHandler = new Hono().post(
  '/temporary-model-version-credentials',
  describeRoute({
    operationId: 'generateTemporaryModelVersionCredentials',
    tags: ['TemporaryCredentials'],
    summary:
      'Generate temporary model version credentials. These credentials are used by clients to write and retrieve model artifacts from the model versions external storage location.',
    responses: {
      '200': {
        description: 'Successful response',
        content: { 'application/json': { schema: resolver(TemporaryCredentialsSchema) } },
      },
    },
  }),
  validator('json', GenerateTemporaryModelVersionCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
