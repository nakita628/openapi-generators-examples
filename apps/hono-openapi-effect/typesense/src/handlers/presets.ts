import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseSchema,
  PresetUpsertSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  PresetDeleteSchemaSchema,
} from '../components'

export const presetsHandler = new Hono()
  .get(
    '/presets',
    describeRoute({
      tags: ['presets'],
      summary: 'Retrieves all presets.',
      description: 'Retrieve the details of all presets',
      operationId: 'retrieveAllPresets',
      responses: {
        '200': {
          description: 'Presets fetched.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsRetrieveSchemaSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presets/:presetId',
    describeRoute({
      tags: ['presets'],
      summary: 'Retrieves a preset.',
      description: "Retrieve the details of a preset, given it's name.",
      operationId: 'retrievePreset',
      responses: {
        '200': {
          description: 'Preset fetched.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PresetSchemaSchema)) },
          },
        },
        '404': {
          description: 'Preset not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/presets/:presetId',
    describeRoute({
      tags: ['presets'],
      summary: 'Upserts a preset.',
      description: 'Create or update an existing preset.',
      operationId: 'upsertPreset',
      responses: {
        '200': {
          description: 'Preset successfully upserted.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PresetSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PresetUpsertSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:presetId',
    describeRoute({
      tags: ['presets'],
      summary: 'Delete a preset.',
      description: "Permanently deletes a preset, given it's name.",
      operationId: 'deletePreset',
      responses: {
        '200': {
          description: 'Preset deleted.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Preset not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
