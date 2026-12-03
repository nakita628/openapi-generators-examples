import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(BudgetResponseSchema)) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          parent: Schema.String,
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BudgetRequestSchema) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) }),
                ),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(BudgetResponseSchema) }),
                ),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(BudgetRequestSchema) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
