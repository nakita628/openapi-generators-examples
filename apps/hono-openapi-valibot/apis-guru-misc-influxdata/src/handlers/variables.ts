import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(VariablesSchema) } },
          description: 'A list of variables for an organization',
        },
        '400': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'List all variables',
      tags: ['Variables'],
    }),
    validator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    describeRoute({
      operationId: 'PostVariables',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Variable created',
        },
        default: ServerErrorResponse,
      },
      summary: 'Create a variable',
      tags: ['Variables'],
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID',
    describeRoute({
      operationId: 'GetVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Variable found',
        },
        '404': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Retrieve a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PutVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Replace a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', VariableSchema),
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
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variableID',
    describeRoute({
      operationId: 'PatchVariablesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Variable updated',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'GetVariablesIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a variable',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables/:variableID/labels',
    describeRoute({
      operationId: 'PostVariablesIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The newly added label',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variableID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteVariablesIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Variable not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a variable',
      tags: ['Variables'],
    }),
    validator('param', v.object({ variableID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
