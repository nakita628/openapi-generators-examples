import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArtifactUploadSchema } from '../components'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  describeRoute({
    description: 'Uploads an artifact to be imported by Microcks.',
    operationId: 'uploadArtifact',
    responses: {
      '201': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Artifact was imported and Service found',
      },
      '204': { description: 'No file attribute found in uploaded data' },
      '400': {
        content: { 'text/plain': { schema: resolver(z.string()) } },
        description: 'Artifact content is invalid and not understood',
      },
    },
    security: [{ 'jwt-bearer': ['user'] }],
    summary: 'Upload an artifact',
    tags: ['job'],
  }),
  validator('query', z.object({ mainArtifact: z.stringbool() })),
  validator('form', ArtifactUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
