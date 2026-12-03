import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchDataSchema,
  DataSchema,
  TemplateDefinitionNewSchema,
  DocumentResponse,
  EditorUrlResponse,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  Error500Response,
  ListOfTemplatesResponse,
  SuccessResponse,
  TemplateConfigResponse,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      description: 'Returns a list of templates available for the authenticated workspace',
      operationId: 'getTemplates',
      responses: {
        '200': ListOfTemplatesResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Get templates',
      tags: ['Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      description:
        'Creates a new template. If template configuration is not specified in the request body then an empty template is created. Template is placed to the workspace specified in authentication params. Template configuration must be sent in the request body.',
      operationId: 'createTemplate',
      responses: {
        '200': TemplateConfigResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Create template',
      tags: ['Templates'],
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateDefinitionNewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/output',
    describeRoute({
      description:
        'Allows to merge multiples template with data and returns base64 encoded document or public URL to a document. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      operationId: 'mergeTemplates',
      responses: {
        '200': DocumentResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Generate document (multiple templates)',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    describeRoute({
      description: 'Returns template configuration',
      operationId: 'getTemplate',
      responses: {
        '200': TemplateConfigResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Get template',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    describeRoute({
      description:
        'Updates template configuration. The template configuration for pages and layout must be complete as the entire configuration is replaced and not merged.',
      operationId: 'updateTemplate',
      responses: {
        '200': TemplateConfigResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Update template',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TemplateDefinitionNewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    describeRoute({
      description: 'Deletes the template from workspace',
      operationId: 'deleteTemplate',
      responses: {
        '200': SuccessResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Delete template',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    describeRoute({
      description:
        'Creates a copy of a template to the workspace specified in authentication parameters.',
      operationId: 'copyTemplate',
      responses: {
        '200': TemplateConfigResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Copy template',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    describeRoute({
      description:
        'Returns an unique URL which you can use to redirect your user to the editor from your application or use the generated URL as iframe source to show the editor within your application.\n',
      operationId: 'getEditorUrl',
      responses: {
        '200': EditorUrlResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Open editor',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
          language: Schema.optionalKey(Schema.Literals(['en', 'et', 'cs', 'sk', 'ru'])),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ jsonSchemaExamples: [{ id: 12312, name: 'Sample Data' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    describeRoute({
      description:
        'Merges template with data and returns base64 encoded document or a public URL to a document. You can send json encoded data in request body or a public URL to your json file as the data parameter. NB! When the public URL option is used, the document is stored for 30 days and automatically deleted.',
      operationId: 'mergeTemplate',
      responses: {
        '200': DocumentResponse,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
        '500': Error500Response,
      },
      summary: 'Generate document',
      tags: ['Documents'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [19375] }),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My document'] })),
          format: Schema.Literals(['pdf', 'html', 'zip', 'xlsx'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('pdf')))
            .annotate({ jsonSchemaExamples: ['pdf'] }),
          output: Schema.Literals(['base64', 'url', 'I'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('base64')))
            .annotate({ jsonSchemaExamples: ['base64'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
