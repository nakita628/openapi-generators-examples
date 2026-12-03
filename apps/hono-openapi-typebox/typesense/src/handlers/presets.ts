import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseSchema,
  PresetUpsertSchemaSchema,
  PresetSchemaSchema,
  PresetsRetrieveSchemaSchema,
  PresetDeleteSchemaSchema,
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
              schema: resolver(toStandardSchemaV1(PresetsRetrieveSchemaSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PresetSchemaSchema)) },
          },
        },
        '404': {
          description: 'Preset not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ presetId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PresetSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ presetId: Type.String() }))),
    validator('json', toStandardSchemaV1(PresetUpsertSchemaSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PresetDeleteSchemaSchema)) },
          },
        },
        '404': {
          description: 'Preset not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ presetId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
