import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProjectsSchema,
  ProjectCreateOrUpdateSchema,
  ProjectPatchSchema,
  ProjectSchema,
  TasksSchema,
  TaskSchema,
  ChargeTypeSchema,
  TaskCreateOrUpdateSchema,
  TimeEntriesSchema,
  TimeEntrySchema,
  TimeEntryCreateOrUpdateSchema,
  _400ErrorResponse,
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

export const projectsHandler = new Hono()
  .get(
    '/Projects',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves all projects',
      operationId: 'getProjects',
      description: 'Allows you to retrieve, create and update projects.',
      responses: {
        '200': {
          description: 'OK/success, returns a list of project objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectsSchema)),
              example: {
                pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 9 },
                items: [
                  {
                    projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                    contactId: '216830cb-9a68-487e-928b-c1a7ccc4fc81',
                    name: 'FooProject28916',
                    currencyCode: 'AUD',
                    minutesLogged: 180,
                    totalTaskAmount: { currency: 'AUD', value: 60 },
                    totalExpenseAmount: { currency: 'AUD', value: 499 },
                    minutesToBeInvoiced: 180,
                    taskAmountToBeInvoiced: { currency: 'AUD', value: 60 },
                    taskAmountInvoiced: { currency: 'AUD', value: 0 },
                    expenseAmountToBeInvoiced: { currency: 'AUD', value: 499 },
                    expenseAmountInvoiced: { currency: 'AUD', value: 0 },
                    projectAmountInvoiced: { currency: 'AUD', value: 0 },
                    deposit: { currency: 'AUD', value: 0 },
                    depositApplied: { currency: 'AUD', value: 0 },
                    creditNoteAmount: { currency: 'AUD', value: 0 },
                    totalInvoiced: { currency: 'AUD', value: 0 },
                    totalToBeInvoiced: { currency: 'AUD', value: 559 },
                    deadlineUtc: '2020-03-03T15:00:00Z',
                    estimate: { currency: 'AUD', value: 99.99 },
                    status: 'INPROGRESS',
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          contactID: Type.Optional(Type.String({ format: 'uuid' })),
          states: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      examples: ['100'],
                      pattern: '^-?(?:0|[1-9]\\d*)$',
                      default: '50',
                    }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Create one or more new projects',
      operationId: 'createProject',
      responses: {
        '201': {
          description: 'OK/success, returns the new project object',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
              example: {
                projectId: 'ed957eee-bc6f-4f52-a663-aa42e6af9620',
                contactId: '216830cb-9a68-487e-928b-c1a7ccc4fc81',
                name: 'New Kitchen',
                currencyCode: 'AUD',
                minutesLogged: 0,
                totalTaskAmount: { currency: 'AUD', value: 0 },
                totalExpenseAmount: { currency: 'AUD', value: 0 },
                minutesToBeInvoiced: 0,
                taskAmountToBeInvoiced: { currency: 'AUD', value: 0 },
                taskAmountInvoiced: { currency: 'AUD', value: 0 },
                expenseAmountToBeInvoiced: { currency: 'AUD', value: 0 },
                expenseAmountInvoiced: { currency: 'AUD', value: 0 },
                projectAmountInvoiced: { currency: 'AUD', value: 0 },
                deposit: { currency: 'AUD', value: 0 },
                depositApplied: { currency: 'AUD', value: 0 },
                creditNoteAmount: { currency: 'AUD', value: 0 },
                totalInvoiced: { currency: 'AUD', value: 0 },
                totalToBeInvoiced: { currency: 'AUD', value: 0 },
                deadlineUtc: '2020-03-03T15:00:00Z',
                estimate: { currency: 'AUD', value: 99.99 },
                status: 'INPROGRESS',
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves a single project',
      operationId: 'getProject',
      description: 'Allows you to retrieve a specific project using the projectId',
      responses: {
        '200': {
          description: 'OK/success, returns the specified project object',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectSchema)),
              example: {
                projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                contactId: '216830cb-9a68-487e-928b-c1a7ccc4fc81',
                name: 'Remodeling 2012',
                currencyCode: 'AUD',
                minutesLogged: 180,
                totalTaskAmount: { currency: 'AUD', value: 60 },
                totalExpenseAmount: { currency: 'AUD', value: 499 },
                minutesToBeInvoiced: 180,
                taskAmountToBeInvoiced: { currency: 'AUD', value: 60 },
                taskAmountInvoiced: { currency: 'AUD', value: 0 },
                expenseAmountToBeInvoiced: { currency: 'AUD', value: 499 },
                expenseAmountInvoiced: { currency: 'AUD', value: 0 },
                projectAmountInvoiced: { currency: 'AUD', value: 0 },
                deposit: { currency: 'AUD', value: 0 },
                depositApplied: { currency: 'AUD', value: 0 },
                creditNoteAmount: { currency: 'AUD', value: 0 },
                totalInvoiced: { currency: 'AUD', value: 0 },
                totalToBeInvoiced: { currency: 'AUD', value: 559 },
                deadlineUtc: '2020-03-03T15:00:00Z',
                estimate: { currency: 'AUD', value: 99.99 },
                status: 'INPROGRESS',
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Updates a specific project',
      operationId: 'updateProject',
      description: 'Allows you to update a specific projects.',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Projects/:projectId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'creates a project for the specified contact',
      operationId: 'patchProject',
      description: 'Allows you to update a specific projects.',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves all project tasks',
      operationId: 'getTasks',
      description: 'Allows you to retrieve a specific project',
      responses: {
        '200': {
          description: 'OK/success, returns a list of task objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TasksSchema)),
              example: {
                pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 1 },
                items: [
                  {
                    name: 'Demolition',
                    rate: { currency: 'AUD', value: 20 },
                    chargeType: 'TIME',
                    status: 'ACTIVE',
                    estimateMinutes: 12000,
                    taskId: '7be77337-feec-4458-bb1b-dbaa5a4aafce',
                    projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                    totalMinutes: 180,
                    totalAmount: { currency: 'AUD', value: 60 },
                    minutesToBeInvoiced: 180,
                    minutesInvoiced: 0,
                    nonChargeableMinutes: 0,
                    fixedMinutes: 0,
                    amountToBeInvoiced: { currency: 'AUD', value: 60 },
                    amountInvoiced: { currency: 'AUD', value: 0 },
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['10'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          taskIds: Type.Optional(Type.String()),
          chargeType: Type.Optional(ChargeTypeSchema),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Tasks',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Allows you to create a task',
      operationId: 'createTask',
      description: 'Allows you to create a specific task',
      responses: {
        '201': {
          description: 'OK/success, returns the new task object',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskSchema)),
              example: {
                name: 'Demolition',
                rate: { currency: 'AUD', value: 20 },
                chargeType: 'TIME',
                status: 'ACTIVE',
                estimateMinutes: 12000,
                taskId: '00000000-0000-0000-0000-000000000000',
                projectId: '00000000-0000-0000-0000-000000000000',
                totalMinutes: 300,
                totalAmount: { currency: 'AUD', value: 100 },
                minutesToBeInvoiced: 300,
                minutesInvoiced: 0,
                nonChargeableMinutes: 0,
                fixedMinutes: 0,
                amountToBeInvoiced: { currency: 'AUD', value: 100 },
                amountInvoiced: { currency: 'AUD', value: 0 },
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Tasks/:taskId',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves a single project task',
      operationId: 'getTask',
      description: 'Allows you to retrieve a specific project',
      responses: {
        '200': {
          description: 'OK/success, returns the specified task object',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskSchema)),
              example: {
                name: 'Demolition',
                rate: { currency: 'AUD', value: 20 },
                chargeType: 'TIME',
                status: 'ACTIVE',
                estimateMinutes: 12000,
                taskId: '7be77337-feec-4458-bb1b-dbaa5a4aafce',
                projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                totalMinutes: 300,
                totalAmount: { currency: 'AUD', value: 100 },
                minutesToBeInvoiced: 300,
                minutesInvoiced: 0,
                nonChargeableMinutes: 0,
                fixedMinutes: 0,
                amountToBeInvoiced: { currency: 'AUD', value: 100 },
                amountInvoiced: { currency: 'AUD', value: 0 },
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          taskId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Tasks/:taskId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Allows you to update a task',
      operationId: 'updateTask',
      description: 'Allows you to update a specific task',
      responses: {
        '204': { description: 'OK/Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          taskId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Tasks/:taskId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Allows you to delete a task',
      operationId: 'deleteTask',
      description: 'Allows you to delete a specific task',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          taskId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves all time entries associated with a specific project',
      operationId: 'getTimeEntries',
      description: 'Allows you to retrieve the time entries associated with a specific project',
      responses: {
        '200': {
          description: 'OK/success, returns a list of time entry objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimeEntriesSchema)),
              example: {
                pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 9 },
                items: [
                  {
                    timeEntryId: '3cd35eca-704f-4bca-b258-236028ae8ed1',
                    userId: '740add2a-a703-4b8a-a670-1093919c2040',
                    projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                    taskId: '7be77337-feec-4458-bb1b-dbaa5a4aafce',
                    dateUtc: '2020-02-27T15:00:00Z',
                    dateEnteredUtc: '2020-02-28T03:24:29.2215641Z',
                    duration: 45,
                    description: 'My description',
                    status: 'ACTIVE',
                  },
                  {
                    timeEntryId: '00000000-0000-0000-0000-000000000000',
                    userId: '00000000-0000-0000-0000-000000000000',
                    projectId: '00000000-0000-0000-0000-000000000000',
                    taskId: '00000000-0000-0000-0000-000000000000',
                    dateUtc: '2020-02-26T15:00:00Z',
                    dateEnteredUtc: '2020-02-28T03:24:29.2215641Z',
                    duration: 30,
                    description: 'My description',
                    status: 'ACTIVE',
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ format: 'uuid' })),
          taskId: Type.Optional(Type.String({ format: 'uuid' })),
          invoiceId: Type.Optional(Type.String({ format: 'uuid' })),
          contactId: Type.Optional(Type.String({ format: 'uuid' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['10'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          states: Type.Optional(Type.Array(Type.String())),
          isChargeable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dateAfterUtc: Type.Optional(Type.String({ format: 'date-time' })),
          dateBeforeUtc: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Projects/:projectId/Time',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Creates a time entry for a specific project',
      operationId: 'createTimeEntry',
      description: 'Allows you to create a specific task',
      responses: {
        '200': {
          description: 'OK/success, returns the newly created time entry',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimeEntrySchema)),
              example: {
                timeEntryId: 'c6539534-f1d2-43a6-80df-3bd1f8aca24d',
                userId: 'c6539534-f1d2-43a6-80df-3bd1f8aca24d',
                projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                taskId: '7be77337-feec-4458-bb1b-dbaa5a4aafce',
                dateUtc: '2020-02-26T15:00:00Z',
                dateEnteredUtc: '2020-02-28T20:37:42.8652832Z',
                duration: 30,
                description: 'My description',
                status: 'ACTIVE',
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TimeEntryCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Projects/:projectId/Time/:timeEntryId',
    describeRoute({
      security: [{ OAuth2: ['projects', 'projects.read'] }],
      tags: ['Project'],
      summary: 'Retrieves a single time entry for a specific project',
      operationId: 'getTimeEntry',
      description: 'Allows you to get a single time entry in a project',
      responses: {
        '200': {
          description: 'OK/success, returns the specified time entry',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimeEntrySchema)),
              example: {
                timeEntryId: '3cd35eca-704f-4bca-b258-236028ae8ed1',
                userId: '740add2a-a703-4b8a-a670-1093919c2040',
                projectId: 'b021e7cb-1903-4292-b48b-5b27b4271e3e',
                taskId: '7be77337-feec-4458-bb1b-dbaa5a4aafce',
                dateUtc: '2020-02-27T15:00:00Z',
                dateEnteredUtc: '2020-02-21T21:41:22.2642727Z',
                duration: 45,
                description: 'My description',
                status: 'ACTIVE',
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          timeEntryId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Projects/:projectId/Time/:timeEntryId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Updates a time entry for a specific project',
      operationId: 'updateTimeEntry',
      description: 'Allows you to update time entry in a project',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          timeEntryId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TimeEntryCreateOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Projects/:projectId/Time/:timeEntryId',
    describeRoute({
      security: [{ OAuth2: ['projects'] }],
      tags: ['Project'],
      summary: 'Deletes a time entry for a specific project',
      operationId: 'deleteTimeEntry',
      description: 'Allows you to delete a specific time entry',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ format: 'uuid' }),
          timeEntryId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
