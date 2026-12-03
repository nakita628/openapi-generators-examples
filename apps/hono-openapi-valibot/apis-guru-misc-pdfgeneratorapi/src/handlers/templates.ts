import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('json', TemplateDefinitionNewSchema),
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
      v.object({
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
      }),
    ),
    validator('json', BatchDataSchema),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
    ),
    validator('json', TemplateDefinitionNewSchema),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
      }),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.string()),
      }),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        language: v.optional(v.picklist(['en', 'et', 'cs', 'sk', 'ru'])),
      }),
    ),
    validator(
      'json',
      v.pipe(v.object({}), v.metadata({ examples: [{ id: 12312, name: 'Sample Data' }] })),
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
      v.object({
        templateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [19375] }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My document'] }))),
        format: v.pipe(
          v.optional(v.picklist(['pdf', 'html', 'zip', 'xlsx']), 'pdf'),
          v.metadata({ examples: ['pdf'] }),
        ),
        output: v.pipe(
          v.optional(v.picklist(['base64', 'url', 'I']), 'base64'),
          v.metadata({ examples: ['base64'] }),
        ),
      }),
    ),
    validator('json', DataSchema),
    (c) => { throw new Error('Not implemented') },
  )
