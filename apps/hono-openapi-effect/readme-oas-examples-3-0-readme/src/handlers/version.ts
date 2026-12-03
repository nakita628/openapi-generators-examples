import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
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
    validator('json', Schema.toStandardSchemaV1(VersionSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VersionSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
