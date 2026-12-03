import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  ErrorResponseSchema,
  GetAllTriggersResponseSchema,
} from '../components'

export const triggersHandler = new Hono()
  .get(
    '/triggers',
    describeRoute({
      description: '',
      operationId: 'getAllTriggers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAllTriggersResponseSchema) } },
          description: 'successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all triggers you have access to',
      tags: ['triggers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/triggers',
    describeRoute({
      description: '',
      operationId: 'addTrigger',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AddTriggerResponseSchema) } },
          description: 'successful add operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid input',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
      },
      summary: 'Setup a trigger',
      tags: ['triggers'],
    }),
    validator('json', AddTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/triggers/:trigger',
    describeRoute({
      operationId: 'updateTrigger',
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
      summary: 'Update a trigger',
      tags: ['triggers'],
    }),
    validator('param', v.object({ trigger: v.string() })),
    validator('json', AddTriggerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/triggers/:trigger',
    describeRoute({
      operationId: 'deleteTrigger',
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
      summary: 'Delete a trigger',
      tags: ['triggers'],
    }),
    validator('param', v.object({ trigger: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
