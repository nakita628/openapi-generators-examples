import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvoiceSchema,
  InvoiceIssueSchema,
  InvoiceItemSchema,
  InvoiceReissueSchema,
  InvoiceTimelineSchema,
  InvoiceTransactionSchema,
  InvoiceTransactionAllocationSchema,
  ResourceIdSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    describeRoute({
      description: 'Retrieve a list of invoices.\n',
      operationId: 'GetInvoiceCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InvoiceSchema)) } },
          description: 'A list of invoices was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of invoices',
      tags: ['Invoices'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices',
    describeRoute({
      description: 'Create an invoice.\n',
      operationId: 'PostInvoice',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create an invoice',
      tags: ['Invoices'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id',
    describeRoute({
      description: 'Retrieve an invoice with specified identifier string.\n',
      operationId: 'GetInvoice',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceSchema) },
            'application/pdf': { schema: resolver(InvoiceSchema) },
          },
          description: 'Invoice was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'header',
      v.object({
        'organization-id': v.optional(ResourceIdSchema),
        accept: v.optional(v.picklist(['application/json', 'application/pdf']), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:id',
    describeRoute({
      description: 'Create or update an invoice with predefined identifier string.\n',
      operationId: 'PutInvoice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create or update an invoice with predefined ID',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/abandon',
    describeRoute({
      description: 'Abandon an invoice with specified identifier string.\n',
      operationId: 'PostInvoiceAbandonment',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was abandoned successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Abandon an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/issue',
    describeRoute({
      description:
        'Issue an invoice with specified identifier string. It must be in `draft` status.\n',
      operationId: 'PostInvoiceIssuance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was issued successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Issue an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceIssueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id/items',
    describeRoute({
      description: 'Retrieve an invoice items with specified invoice identifier string.\n',
      operationId: 'GetInvoiceItemCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InvoiceItemSchema)) } },
          description: 'Invoice items were retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve invoice items',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          expand: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/items',
    describeRoute({
      description: 'Create an invoice item.\n',
      operationId: 'PostInvoiceItem',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceItemSchema) } },
          description: 'InvoiceItem was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create an invoice item',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/recalculate',
    describeRoute({
      description:
        'Recalculate an invoice with specified identifier string.\nIt will recalculate shipping rates, taxes, discounts. It is useful when coupon was revoked or customer redeemed coupon after invoice was issued and you want to apply it to this invoice.\n',
      operationId: 'PostInvoiceRecalculation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was recalculated successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Recalculate an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/reissue',
    describeRoute({
      description:
        'Reissue an invoice with specified identifier string. It must be issued. (status must be `unpaid` or `past-due`).\n',
      operationId: 'PostInvoiceReissuance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was reissued successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Reissue an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceReissueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id/timeline',
    describeRoute({
      description: 'Retrieve a list of invoice timeline messages.\n',
      operationId: 'GetInvoiceTimelineCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InvoiceTimelineSchema)) } },
          description: 'A list of invoice timeline messages was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of invoice timeline messages',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          q: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/timeline',
    describeRoute({
      description: 'Create an invoice Timeline comment.\n',
      operationId: 'PostInvoiceTimeline',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceTimelineSchema) } },
          description: 'Invoice Timeline comment was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create an invoice Timeline comment',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceTimelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id/timeline/:messageId',
    describeRoute({
      description: 'Retrieve a invoice message with specified identifier string.\n',
      operationId: 'GetInvoiceTimeline',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvoiceTimelineSchema) } },
          description: 'Invoice message was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an Invoice Timeline message',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invoices/:id/timeline/:messageId',
    describeRoute({
      description: 'Delete an Invoice Timeline message with predefined identifier string.\n',
      operationId: 'DeleteInvoiceTimeline',
      responses: {
        '204': {
          description: 'Invoice Timeline message was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Delete an Invoice Timeline message',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/transaction',
    describeRoute({
      description:
        'Apply a transaction to an invoice. The invoice must be unpaid. The transaction must have a non-zero unused amount (not fully applied to other invoices).\n',
      operationId: 'PostInvoiceTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Transaction was applied to invoice successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Apply a transaction to an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', InvoiceTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id/transaction-allocations',
    describeRoute({
      description: 'Get the precise amounts from a transaction allocated as invoice payments.',
      operationId: 'GetInvoiceTransactionAllocationCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(InvoiceTransactionAllocationSchema)) },
          },
          description: 'List of allocations was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get transaction amounts allocated to an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices/:id/void',
    describeRoute({
      description: 'Void an invoice with specified identifier string.\n',
      operationId: 'PostInvoiceVoid',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was voided successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Void an invoice',
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
