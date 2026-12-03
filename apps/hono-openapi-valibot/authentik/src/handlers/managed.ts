import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceSchema,
  BlueprintInstanceRequestSchema,
  BlueprintUploadRequestSchema,
  PaginatedBlueprintInstanceListSchema,
  PatchedBlueprintInstanceRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    describeRoute({
      operationId: 'managed_blueprints_list',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedBlueprintInstanceListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          path: v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/',
    describeRoute({
      operationId: 'managed_blueprints_create',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BlueprintInstanceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', BlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_retrieve',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintInstanceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_update',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintInstanceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', BlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_destroy',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    describeRoute({
      operationId: 'managed_blueprints_partial_update',
      description: 'Blueprint instances',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintInstanceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', PatchedBlueprintInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    describeRoute({
      operationId: 'managed_blueprints_apply_create',
      description: 'Apply a blueprint',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintInstanceSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    describeRoute({
      operationId: 'managed_blueprints_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      v.object({
        instance_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/managed/blueprints/available/',
    describeRoute({
      operationId: 'managed_blueprints_available_list',
      description: 'Get blueprints',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(BlueprintFileSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/import/',
    describeRoute({
      operationId: 'managed_blueprints_import_create',
      description:
        'Import blueprint from .yaml file and apply it once, without creating an instance',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintImportResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', BlueprintUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/managed/blueprints/validate/',
    describeRoute({
      operationId: 'managed_blueprints_validate_create',
      description: 'Validate blueprint from .yaml file and return any errors',
      tags: ['managed'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlueprintImportResultSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', BlueprintUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
