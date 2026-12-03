import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingEntryCompactSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const timeTrackingCategoriesHandler = new Hono()
  .get(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Get a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns the complete time tracking category record for a single time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    }),
    validator('param', z.object({ time_tracking_category_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Update a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nUpdates the properties of a time tracking category. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated time tracking category record.',
      tags: ['Time tracking categories'],
      operationId: 'updateTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully updated the time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
    }),
    validator('param', z.object({ time_tracking_category_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TimeTrackingCategoryUpdateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_categories/:time_tracking_category_gid',
    describeRoute({
      summary: 'Delete a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:delete</code>\n\nDeletes a specific, existing time tracking category.\n\nReturns an empty data record.',
      tags: ['Time tracking categories'],
      operationId: 'deleteTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully deleted the specified time tracking category.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:delete'] }],
    }),
    validator('param', z.object({ time_tracking_category_gid: z.string() })),
    validator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries',
    describeRoute({
      summary: 'Get time tracking entries for a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking entries filtered by a given time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingEntriesForTimeTrackingCategory',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking entries.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    }),
    validator('param', z.object({ time_tracking_category_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'attributable_to',
                'attributable_to.name',
                'attributable_to.resource_subtype',
                'categories',
                'categories.color',
                'categories.name',
                'created_by',
                'created_by.name',
                'duration_minutes',
                'entered_on',
                'offset',
                'path',
                'uri',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_categories',
    describeRoute({
      summary: 'Get time tracking categories for a workspace',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking categories for a given workspace.',
      tags: ['Time tracking categories'],
      operationId: 'getTimeTrackingCategories',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking categories.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(TimeTrackingCategoryCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        is_archived: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name', 'offset', 'path', 'uri'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/time_tracking_categories',
    describeRoute({
      summary: 'Create a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nCreates a new time tracking category in a given workspace.\n\nReturns the record of the newly created time tracking category.',
      tags: ['Time tracking categories'],
      operationId: 'createTimeTrackingCategory',
      responses: {
        '201': {
          description: 'Successfully created a time tracking category.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['color', 'is_archived', 'name'])),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TimeTrackingCategoryCreateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
