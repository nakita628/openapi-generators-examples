import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CustomerSchema,
  CustomerTimelineSchema,
  InvoiceSchema,
  LeadSourceSchema,
  ResourceIdSchema,
  ConflictResponse,
  CustomerResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
    describeRoute({
      description: 'Retrieve a list of customers.\n',
      operationId: 'GetCustomerCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CustomerSchema)) } },
          description: 'A list of Customers was retrieved successfully.',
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
      summary: 'Retrieve a list of customers',
      tags: ['Customers'],
    }),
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
          q: v.string(),
          expand: v.string(),
          fields: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers',
    describeRoute({
      description:
        "Create a customer without a predefined ID.\nThe customer's primary address\nwill be used as the default address for payment\ninstruments, subscriptions and invoices if none\nare provided.\n\nIf you wish to create the customer with a predefined\nID (which we recommend to prevent duplication), you\nmay use our `PUT` request described below.\n\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n",
      operationId: 'PostCustomer',
      responses: {
        '201': CustomerResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a customer (without an ID)',
      tags: ['Customers'],
    }),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', CustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:id',
    describeRoute({
      description: 'Retrieve a customer with specified identifier string.\n',
      operationId: 'GetCustomer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerSchema) } },
          description: 'Customer was retrieved successfully.',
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
      summary: 'Retrieve a customer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('query', v.partial(v.object({ expand: v.string(), fields: v.string() }))),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:id',
    describeRoute({
      description:
        'Create or update (upsert) a customer with predefined identifier string.\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n',
      operationId: 'PutCustomer',
      responses: {
        '200': CustomerResponse,
        '201': CustomerResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Upsert a customer with predefined ID',
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', CustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:id',
    describeRoute({
      description:
        'Merge one duplicate customer to another target customer and delete the. former.',
      operationId: 'DeleteCustomer',
      responses: {
        '204': {
          description: 'Customer has been merged and removed.',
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
      summary: 'Merge and delete a customer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('query', v.object({ targetCustomerId: v.string() })),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:id/lead-source',
    describeRoute({
      description: 'Retrieve a Lead Source of given customer.\n',
      operationId: 'GetCustomerLeadSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LeadSourceSchema) } },
          description: 'Lead Source was retrieved successfully.',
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
      summary: "Retrieve a customer's Lead Source",
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:id/lead-source',
    describeRoute({
      description: 'Create a Lead Source for a customer.\n',
      operationId: 'PutCustomerLeadSource',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LeadSourceSchema) } },
          description: 'Lead Source was created.',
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
      summary: 'Create a Lead Source for a customer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', LeadSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:id/lead-source',
    describeRoute({
      description: 'Delete a Lead Source that belongs to a certain customer.\n',
      operationId: 'DeleteCustomerLeadSource',
      responses: {
        '204': {
          description: 'Lead Source was deleted.',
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
      summary: 'Delete a Lead Source for a customer',
      tags: ['Customers'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:id/timeline',
    describeRoute({
      description: 'Retrieve a list of customer timeline messages.\n',
      operationId: 'GetCustomerTimelineCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CustomerTimelineSchema)) } },
          description: 'A list of customer timeline messages was retrieved successfully.',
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
      summary: 'Retrieve a list of customer timeline messages',
      tags: ['Customers Timeline'],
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
    '/customers/:id/timeline',
    describeRoute({
      description: 'Create a customer Timeline comment or custom defined event.\n',
      operationId: 'PostCustomerTimeline',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CustomerTimelineSchema) } },
          description: 'Customer Timeline comment or custom defined event was created.',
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
      summary: 'Create a customer Timeline comment or custom defined event',
      tags: ['Customers Timeline'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    validator('json', CustomerTimelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:id/timeline/:messageId',
    describeRoute({
      description: 'Retrieve a customer message with specified identifier string.\n',
      operationId: 'GetCustomerTimeline',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerTimelineSchema) } },
          description: 'Customer message was retrieved successfully.',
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
      summary: 'Retrieve a customer Timeline message',
      tags: ['Customers Timeline'],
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
    '/customers/:id/timeline/:messageId',
    describeRoute({
      description: 'Delete a Customer Timeline message with predefined identifier string.\n',
      operationId: 'DeleteCustomerTimeline',
      responses: {
        '204': {
          description: 'Customer Timeline message was deleted.',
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
      summary: 'Delete a Customer Timeline message',
      tags: ['Customers Timeline'],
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
  .get(
    '/customers/:id/upcoming-invoices',
    describeRoute({
      description:
        'Retrieve a list of upcoming invoices from the subscriptions which belong to. the given customer.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
      operationId: 'GetCustomerUpcomingInvoiceCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InvoiceSchema)) } },
          description: 'Upcoming invoices are retrieved successfully.',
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
      summary: "Retrieve customer's upcoming invoices",
      tags: ['Invoices'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
