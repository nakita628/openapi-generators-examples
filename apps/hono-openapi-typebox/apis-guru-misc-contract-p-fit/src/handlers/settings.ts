import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DashboardSettingsModelGetSchema,
  DashboardSettingsModelPatchSchema,
  ReviewSettingsModelGetSchema,
  ReviewSettingsModelPatchSchema,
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

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    describeRoute({
      description: 'Get the dashboard settings for the given scope (project or inbox)',
      operationId: 'get_dashboard_settings_atomic_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DashboardSettingsModelGetSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get scoped dashboard setting',
      tags: ['settings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope: Type.Optional(Type.String()),
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/dashboard',
    describeRoute({
      description:
        'Update the dashboard settings for the given scope (project or inbox)\n\n**Permission required:** edit_dashboard_settings',
      operationId: 'patch_dashboard_settings_atomic_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DashboardSettingsModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped dashboard setting',
      tags: ['settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(DashboardSettingsModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/review',
    describeRoute({
      description: 'Get the review settings for the given scope (project or inbox)',
      operationId: 'get_review_settings_atomic_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReviewSettingsModelGetSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get scoped review setting',
      tags: ['settings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scope: Type.Optional(Type.String()),
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/review',
    describeRoute({
      description:
        'Update the review settings for the given scope (project or inbox)\n\n**Permission required:** edit_review_settings',
      operationId: 'patch_review_settings_atomic_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReviewSettingsModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update scoped review setting',
      tags: ['settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReviewSettingsModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
