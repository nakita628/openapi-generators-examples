import { Elysia, t } from 'elysia'
import {
  BaseErrorSchema,
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorVERSIONCANTDEMOTESTABLESchema,
  ErrorVERSIONCANTREMOVESTABLESchema,
  ErrorVERSIONDUPLICATESchema,
  ErrorVERSIONEMPTYSchema,
  ErrorVERSIONFORKEMPTYSchema,
  ErrorVERSIONFORKNOTFOUNDSchema,
  ErrorVERSIONNOTFOUNDSchema,
  VersionSchema,
} from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    ErrorAPIKEYEMPTY: ErrorAPIKEYEMPTYSchema,
    ErrorAPIKEYMISMATCH: ErrorAPIKEYMISMATCHSchema,
    ErrorAPIKEYNOTFOUND: ErrorAPIKEYNOTFOUNDSchema,
    ErrorVERSIONCANTDEMOTESTABLE: ErrorVERSIONCANTDEMOTESTABLESchema,
    ErrorVERSIONCANTREMOVESTABLE: ErrorVERSIONCANTREMOVESTABLESchema,
    ErrorVERSIONDUPLICATE: ErrorVERSIONDUPLICATESchema,
    ErrorVERSIONEMPTY: ErrorVERSIONEMPTYSchema,
    ErrorVERSIONFORKEMPTY: ErrorVERSIONFORKEMPTYSchema,
    ErrorVERSIONFORKNOTFOUND: ErrorVERSIONFORKNOTFOUNDSchema,
    ErrorVERSIONNOTFOUND: ErrorVERSIONNOTFOUNDSchema,
    Version: VersionSchema,
  })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: VersionModel.getVersionsResponse401,
      403: VersionModel.getVersionsResponse403,
    },
    detail: {
      tags: ['Version'],
      summary: 'Get versions',
      description: 'Retrieve a list of versions associated with a project API key.',
      operationId: 'getVersions',
      security: [{ apiKey: [] }],
    },
  })
  .post('/version', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Version',
    response: {
      200: t.Void(),
      400: VersionModel.createVersionResponse400,
      401: VersionModel.createVersionResponse401,
      403: VersionModel.createVersionResponse403,
      404: 'ErrorVERSIONFORKNOTFOUND',
    },
    detail: {
      tags: ['Version'],
      summary: 'Create version',
      description: 'Create a new version.',
      operationId: 'createVersion',
      security: [{ apiKey: [] }],
    },
  })
  .get('/version/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionModel.getVersionParams,
    response: {
      200: t.Void(),
      401: VersionModel.getVersionResponse401,
      403: VersionModel.getVersionResponse403,
      404: 'ErrorVERSIONNOTFOUND',
    },
    detail: {
      tags: ['Version'],
      summary: 'Get version',
      description: 'Returns the version with this version ID.',
      operationId: 'getVersion',
      security: [{ apiKey: [] }],
    },
  })
  .put('/version/:versionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VersionModel.updateVersionParams,
    body: 'Version',
    response: {
      200: t.Void(),
      400: 'ErrorVERSIONCANTDEMOTESTABLE',
      401: VersionModel.updateVersionResponse401,
      403: VersionModel.updateVersionResponse403,
      404: 'ErrorVERSIONNOTFOUND',
    },
    detail: {
      tags: ['Version'],
      summary: 'Update version',
      description: 'Update an existing version.',
      operationId: 'updateVersion',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/version/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionModel.deleteVersionParams,
    response: {
      200: t.Void(),
      400: 'ErrorVERSIONCANTREMOVESTABLE',
      401: VersionModel.deleteVersionResponse401,
      403: VersionModel.deleteVersionResponse403,
      404: 'ErrorVERSIONNOTFOUND',
    },
    detail: {
      tags: ['Version'],
      summary: 'Delete version',
      description: 'Delete a version',
      operationId: 'deleteVersion',
      security: [{ apiKey: [] }],
    },
  })
