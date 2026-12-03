import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BudgetResponseSchema,
  BudgetRequestSchema,
  EmptyResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    describeRoute({
      summary: 'Get all budgets',
      description:
        'Gets all budgets for a given *parent*. This will at most return a list of size 1 for a given *parent*.',
      operationId: 'getBudgets',
      tags: ['Budgets'],
      responses: {
        '200': {
          description: 'Successfully retrieved the requested budgets.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(BudgetResponseSchema) }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets',
    describeRoute({
      summary: 'Create a budget',
      description: 'Creates a new budget.',
      tags: ['Budgets'],
      operationId: 'createBudget',
      responses: {
        '201': {
          description: 'Successfully created a new budget.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: BudgetResponseSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: BudgetRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_gid',
    describeRoute({
      summary: 'Get a budget',
      description: 'Returns the complete budget record for a single budget.',
      tags: ['Budgets'],
      operationId: 'getBudget',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested budget.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: BudgetResponseSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', v.object({ budget_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'actual',
                'actual.billable_status_filter',
                'actual.units',
                'actual.value',
                'budget_type',
                'estimate',
                'estimate.billable_status_filter',
                'estimate.enabled',
                'estimate.source',
                'estimate.units',
                'estimate.value',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'total',
                'total.enabled',
                'total.units',
                'total.value',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_gid',
    describeRoute({
      summary: 'Update a budget',
      description:
        'An existing budget can be updated by making a PUT request on the URL for\nthat budget. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.',
      tags: ['Budgets'],
      operationId: 'updateBudget',
      responses: {
        '200': {
          description: 'Successfully updated the budget.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: BudgetResponseSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', v.object({ budget_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'actual',
                'actual.billable_status_filter',
                'actual.units',
                'actual.value',
                'budget_type',
                'estimate',
                'estimate.billable_status_filter',
                'estimate.enabled',
                'estimate.source',
                'estimate.units',
                'estimate.value',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'total',
                'total.enabled',
                'total.units',
                'total.value',
              ]),
            ),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: BudgetRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_gid',
    describeRoute({
      summary: 'Delete a budget',
      description:
        'A specific, existing budget can be deleted by making a DELETE request on the URL for that budget.\n\nReturns an empty data record.',
      tags: ['Budgets'],
      operationId: 'deleteBudget',
      responses: {
        '200': {
          description: 'Successfully deleted the specified budget.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', v.object({ budget_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
