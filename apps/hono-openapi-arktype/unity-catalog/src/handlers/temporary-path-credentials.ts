import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(TemporaryCredentialsSchema) } },
      },
    },
  }),
  validator('json', GenerateTemporaryPathCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
