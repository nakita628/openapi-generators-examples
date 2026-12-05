import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PublicTaskSeriesResponseSchema,
  StartTaskSeriesBodySchema,
  UpdateTaskSeriesBodySchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/task-series/2026-09',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create',
      description:
        'Create a new task series in the HubSpot CRM. This endpoint allows you to start a series of tasks by providing the necessary properties and series details. It is useful for automating repetitive task sequences within your CRM workflows.',
      operationId: 'post-/crm/task-series/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTaskSeriesResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.tasks.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
      ],
    }),
    validator('json', StartTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/task-series/2026-09/:taskId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve task series',
      description:
        "Retrieve details of a specific task series using its unique identifier. This endpoint allows you to access the properties and series information associated with the specified taskId. It's useful for obtaining detailed information about a task series, including any custom properties.",
      operationId: 'get-/crm/task-series/2026-09/{taskId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTaskSeriesResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.deals.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.contracts.read'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.read'] },
        { oauth2: ['crm.objects.tickets.read'] },
        { oauth2: ['crm.objects.deals.read'] },
        { oauth2: ['crm.objects.goals.read'] },
        { oauth2: ['crm.objects.line_items.read'] },
        { oauth2: ['crm.objects.services.read'] },
        { oauth2: ['crm.objects.deals.sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.read'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.read'] },
        { oauth2: ['crm.objects.courses.read'] },
        { oauth2: ['crm.objects.companies.read'] },
        { oauth2: ['crm.objects.appointments.sensitive.read.v2'] },
        { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.listings.read'] },
        { oauth2: ['crm.objects.appointments.read'] },
        { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
        { oauth2: ['crm.objects.products.read'] },
        { oauth2: ['crm.objects.projects.read'] },
        { oauth2: ['crm.objects.companies.sensitive.read.v2'] },
        { oauth2: ['crm.schemas.tasks.read'] },
        { oauth2: ['crm.objects.tasks.read'] },
      ],
    }),
    validator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          properties: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', examples: [null] },
                examples: [null],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific task series in your HubSpot account using its unique identifier. This operation permanently removes the task series, and it cannot be undone. Ensure that you have the necessary permissions to perform this action.',
      operationId: 'delete-/crm/task-series/2026-09/{taskId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.tasks.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
      ],
    }),
    validator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update task series',
      description:
        'Update the details of a specific task series in your HubSpot account. This endpoint allows you to modify properties and series configurations for the task identified by the taskId. Use this to adjust task scheduling or update task-related information.',
      operationId: 'patch-/crm/task-series/2026-09/{taskId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicTaskSeriesResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.schemas.tasks.write'] },
        { oauth2: ['crm.objects.tasks.write'] },
      ],
    }),
    validator(
      'param',
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    validator('json', UpdateTaskSeriesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
