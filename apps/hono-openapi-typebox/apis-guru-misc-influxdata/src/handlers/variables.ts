import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  VariableSchema,
  VariablesSchema,
  ServerErrorResponse,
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

export const variablesHandler = new Hono()
  .get(
    '/variables',
    describeRoute({
      operationId: 'GetVariables',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariablesSchema)) },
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
      toStandardSchemaV1(
        Type.Object({ org: Type.Optional(Type.String()), orgID: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    describeRoute({
      operationId: 'PostVariables',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Variable created',
        },
        default: ServerErrorResponse,
      },
      summary: 'Create a variable',
      tags: ['Variables'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    describeRoute({
      operationId: 'GetVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Variable found',
        },
        '404': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a variable',
      tags: ['Variables'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PutVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Replace a variable',
      tags: ['Variables'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(VariableSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PatchVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a variable',
      tags: ['Variables'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'GetVariablesIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
          description: 'A list of all labels for a variable',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a variable',
      tags: ['Variables'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
          description: 'The newly added label',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a variable',
      tags: ['Variables'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteVariablesIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Variable not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a variable',
      tags: ['Variables'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ variableID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
