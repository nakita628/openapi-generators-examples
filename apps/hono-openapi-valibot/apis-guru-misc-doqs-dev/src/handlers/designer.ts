import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateOrUpdateTemplateRequestSchema,
  GeneratePDFPayloadSchema,
  PreviewModelSchema,
  ResponseErrorSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
} from '../components'

export const designerHandler = new Hono()
  .get(
    '/designer/templates/',
    describeRoute({
      operationId: 'list_templates_designer_templates__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/',
    describeRoute({
      operationId: 'create_template_designer_templates__post',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResponseOkDesignerTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Create Template',
    }),
    validator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/preview',
    describeRoute({
      operationId: 'preview_designer_templates_preview_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkPreviewResponseSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Preview',
    }),
    validator('json', PreviewModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'list_templates_designer_templates__id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkDesignerTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'update_template_designer_templates__id__put',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkDesignerTemplateSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Update Template',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', CreateOrUpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'delete_designer_templates__id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseOkNoneTypeSchema) } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Delete',
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/:id/generate',
    describeRoute({
      operationId: 'generate_pdf_designer_templates__id__generate_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Client Error',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ResponseErrorSchema) } },
          description: 'Server Error',
        },
      },
      summary: 'Generate Pdf',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
