import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          contactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          states: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectCreateOrUpdateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectCreateOrUpdateSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectPatchSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TasksSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          taskIds: Schema.optionalKey(Schema.String),
          chargeType: Schema.optionalKey(ChargeTypeSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(TaskSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskCreateOrUpdateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TaskSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskCreateOrUpdateSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(TimeEntriesSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          taskId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          invoiceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          contactId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          states: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          isChargeable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dateAfterUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dateBeforeUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(TimeEntrySchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TimeEntryCreateOrUpdateSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(TimeEntrySchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TimeEntryCreateOrUpdateSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
