import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DocumentTypeModelGetSchema,
  FormatModelGetSchema,
  FormatModelPatchSchema,
  FormatModelPostSchema,
  TagFieldModelGetSchema,
} from '../components'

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
    validator('json', FormatModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/formats/document_types',
    describeRoute({
      description: '**Permission required:** edit_format_settings',
      operationId: 'get_formats_doc_types_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentTypeModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get supported document_types',
      tags: ['formats'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ format_id: z.string() })),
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
    validator('param', z.object({ format_id: z.string() })),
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
          content: { 'application/json': { schema: resolver(FormatModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update the format',
      tags: ['formats'],
    }),
    validator('param', z.object({ format_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', FormatModelPatchSchema),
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
          content: { 'application/json': { schema: resolver(TagFieldModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get tags values',
      tags: ['formats'],
    }),
    validator('param', z.object({ scope: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
