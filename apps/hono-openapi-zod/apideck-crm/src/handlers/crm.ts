import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActivitiesFilterSchema,
  ActivitySchema,
  CompaniesFilterSchema,
  CompaniesSortSchema,
  CompanySchema,
  ContactSchema,
  ContactsFilterSchema,
  ContactsSortSchema,
  LeadSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  NoteSchema,
  OpportunitiesSortSchema,
  OpportunitySchema,
  PipelineSchema,
  UserSchema,
  BadRequestResponseResponse,
  CreateActivityResponseResponse,
  CreateCompanyResponseResponse,
  CreateContactResponseResponse,
  CreateLeadResponseResponse,
  CreateNoteResponseResponse,
  CreateOpportunityResponseResponse,
  CreatePipelineResponseResponse,
  CreateUserResponseResponse,
  DeleteActivityResponseResponse,
  DeleteCompanyResponseResponse,
  DeleteContactResponseResponse,
  DeleteLeadResponseResponse,
  DeleteNoteResponseResponse,
  DeleteOpportunityResponseResponse,
  DeletePipelineResponseResponse,
  DeleteUserResponseResponse,
  GetActivitiesResponseResponse,
  GetActivityResponseResponse,
  GetCompaniesResponseResponse,
  GetCompanyResponseResponse,
  GetContactResponseResponse,
  GetContactsResponseResponse,
  GetCrmLeadResponseResponse,
  GetLeadsResponseResponse,
  GetNoteResponseResponse,
  GetNotesResponseResponse,
  GetOpportunitiesResponseResponse,
  GetOpportunityResponseResponse,
  GetPipelineResponseResponse,
  GetPipelinesResponseResponse,
  GetUserResponseResponse,
  GetUsersResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateActivityResponseResponse,
  UpdateCompanyResponseResponse,
  UpdateContactResponseResponse,
  UpdateLeadResponseResponse,
  UpdateNoteResponseResponse,
  UpdateOpportunityResponseResponse,
  UpdatePipelineResponseResponse,
  UpdateUserResponseResponse,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/activities',
    describeRoute({
      description: 'List activities',
      operationId: 'activitiesAll',
      responses: {
        '200': GetActivitiesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List activities',
      tags: ['Activities'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ActivitiesFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/activities',
    describeRoute({
      description: 'Create activity',
      operationId: 'activitiesAdd',
      responses: {
        '201': CreateActivityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create activity',
      tags: ['Activities'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/activities/:id',
    describeRoute({
      description: 'Get activity',
      operationId: 'activitiesOne',
      responses: {
        '200': GetActivityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get activity',
      tags: ['Activities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/activities/:id',
    describeRoute({
      description: 'Delete activity',
      operationId: 'activitiesDelete',
      responses: {
        '200': DeleteActivityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete activity',
      tags: ['Activities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/activities/:id',
    describeRoute({
      description: 'Update activity',
      operationId: 'activitiesUpdate',
      responses: {
        '200': UpdateActivityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update activity',
      tags: ['Activities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/companies',
    describeRoute({
      description: 'List companies',
      operationId: 'companiesAll',
      responses: {
        '200': GetCompaniesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List companies',
      tags: ['Companies'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: CompaniesFilterSchema.exactOptional(),
        sort: CompaniesSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/companies',
    describeRoute({
      description: 'Create company',
      operationId: 'companiesAdd',
      responses: {
        '201': CreateCompanyResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create company',
      tags: ['Companies'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/companies/:id',
    describeRoute({
      description: 'Get company',
      operationId: 'companiesOne',
      responses: {
        '200': GetCompanyResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get company',
      tags: ['Companies'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/companies/:id',
    describeRoute({
      description: 'Delete company',
      operationId: 'companiesDelete',
      responses: {
        '200': DeleteCompanyResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete company',
      tags: ['Companies'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/companies/:id',
    describeRoute({
      description: 'Update company',
      operationId: 'companiesUpdate',
      responses: {
        '200': UpdateCompanyResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update company',
      tags: ['Companies'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/contacts',
    describeRoute({
      description: 'List contacts',
      operationId: 'contactsAll',
      responses: {
        '200': GetContactsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List contacts',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ContactsFilterSchema.exactOptional(),
        sort: ContactsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/contacts',
    describeRoute({
      description: 'Create contact',
      operationId: 'contactsAdd',
      responses: {
        '201': CreateContactResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create contact',
      tags: ['Contacts'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/contacts/:id',
    describeRoute({
      description: 'Get contact',
      operationId: 'contactsOne',
      responses: {
        '200': GetContactResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get contact',
      tags: ['Contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/contacts/:id',
    describeRoute({
      description: 'Delete contact',
      operationId: 'contactsDelete',
      responses: {
        '200': DeleteContactResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete contact',
      tags: ['Contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/contacts/:id',
    describeRoute({
      description: 'Update contact',
      operationId: 'contactsUpdate',
      responses: {
        '200': UpdateContactResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update contact',
      tags: ['Contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/leads',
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: LeadsFilterSchema.exactOptional(),
        sort: LeadsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/leads',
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
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', LeadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/leads/:id',
    describeRoute({
      description: 'Get lead',
      operationId: 'leadsOne',
      responses: {
        '200': GetCrmLeadResponseResponse,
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/leads/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/leads/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', LeadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/notes',
    describeRoute({
      description: 'List notes',
      operationId: 'notesAll',
      responses: {
        '200': GetNotesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List notes',
      tags: ['Notes'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/notes',
    describeRoute({
      description: 'Create note',
      operationId: 'notesAdd',
      responses: {
        '201': CreateNoteResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create note',
      tags: ['Notes'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/notes/:id',
    describeRoute({
      description: 'Get note',
      operationId: 'notesOne',
      responses: {
        '200': GetNoteResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get note',
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/notes/:id',
    describeRoute({
      description: 'Delete note',
      operationId: 'notesDelete',
      responses: {
        '200': DeleteNoteResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete note',
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/notes/:id',
    describeRoute({
      description: 'Update note',
      operationId: 'notesUpdate',
      responses: {
        '200': UpdateNoteResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update note',
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/opportunities',
    describeRoute({
      description: 'List opportunities',
      operationId: 'opportunitiesAll',
      responses: {
        '200': GetOpportunitiesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List opportunities',
      tags: ['Opportunities'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: z
          .strictObject({
            company_id: z
              .string()
              .meta({ description: 'Company ID to filter on', examples: ['1234'] })
              .exactOptional(),
            monetary_amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Monetary amount to filter on', examples: [75000] })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: 'Status to filter on', examples: ['Completed'] })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description: 'Title of the opportunity to filter on',
                examples: ['Tesla deal'],
              })
              .exactOptional(),
            win_probability: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Win probability to filter on', examples: [50] })
              .exactOptional(),
          })
          .meta({ examples: [{ monetary_amount: 75000, status: 'Completed' }] })
          .exactOptional(),
        sort: OpportunitiesSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/opportunities',
    describeRoute({
      description: 'Create opportunity',
      operationId: 'opportunitiesAdd',
      responses: {
        '201': CreateOpportunityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create opportunity',
      tags: ['Opportunities'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', OpportunitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/opportunities/:id',
    describeRoute({
      description: 'Get opportunity',
      operationId: 'opportunitiesOne',
      responses: {
        '200': GetOpportunityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get opportunity',
      tags: ['Opportunities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/opportunities/:id',
    describeRoute({
      description: 'Delete opportunity',
      operationId: 'opportunitiesDelete',
      responses: {
        '200': DeleteOpportunityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete opportunity',
      tags: ['Opportunities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/opportunities/:id',
    describeRoute({
      description: 'Update opportunity',
      operationId: 'opportunitiesUpdate',
      responses: {
        '200': UpdateOpportunityResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update opportunity',
      tags: ['Opportunities'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', OpportunitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines',
    describeRoute({
      description: 'List pipelines',
      operationId: 'pipelinesAll',
      responses: {
        '200': GetPipelinesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List pipelines',
      tags: ['Pipelines'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines',
    describeRoute({
      description: 'Create pipeline',
      operationId: 'pipelinesAdd',
      responses: {
        '201': CreatePipelineResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create pipeline',
      tags: ['Pipelines'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/:id',
    describeRoute({
      description: 'Get pipeline',
      operationId: 'pipelinesOne',
      responses: {
        '200': GetPipelineResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get pipeline',
      tags: ['Pipelines'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/:id',
    describeRoute({
      description: 'Delete pipeline',
      operationId: 'pipelinesDelete',
      responses: {
        '200': DeletePipelineResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete pipeline',
      tags: ['Pipelines'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/:id',
    describeRoute({
      description: 'Update pipeline',
      operationId: 'pipelinesUpdate',
      responses: {
        '200': UpdatePipelineResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update pipeline',
      tags: ['Pipelines'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', PipelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/users',
    describeRoute({
      description: 'List users',
      operationId: 'usersAll',
      responses: {
        '200': GetUsersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/users',
    describeRoute({
      description: 'Create user',
      operationId: 'usersAdd',
      responses: {
        '201': CreateUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create user',
      tags: ['Users'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/users/:id',
    describeRoute({
      description: 'Get user',
      operationId: 'usersOne',
      responses: {
        '200': GetUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/users/:id',
    describeRoute({
      description: 'Delete user',
      operationId: 'usersDelete',
      responses: {
        '200': DeleteUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete user',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/users/:id',
    describeRoute({
      description: 'Update user',
      operationId: 'usersUpdate',
      responses: {
        '200': UpdateUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
