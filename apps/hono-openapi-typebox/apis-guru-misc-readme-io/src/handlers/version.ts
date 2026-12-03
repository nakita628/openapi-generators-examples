import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VersionSchema } from '../components'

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

export const versionHandler = new Hono()
  .get(
    '/version',
    describeRoute({
      description: 'Retrieve a list of versions associated with a project API key',
      operationId: 'getVersions',
      responses: { '200': { description: 'JSON list of versions' } },
      security: [{ apiKey: [] }],
      summary: 'Get versions',
      tags: ['Version'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/version',
    describeRoute({
      description: 'Create a new version',
      operationId: 'createVersion',
      responses: {
        '200': {
          description: 'The model was successfully created and associated with the target project',
        },
        '400': {
          description:
            'That version already exists in the project, or there are validation errors with the request',
        },
        '404': { description: 'Could not find target fork in database' },
      },
      security: [{ apiKey: [] }],
      summary: 'Create version',
      tags: ['Version'],
    }),
    validator('json', toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/version/:versionId',
    describeRoute({
      description: 'Returns the version with this version ID',
      operationId: 'getVersion',
      responses: {
        '200': { description: 'JSON version model' },
        '404': { description: 'Could not find target version in database' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get version',
      tags: ['Version'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/version/:versionId',
    describeRoute({
      description: 'Update an existing version',
      operationId: 'updateVersion',
      responses: {
        '200': { description: 'The target version was successfully updated' },
        '400': { description: 'Cannot demote a version through update' },
        '404': { description: 'Could not find target version in database' },
      },
      security: [{ apiKey: [] }],
      summary: 'Update version',
      tags: ['Version'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    validator('json', toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    describeRoute({
      description: 'Delete a version',
      operationId: 'deleteVersion',
      responses: {
        '200': { description: 'The target version was successfully deleted' },
        '400': { description: 'Cannot delete the main version for a project' },
        '404': { description: 'Could not find target version in database' },
      },
      security: [{ apiKey: [] }],
      summary: 'Delete version',
      tags: ['Version'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
