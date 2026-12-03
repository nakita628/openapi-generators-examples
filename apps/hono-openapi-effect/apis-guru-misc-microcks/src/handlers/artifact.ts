import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ArtifactUploadSchema } from '../components'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  describeRoute({
    description: 'Uploads an artifact to be imported by Microcks.',
    operationId: 'uploadArtifact',
    responses: {
      '201': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Artifact was imported and Service found',
      },
      '204': { description: 'No file attribute found in uploaded data' },
      '400': {
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        description: 'Artifact content is invalid and not understood',
      },
    },
    security: [{ 'jwt-bearer': ['user'] }],
    summary: 'Upload an artifact',
    tags: ['job'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mainArtifact: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      }),
    ),
  ),
  validator('form', Schema.toStandardSchemaV1(ArtifactUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
