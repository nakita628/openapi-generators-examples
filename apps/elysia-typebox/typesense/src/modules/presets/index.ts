import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  DropTokensModeSchema,
  MultiSearchCollectionParametersSchema,
  MultiSearchParametersSchema,
  MultiSearchSearchesParameterSchema,
  PresetDeleteSchemaSchema,
  PresetSchemaSchema,
  PresetUpsertSchemaSchema,
  PresetsRetrieveSchemaSchema,
  SearchParametersSchema,
} from '../../components/schemas'
import { PresetsModel } from './model'

export const presets = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    DropTokensMode: DropTokensModeSchema,
    MultiSearchCollectionParameters: MultiSearchCollectionParametersSchema,
    MultiSearchParameters: MultiSearchParametersSchema,
    MultiSearchSearchesParameter: MultiSearchSearchesParameterSchema,
    PresetDeleteSchema: PresetDeleteSchemaSchema,
    PresetSchema: PresetSchemaSchema,
    PresetUpsertSchema: PresetUpsertSchemaSchema,
    PresetsRetrieveSchema: PresetsRetrieveSchemaSchema,
    SearchParameters: SearchParametersSchema,
  })
  .get('/presets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PresetsRetrieveSchema' },
    detail: {
      tags: ['presets'],
      summary: 'Retrieves all presets.',
      description: 'Retrieve the details of all presets',
      operationId: 'retrieveAllPresets',
    },
  })
  .get('/presets/:presetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.retrievePresetParams,
    response: { 200: 'PresetSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['presets'],
      summary: 'Retrieves a preset.',
      description: "Retrieve the details of a preset, given it's name.",
      operationId: 'retrievePreset',
    },
  })
  .put('/presets/:presetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.upsertPresetParams,
    body: 'PresetUpsertSchema',
    response: { 200: 'PresetSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['presets'],
      summary: 'Upserts a preset.',
      description: 'Create or update an existing preset.',
      operationId: 'upsertPreset',
    },
  })
  .delete('/presets/:presetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PresetsModel.deletePresetParams,
    response: { 200: 'PresetDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['presets'],
      summary: 'Delete a preset.',
      description: "Permanently deletes a preset, given it's name.",
      operationId: 'deletePreset',
    },
  })
