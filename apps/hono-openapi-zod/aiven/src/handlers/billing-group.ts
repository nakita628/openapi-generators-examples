import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BillingGroupCreateRequestBodySchema,
  BillingGroupCreateResponseSchema,
  BillingGroupCreditsClaimRequestBodySchema,
  BillingGroupCreditsClaimResponseSchema,
  BillingGroupCreditsListResponseSchema,
  BillingGroupDeleteResponseSchema,
  BillingGroupEventListResponseSchema,
  BillingGroupGetResponseSchema,
  BillingGroupInvoiceGetResponseSchema,
  BillingGroupInvoiceLinesListResponseSchema,
  BillingGroupInvoiceListResponseSchema,
  BillingGroupListResponseSchema,
  BillingGroupProjectAssignResponseSchema,
  BillingGroupProjectListResponseSchema,
  BillingGroupProjectsAssignResponseSchema,
  BillingGroupUpdateRequestBodySchema,
  BillingGroupUpdateResponseSchema,
} from '../components'

export const billingGroupHandler = new Hono()
  .get(
    '/billing-group',
    describeRoute({
      summary: 'List billing groups',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(BillingGroupListResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group',
    describeRoute({
      summary: 'Create a billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupCreate',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(BillingGroupCreateResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('json', BillingGroupCreateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/credits',
    describeRoute({
      summary: 'List billing group credits',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupCreditsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupCreditsListResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/credits',
    describeRoute({
      summary: 'Claim a credit code',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupCreditsClaim',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupCreditsClaimResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    validator('json', BillingGroupCreditsClaimRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id',
    describeRoute({
      summary: 'Get billing group details',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(BillingGroupGetResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billing-group/:billing_group_id',
    describeRoute({
      summary: 'Update billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupUpdate',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(BillingGroupUpdateResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    validator('json', BillingGroupUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing-group/:billing_group_id',
    describeRoute({
      summary: 'Delete billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupDelete',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(BillingGroupDeleteResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/events',
    describeRoute({
      summary: 'List billing group events',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupEventList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupEventListResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/csv',
    describeRoute({
      summary: 'Get a single invoice as a CSV of invoice lines',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupInvoiceCsvGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/csv is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/csv instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Returns a CSV report',
          content: { 'text/csv': { schema: resolver(z.file()) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    validator('query', z.object({ cookie: z.string(), project: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    describeRoute({
      summary: 'Download PDF invoice',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupInvoiceDownload',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Returns a PDF report',
          content: { 'application/pdf': { schema: resolver(z.file()) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        billing_group_id: z.string(),
        invoice_number: z.string(),
        download_cookie: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number',
    describeRoute({
      summary: 'Get a single invoice',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupInvoiceGet',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-07-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupInvoiceGetResponseSchema) },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/lines',
    describeRoute({
      summary: 'Get invoice lines for a single invoice',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupInvoiceLinesList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/lines is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/lines instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupInvoiceLinesListResponseSchema) },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string(), invoice_number: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/invoice',
    describeRoute({
      summary: 'Get invoices generated for billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupInvoiceList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupInvoiceListResponseSchema) },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('retired_api_endpoint')
                          .meta({
                            description: 'retired_api_endpoint: This endpoint has been removed.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/project-assign/:project',
    describeRoute({
      summary: 'Assign project to billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupProjectAssign',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/project-assign/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupProjectAssignResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string(), project: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing-group/:billing_group_id/projects',
    describeRoute({
      summary: 'Get projects assigned to billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupProjectList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupProjectListResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing-group/:billing_group_id/projects-assign',
    describeRoute({
      summary: 'Assign projects to billing group',
      tags: ['BillingGroup'],
      operationId: 'BillingGroupProjectsAssign',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects-assign is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(BillingGroupProjectsAssignResponseSchema) },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', z.object({ billing_group_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
