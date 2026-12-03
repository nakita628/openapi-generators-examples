import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', GeneratePDFPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
