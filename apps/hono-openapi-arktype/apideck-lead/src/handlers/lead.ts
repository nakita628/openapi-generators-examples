import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LeadSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  BadRequestResponseResponse,
  CreateLeadResponseResponse,
  DeleteLeadResponseResponse,
  GetLeadResponseResponse,
  GetLeadsResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateLeadResponseResponse,
} from '../components'

export const leadHandler = new Hono()
  .get(
    '/lead/leads',
    describeRoute({
      description: 'List leads',
      operationId: 'leadsAll',
      responses: {
        '200': GetLeadsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List leads',
      tags: ['Leads'],
    }),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': LeadsFilterSchema,
        'sort?': LeadsSortSchema,
        'fields?': 'string | null',
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lead/leads',
    describeRoute({
      description: 'Create lead',
      operationId: 'leadsAdd',
      responses: {
        '201': CreateLeadResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create lead',
      tags: ['Leads'],
    }),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    validator('json', LeadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lead/leads/:id',
    describeRoute({
      description: 'Get lead',
      operationId: 'leadsOne',
      responses: {
        '200': GetLeadResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get lead',
      tags: ['Leads'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': 'string | null',
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lead/leads/:id',
    describeRoute({
      description: 'Delete lead',
      operationId: 'leadsDelete',
      responses: {
        '200': DeleteLeadResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete lead',
      tags: ['Leads'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lead/leads/:id',
    describeRoute({
      description: 'Update lead',
      operationId: 'leadsUpdate',
      responses: {
        '200': UpdateLeadResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update lead',
      tags: ['Leads'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    validator('json', LeadSchema),
    (c) => { throw new Error('Not implemented') },
  )
