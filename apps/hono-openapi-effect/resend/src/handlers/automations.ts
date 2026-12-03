import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAutomationsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAutomationRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AutomationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PatchAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchAutomationRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicateAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StopAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAutomationRunsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ automation_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomationRunSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          run_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancelAutomationRunResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.String.check(Schema.isUUID()),
          run_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
