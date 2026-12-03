import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(TemporaryCredentialsSchema) } },
      },
    },
  }),
  validator('json', GenerateTemporaryVolumeCredentialSchema),
  (c) => { throw new Error('Not implemented') },
)
