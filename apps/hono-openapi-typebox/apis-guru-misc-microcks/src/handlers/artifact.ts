import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArtifactUploadSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  describeRoute({
    description: 'Uploads an artifact to be imported by Microcks.',
    operationId: 'uploadArtifact',
    responses: {
      '201': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Artifact was imported and Service found',
      },
      '204': { description: 'No file attribute found in uploaded data' },
      '400': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Artifact content is invalid and not understood',
      },
    },
    security: [{ 'jwt-bearer': ['user'] }],
    summary: 'Upload an artifact',
    tags: ['job'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        mainArtifact: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
  ),
  validator('form', toStandardSchemaV1(ArtifactUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
