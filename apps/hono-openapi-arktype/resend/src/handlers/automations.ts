import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  AutomationSchema,
  ListAutomationsResponseSchema,
  PatchAutomationRequestSchema,
  PatchAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  StopAutomationResponseSchema,
  CancelAutomationRunResponseSchema,
  AutomationRunSchema,
  ListAutomationRunsResponseSchema,
} from '../components'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    describeRoute({
      operationId: 'automations/list',
      tags: ['Automations'],
      summary: 'Retrieve a list of automations',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAutomationsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'status?': "'enabled' | 'disabled'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations',
    describeRoute({
      operationId: 'automations/create',
      tags: ['Automations'],
      summary: 'Create an automation',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreateAutomationResponseSchema) } },
        },
      },
    }),
    validator('json', CreateAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id',
    describeRoute({
      operationId: 'automations/get',
      tags: ['Automations'],
      summary: 'Retrieve a single automation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AutomationSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:automation_id',
    describeRoute({
      operationId: 'automations/remove',
      tags: ['Automations'],
      summary: 'Delete an automation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeleteAutomationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:automation_id',
    describeRoute({
      operationId: 'automations/update',
      tags: ['Automations'],
      summary: 'Update an automation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PatchAutomationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    validator('json', PatchAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/duplicate',
    describeRoute({
      operationId: 'automations/duplicate',
      tags: ['Automations'],
      summary: 'Duplicate an automation',
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DuplicateAutomationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/stop',
    describeRoute({
      operationId: 'automations/stop',
      tags: ['Automations'],
      summary: 'Stop an automation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(StopAutomationResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs',
    describeRoute({
      operationId: 'automations/list-runs',
      tags: ['Automations'],
      summary: 'Retrieve a list of automation runs',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAutomationRunsResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'status?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs/:run_id',
    describeRoute({
      operationId: 'automations/get-run',
      tags: ['Automations'],
      summary: 'Retrieve a single automation run',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AutomationRunSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid', run_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/runs/:run_id/cancel',
    describeRoute({
      operationId: 'automations/cancel-run',
      tags: ['Automations'],
      summary: 'Cancel an automation run',
      description:
        'Stops a running automation run. Steps that have not started yet are skipped. Returns 422 if the run has already finished.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CancelAutomationRunResponseSchema) } },
        },
      },
    }),
    validator('param', type({ automation_id: 'string.uuid', run_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
