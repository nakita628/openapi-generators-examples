import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  LabelCreateRequestSchema,
  LabelResponseSchema,
  LabelUpdateSchema,
  LabelsResponseSchema,
} from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    describeRoute({
      operationId: 'GetLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
          description: 'A list of labels',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels',
      tags: ['Labels'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.optionalKey(Schema.String) })),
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
    '/labels',
    describeRoute({
      operationId: 'PostLabels',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'Added label',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a label',
      tags: ['Labels'],
    }),
    validator('json', Schema.toStandardSchemaV1(LabelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:labelID',
    describeRoute({
      operationId: 'GetLabelsID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'A label',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a label',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    describeRoute({
      operationId: 'DeleteLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Label not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    describeRoute({
      operationId: 'PatchLabelsID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'Updated label',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Label not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a label',
      tags: ['Labels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ labelID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
