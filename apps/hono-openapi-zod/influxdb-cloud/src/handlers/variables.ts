import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  VariableSchema,
  VariablesSchema,
  GeneralServerErrorResponse,
} from '../components'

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
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelMappingSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ variableID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(VariablesSchema) } },
        },
        '400': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', VariableSchema),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
        '404': GeneralServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', VariableSchema),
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
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', z.object({ variableID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
