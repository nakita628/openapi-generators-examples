import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
                ),
              ),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
              schema: resolver(toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Create Template',
    }),
    validator('json', toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseOkPreviewResponseSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Preview',
    }),
    validator('json', toStandardSchemaV1(PreviewModelSchema)),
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
              schema: resolver(toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'List Templates',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ResponseOkDesignerTemplateSchema)),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Update Template',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/designer/templates/:id',
    describeRoute({
      operationId: 'delete_designer_templates__id__delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkNoneTypeSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Delete',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Generate Pdf',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(GeneratePDFPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
