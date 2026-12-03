import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(ListAutomationsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(CreateAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAutomationRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(DeleteAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(PatchAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchAutomationRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(DuplicateAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(StopAutomationResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(ListAutomationRunsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ automation_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationRunSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          automation_id: Type.String({ format: 'uuid' }),
          run_id: Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(CancelAutomationRunResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          automation_id: Type.String({ format: 'uuid' }),
          run_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
