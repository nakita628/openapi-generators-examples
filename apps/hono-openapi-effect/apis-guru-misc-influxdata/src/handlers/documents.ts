import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentSchema,
  DocumentCreateSchema,
  DocumentUpdateSchema,
  DocumentsSchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/templates',
    describeRoute({
      operationId: 'GetDocumentsTemplates',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentsSchema)) },
          },
          description: 'A list of template documents',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all templates',
      tags: ['Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates',
    describeRoute({
      operationId: 'PostDocumentsTemplates',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'Template created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a template',
      tags: ['Templates'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID',
    describeRoute({
      operationId: 'GetDocumentsTemplatesID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'The template requested',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a template',
      tags: ['Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/documents/templates/:templateID',
    describeRoute({
      operationId: 'PutDocumentsTemplatesID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'The newly updated template',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a template',
      tags: ['Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID',
    describeRoute({
      operationId: 'DeleteDocumentsTemplatesID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a template',
      tags: ['Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/templates/:templateID/labels',
    describeRoute({
      operationId: 'GetDocumentsTemplatesIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
          description: 'A list of all labels for a template',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a template',
      tags: ['Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/templates/:templateID/labels',
    describeRoute({
      operationId: 'PostDocumentsTemplatesIDLabels',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'The label added to the template',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a template',
      tags: ['Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/templates/:templateID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteDocumentsTemplatesIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Template not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a template',
      tags: ['Templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ templateID: Schema.String, labelID: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
