import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupListResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('json', toStandardSchemaV1(BillingGroupCreateRequestBodySchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupCreditsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupCreditsClaimResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BillingGroupCreditsClaimRequestBodySchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
    validator('json', toStandardSchemaV1(BillingGroupUpdateRequestBodySchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupEventListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('retired_api_endpoint', {
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ cookie: Type.String(), project: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: { 'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('retired_api_endpoint', {
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billing_group_id: Type.String(),
          invoice_number: Type.String(),
          download_cookie: Type.String(),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupInvoiceGetResponseSchema)),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('retired_api_endpoint', {
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupInvoiceLinesListResponseSchema)),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('retired_api_endpoint', {
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ billing_group_id: Type.String(), invoice_number: Type.String() }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupInvoiceListResponseSchema)),
            },
          },
        },
        '410': {
          description: 'URI no longer exists and has been permanently removed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('retired_api_endpoint', {
                              description: 'retired_api_endpoint: This endpoint has been removed.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupProjectAssignResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ billing_group_id: Type.String(), project: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupProjectListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillingGroupProjectsAssignResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ billing_group_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
