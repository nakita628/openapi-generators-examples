import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ArtifactUploadSchema } from '../components'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  describeRoute({
    tags: ['job'],
    responses: {
      '201': {
        content: { 'text/plain': { schema: resolver(v.string()) } },
        description: 'Artifact was imported and Service found',
      },
      '204': { description: 'No file attribute found in uploaded data' },
      '400': {
        content: { 'text/plain': { schema: resolver(v.string()) } },
        description: 'Artifact content is invalid and not understood',
      },
    },
    security: [{ 'jwt-bearer': ['user'] }],
    operationId: 'uploadArtifact',
    summary: 'Upload an artifact',
    description: 'Uploads an artifact to be imported by Microcks.',
  }),
  validator(
    'query',
    v.object({
      mainArtifact: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  validator('form', ArtifactUploadSchema),
  (c) => { throw new Error('Not implemented') },
)
