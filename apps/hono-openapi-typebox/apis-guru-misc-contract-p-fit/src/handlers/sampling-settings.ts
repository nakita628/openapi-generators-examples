import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SamplingModelGetSchema, SamplingModelPatchSchema } from '../components'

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

export const samplingSettingsHandler = new Hono()
  .get(
    '/sampling_settings',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_samplings_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SamplingModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all sampling settings',
      tags: ['sampling_settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings / review',
      operationId: 'get_setting_sampling_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SamplingModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'delete_setting_sampling_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sampling_settings/:scope',
    describeRoute({
      description: '**Permission required:** edit_sampling_settings',
      operationId: 'patch_setting_sampling_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SamplingModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped sampling settings',
      tags: ['sampling_settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SamplingModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
