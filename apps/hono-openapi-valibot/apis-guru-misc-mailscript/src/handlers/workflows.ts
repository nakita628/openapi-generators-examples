import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddWorkflowRequestSchema,
  ErrorResponseSchema,
  GetAllWorkflowsResponseSchema,
  SetWorkflowRequestSchema,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      description: '',
      operationId: 'getAllWorkflows',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAllWorkflowsResponseSchema) } },
          description: 'successful operation',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Get all workflows you have access to',
      tags: ['workflows'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    describeRoute({
      description: '',
      operationId: 'addWorkflow',
      responses: {
        '201': { description: 'successful operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Internal error',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '405': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
      },
      summary: 'Setup workflow',
      tags: ['workflows'],
    }),
    validator('json', AddWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/set',
    describeRoute({
      operationId: 'setWorkflow',
      responses: {
        '204': { description: 'Successful update operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Set a property on a workflow',
      tags: ['workflows'],
    }),
    validator('json', SetWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workflows/:workflow',
    describeRoute({
      operationId: 'updateWorkflow',
      responses: {
        '200': { description: 'Successful update operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Update an workflow',
      tags: ['workflows'],
    }),
    validator('param', v.object({ workflow: v.string() })),
    validator('json', AddWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:workflow',
    describeRoute({
      operationId: 'deleteWorkflow',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Delete a workflow',
      tags: ['workflows'],
    }),
    validator('param', v.object({ workflow: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
