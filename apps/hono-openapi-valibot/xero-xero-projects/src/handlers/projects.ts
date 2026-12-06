import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(ProjectsSchema),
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
      v.object({
        projectIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        contactID: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        states: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [1] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500, examples: [100] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '50',
          ),
          v.metadata({ examples: [100], default: 50 }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
              schema: resolver(ProjectSchema),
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
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', ProjectCreateOrUpdateSchema),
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
              schema: resolver(ProjectSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', ProjectCreateOrUpdateSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', ProjectPatchSchema),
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
              schema: resolver(TasksSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [1] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [10] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
          taskIds: v.string(),
          chargeType: ChargeTypeSchema,
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
              schema: resolver(TaskSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', TaskCreateOrUpdateSchema),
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
              schema: resolver(TaskSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        taskId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        taskId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', TaskCreateOrUpdateSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        taskId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
              schema: resolver(TimeEntriesSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          taskId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          invoiceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          contactId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [1] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', examples: [10] }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
          states: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          isChargeable: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          dateAfterUtc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          dateBeforeUtc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
              schema: resolver(TimeEntrySchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', TimeEntryCreateOrUpdateSchema),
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
              schema: resolver(TimeEntrySchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timeEntryId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timeEntryId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', TimeEntryCreateOrUpdateSchema),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timeEntryId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
