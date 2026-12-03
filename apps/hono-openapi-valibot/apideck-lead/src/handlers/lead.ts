import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        filter: v.optional(LeadsFilterSchema),
        sort: v.optional(LeadsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', LeadSchema),
    (c) => { throw new Error('Not implemented') },
  )
