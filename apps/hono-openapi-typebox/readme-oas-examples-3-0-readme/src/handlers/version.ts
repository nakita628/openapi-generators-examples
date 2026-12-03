import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  VersionSchema,
  ErrorVERSIONDUPLICATESchema,
  ErrorVERSIONEMPTYSchema,
  ErrorVERSIONFORKEMPTYSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
  ErrorVERSIONCANTDEMOTESTABLEResponse,
  ErrorVERSIONCANTREMOVESTABLEResponse,
  ErrorVERSIONFORKNOTFOUNDResponse,
  ErrorVERSIONNOTFOUNDResponse,
} from '../components'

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
      operationId: 'getVersions',
      summary: 'Get versions',
      description: 'Retrieve a list of versions associated with a project API key.',
      tags: ['Version'],
      responses: {
        '200': { description: 'A list of versions.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
      },
      security: [{ apiKey: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/version',
    describeRoute({
      operationId: 'createVersion',
      summary: 'Create version',
      description: 'Create a new version.',
      tags: ['Version'],
      responses: {
        '200': { description: 'The version was successfully created.' },
        '400': {
          description: 'There was a validation error during creation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ErrorVERSIONEMPTYSchema,
                    ErrorVERSIONDUPLICATESchema,
                    ErrorVERSIONFORKEMPTYSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorVERSIONFORKNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/version/:versionId',
    describeRoute({
      operationId: 'getVersion',
      summary: 'Get version',
      description: 'Returns the version with this version ID.',
      tags: ['Version'],
      responses: {
        '200': { description: 'The version exists and has been returned.' },
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorVERSIONNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/version/:versionId',
    describeRoute({
      operationId: 'updateVersion',
      summary: 'Update version',
      description: 'Update an existing version.',
      tags: ['Version'],
      responses: {
        '200': { description: 'The version was successfully updated.' },
        '400': ErrorVERSIONCANTDEMOTESTABLEResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorVERSIONNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    validator('json', toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    describeRoute({
      operationId: 'deleteVersion',
      summary: 'Delete version',
      description: 'Delete a version',
      tags: ['Version'],
      responses: {
        '200': { description: 'The version was successfully deleted.' },
        '400': ErrorVERSIONCANTREMOVESTABLEResponse,
        '401': AuthUnauthorizedResponse,
        '403': AuthForbiddenResponse,
        '404': ErrorVERSIONNOTFOUNDResponse,
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
