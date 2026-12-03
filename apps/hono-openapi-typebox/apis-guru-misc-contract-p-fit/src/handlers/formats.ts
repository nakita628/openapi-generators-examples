import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentTypeModelGetSchema,
  FormatModelGetSchema,
  FormatModelPatchSchema,
  FormatModelPostSchema,
  TagFieldModelGetSchema,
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

export const formatsHandler = new Hono()
  .get(
    '/formats',
    describeRoute({
      description:
        'Return the formats\n\n**Deprecated**: display_name\n**Deprecated**: default_format',
      operationId: 'get_formats_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Get lists of format',
      tags: ['formats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/formats',
    describeRoute({
      description:
        'Create an new format\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'post_formats_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Create format',
      tags: ['formats'],
    }),
    validator('json', toStandardSchemaV1(FormatModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/document_types',
    describeRoute({
      description: '**Permission required:** edit_format_settings',
      operationId: 'get_formats_doc_types_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DocumentTypeModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get supported document_types',
      tags: ['formats'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:format_id',
    describeRoute({
      description:
        'Return the given format attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings / review',
      operationId: 'get_format_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Get format attributes',
      tags: ['formats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ format_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/formats/:format_id',
    describeRoute({
      description:
        '**WARNING** This will completely remove the documents, this is **not recoverable**\n\n**Permission required:** edit_format_settings',
      operationId: 'delete_format_resource',
      responses: {
        '204': { description: 'No Content' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Delete the format',
      tags: ['formats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ format_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/formats/:format_id',
    describeRoute({
      description:
        'settings with the given attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'patch_format_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FormatModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update the format',
      tags: ['formats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ format_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(FormatModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/:scope/tag_fields',
    describeRoute({
      description:
        'Get the tag fields values bound to the given scope.\n\nScope can be an inbox or a project\n\n\n**Permission required:** edit_format_settings / review',
      operationId: 'get_format_tag_fields_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagFieldModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get tags values',
      tags: ['formats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scope: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
