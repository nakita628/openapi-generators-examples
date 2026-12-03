import { Elysia, t } from 'elysia'
import {
  CollectionsSchema,
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  PresetsSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { PresetsModel } from './model'

export const presets = new Elysia()
  .model({
    Collections: CollectionsSchema,
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Presets: PresetsSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/presets', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresetsModel.getPresetsQuery,
    response: { 200: PresetsModel.getPresetsResponse200, 401: PresetsModel.getPresetsResponse401 },
    detail: {
      tags: ['Presets'],
      summary: 'List Presets',
      description: 'List the presets.',
      operationId: 'getPresets',
      security: [{ Auth: [] }],
    },
  })
  .post('/presets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PresetsModel.createPresetQuery,
    body: PresetsModel.createPresetBody,
    response: {
      200: PresetsModel.createPresetResponse200,
      401: PresetsModel.createPresetResponse401,
    },
    detail: {
      tags: ['Presets'],
      summary: 'Create a Preset',
      description: 'Create a new preset.',
      operationId: 'createPreset',
    },
  })
  .delete('/presets', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: PresetsModel.deletePresetsResponse401 },
    detail: {
      tags: ['Presets'],
      summary: 'Delete Multiple Presets',
      description: 'Delete multiple existing presets.',
      operationId: 'deletePresets',
    },
  })
  .patch('/presets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PresetsModel.updatePresetsQuery,
    body: PresetsModel.updatePresetsBody,
    response: {
      200: PresetsModel.updatePresetsResponse200,
      401: PresetsModel.updatePresetsResponse401,
    },
    detail: {
      tags: ['Presets'],
      summary: 'Update Multiple Presets',
      description: 'Update multiple presets at the same time.',
      operationId: 'updatePresets',
    },
  })
  .get('/presets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.getPresetParams,
    query: PresetsModel.getPresetQuery,
    response: { 200: PresetsModel.getPresetResponse200, 401: PresetsModel.getPresetResponse401 },
    detail: {
      tags: ['Presets'],
      summary: 'Retrieve a Preset',
      description: 'Retrieve a single preset by unique identifier.',
      operationId: 'getPreset',
      security: [{ Auth: [] }],
    },
  })
  .delete('/presets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.deletePresetParams,
    response: { 200: t.Void(), 401: PresetsModel.deletePresetResponse401 },
    detail: {
      tags: ['Presets'],
      summary: 'Delete a Preset',
      description: 'Delete an existing preset.',
      operationId: 'deletePreset',
      security: [{ Auth: [] }],
    },
  })
  .patch('/presets/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.updatePresetParams,
    query: PresetsModel.updatePresetQuery,
    body: PresetsModel.updatePresetBody,
    response: {
      200: PresetsModel.updatePresetResponse200,
      401: PresetsModel.updatePresetResponse401,
    },
    detail: {
      tags: ['Presets'],
      summary: 'Update a Preset',
      description: 'Update an existing preset.',
      operationId: 'updatePreset',
    },
  })
