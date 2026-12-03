import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  VariableSchema,
  VariablesSchema,
  GeneralServerErrorResponse,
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
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'GetVariablesIDLabels',
      tags: ['Variables'],
      summary: 'List all labels for a variable',
      responses: {
        '200': {
          description: 'A list of all labels for a variable',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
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
      tags: ['Variables'],
      summary: 'Add a label to a variable',
      responses: {
        '201': {
          description: 'The newly added label',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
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
      tags: ['Variables'],
      summary: 'Delete a label from a variable',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Variable not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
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
  .get(
    '/variables',
    describeRoute({
      operationId: 'GetVariables',
      tags: ['Variables'],
      summary: 'List all variables',
      responses: {
        '200': {
          description: 'A list of variables for an organization.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariablesSchema)) },
          },
        },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
      summary: 'Create a variable',
      tags: ['Variables'],
      responses: {
        '201': {
          description: 'Variable created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
        default: GeneralServerErrorResponse,
      },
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
      tags: ['Variables'],
      summary: 'Retrieve a variable',
      responses: {
        '200': {
          description: 'Variable found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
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
      summary: 'Replace a variable',
      tags: ['Variables'],
      responses: {
        '200': {
          description: 'Variable updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
        default: GeneralServerErrorResponse,
      },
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
      tags: ['Variables'],
      summary: 'Delete a variable',
      responses: {
        '204': { description: 'Variable deleted' },
        default: GeneralServerErrorResponse,
      },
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
      summary: 'Update a variable',
      tags: ['Variables'],
      responses: {
        '200': {
          description: 'Variable updated',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variableID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
