import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActionResponseSchema,
  CollectionResponsePublicImportErrorForwardPagingSchema,
  CollectionResponsePublicImportResponseForwardPagingSchema,
  PublicImportResponseSchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/imports/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Imports',
      description:
        'Retrieve a list of imports in your HubSpot account. This endpoint allows you to view the imports that have been processed, providing details about each import. It supports pagination to navigate through large sets of import data.',
      operationId: 'get-/crm/imports/2026-09_/crm/imports/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicImportResponseForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/imports/2026-09',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create Import',
      description:
        'Create a new import in your HubSpot account by uploading files and specifying import settings. This endpoint allows you to initiate the import process by providing the necessary files and configuration details.',
      operationId: 'post-/crm/imports/2026-09_/crm/imports/v3',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicImportResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.import'] }],
    }),
    validator('form', type({ 'files?': 'File', 'importRequest?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/imports/2026-09/:importId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get the information on any import',
      description: 'A complete summary of an import record, including any updates.',
      operationId: 'get-/crm/imports/2026-09/{importId}_/crm/imports/v3/{importId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(PublicImportResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'param',
      type({
        importId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/imports/2026-09/:importId/cancel',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Cancel an active import',
      description: 'This allows a developer to cancel an active import.',
      operationId: 'post-/crm/imports/2026-09/{importId}/cancel_/crm/imports/v3/{importId}/cancel',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(ActionResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.import'] }],
    }),
    validator(
      'param',
      type({
        importId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/imports/2026-09/:importId/errors',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve errors for a specific import',
      description:
        'Retrieves detailed error records for a specific import operation, enabling you to identify and troubleshoot records that failed during processing.',
      operationId: 'get-/crm/imports/2026-09/{importId}/errors_/crm/imports/v3/{importId}/errors',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponsePublicImportErrorForwardPagingSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.import'] },
        { oauth2: ['crm.import'] },
        { oauth2: ['crm.objects.companies.import'] },
        { oauth2: ['crm.objects.deals.import'] },
      ],
    }),
    validator(
      'param',
      type({
        importId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'after?': 'string',
        'includeErrorMessage?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeRowData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
