import { Elysia, t } from 'elysia'
import { VersionSchema } from '../../components/schemas'
import { VersionModel } from './model'

export const version = new Elysia()
  .model({ Version: VersionSchema })
  .get('/version', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Version'],
      summary: 'Get versions',
      description: 'Retrieve a list of versions associated with a project API key',
      operationId: 'getVersions',
      security: [{ apiKey: [] }],
    },
  })
  .post('/version', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Version',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Version'],
      summary: 'Create version',
      description: 'Create a new version',
      operationId: 'createVersion',
      security: [{ apiKey: [] }],
    },
  })
  .get('/version/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionModel.getVersionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Version'],
      summary: 'Get version',
      description: 'Returns the version with this version ID',
      operationId: 'getVersion',
      security: [{ apiKey: [] }],
    },
  })
  .put('/version/:versionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VersionModel.updateVersionParams,
    body: 'Version',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Version'],
      summary: 'Update version',
      description: 'Update an existing version',
      operationId: 'updateVersion',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/version/:versionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionModel.deleteVersionParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Version'],
      summary: 'Delete version',
      description: 'Delete a version',
      operationId: 'deleteVersion',
      security: [{ apiKey: [] }],
    },
  })
