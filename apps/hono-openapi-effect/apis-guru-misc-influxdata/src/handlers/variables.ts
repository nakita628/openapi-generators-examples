import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  VariableSchema,
  VariablesSchema,
  ServerErrorResponse,
} from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    describeRoute({
      operationId: 'GetVariables',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariablesSchema)) },
          },
          description: 'A list of variables for an organization',
        },
        '400': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'List all variables',
      tags: ['Variables'],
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
    '/variables',
    describeRoute({
      operationId: 'PostVariables',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'Variable created',
        },
        default: ServerErrorResponse,
      },
      summary: 'Create a variable',
      tags: ['Variables'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    describeRoute({
      operationId: 'GetVariablesID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'Variable found',
        },
        '404': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PutVariablesID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Replace a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID',
    describeRoute({
      operationId: 'DeleteVariablesID',
      responses: { '204': { description: 'Variable deleted' }, default: ServerErrorResponse },
      summary: 'Delete a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PatchVariablesID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'GetVariablesIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
          description: 'A list of all labels for a variable',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'PostVariablesIDLabels',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
          description: 'The newly added label',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a variable',
      tags: ['Variables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ variableID: Schema.String }))),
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
    '/variables/:variableID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteVariablesIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Variable not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a variable',
      tags: ['Variables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ variableID: Schema.String, labelID: Schema.String }),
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
