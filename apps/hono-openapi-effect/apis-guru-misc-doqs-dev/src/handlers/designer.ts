import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/',
    describeRoute({
      operationId: 'create_template_designer_templates__post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Create Template',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/designer/templates/preview',
    describeRoute({
      operationId: 'preview_designer_templates_preview_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseOkPreviewResponseSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Preview',
    }),
    validator('json', Schema.toStandardSchemaV1(PreviewModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'list_templates_designer_templates__id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'update_template_designer_templates__id__put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Update Template',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'delete_designer_templates__id__delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseOkNoneTypeSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Delete',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Generate Pdf',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GeneratePDFPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
