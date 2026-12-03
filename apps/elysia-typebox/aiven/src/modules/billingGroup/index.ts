import { Elysia, t } from 'elysia'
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
} from '../../components/schemas'
import { BillingGroupModel } from './model'

export const billingGroup = new Elysia()
  .model({
    BillingGroupCreateRequestBody: BillingGroupCreateRequestBodySchema,
    BillingGroupCreateResponse: BillingGroupCreateResponseSchema,
    BillingGroupCreditsClaimRequestBody: BillingGroupCreditsClaimRequestBodySchema,
    BillingGroupCreditsClaimResponse: BillingGroupCreditsClaimResponseSchema,
    BillingGroupCreditsListResponse: BillingGroupCreditsListResponseSchema,
    BillingGroupDeleteResponse: BillingGroupDeleteResponseSchema,
    BillingGroupEventListResponse: BillingGroupEventListResponseSchema,
    BillingGroupGetResponse: BillingGroupGetResponseSchema,
    BillingGroupInvoiceGetResponse: BillingGroupInvoiceGetResponseSchema,
    BillingGroupInvoiceLinesListResponse: BillingGroupInvoiceLinesListResponseSchema,
    BillingGroupInvoiceListResponse: BillingGroupInvoiceListResponseSchema,
    BillingGroupListResponse: BillingGroupListResponseSchema,
    BillingGroupProjectAssignResponse: BillingGroupProjectAssignResponseSchema,
    BillingGroupProjectListResponse: BillingGroupProjectListResponseSchema,
    BillingGroupProjectsAssignResponse: BillingGroupProjectsAssignResponseSchema,
    BillingGroupUpdateRequestBody: BillingGroupUpdateRequestBodySchema,
    BillingGroupUpdateResponse: BillingGroupUpdateResponseSchema,
  })
  .get('/billing-group', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BillingGroupListResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'List billing groups',
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/billing-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillingGroupCreateRequestBody',
    response: { 200: 'BillingGroupCreateResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Create a billing group',
      description:
        '<p>The API endpoint /v1/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupCreate',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get('/billing-group/:billing_group_id/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupCreditsListParams,
    response: { 200: 'BillingGroupCreditsListResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'List billing group credits',
      operationId: 'BillingGroupCreditsList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/billing-group/:billing_group_id/credits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupCreditsClaimParams,
    body: 'BillingGroupCreditsClaimRequestBody',
    response: { 200: 'BillingGroupCreditsClaimResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Claim a credit code',
      operationId: 'BillingGroupCreditsClaim',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get('/billing-group/:billing_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupGetParams,
    response: { 200: 'BillingGroupGetResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get billing group details',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .put('/billing-group/:billing_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupUpdateParams,
    body: 'BillingGroupUpdateRequestBody',
    response: { 200: 'BillingGroupUpdateResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Update billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupUpdate',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .delete('/billing-group/:billing_group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupDeleteParams,
    response: { 200: 'BillingGroupDeleteResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Delete billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-group/{billing_group_id} instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupDelete',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get('/billing-group/:billing_group_id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupEventListParams,
    response: { 200: 'BillingGroupEventListResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'List billing group events',
      operationId: 'BillingGroupEventList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/billing-group/:billing_group_id/invoice/:invoice_number/csv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupInvoiceCsvGetParams,
    query: BillingGroupModel.BillingGroupInvoiceCsvGetQuery,
    response: { 200: t.Void(), 410: BillingGroupModel.BillingGroupInvoiceCsvGetResponse410 },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get a single invoice as a CSV of invoice lines',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/csv is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/csv instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupInvoiceCsvGet',
    },
  })
  .get(
    '/billing-group/:billing_group_id/invoice/:invoice_number/:download_cookie',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: BillingGroupModel.BillingGroupInvoiceDownloadParams,
      response: { 200: t.Void(), 410: BillingGroupModel.BillingGroupInvoiceDownloadResponse410 },
      detail: {
        tags: ['BillingGroup'],
        summary: 'Download PDF invoice',
        description:
          '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/{download_cookie} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/pdf instead. It will be removed on 2026-07-17.</p>',
        operationId: 'BillingGroupInvoiceDownload',
      },
    },
  )
  .get('/billing-group/:billing_group_id/invoice/:invoice_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupInvoiceGetParams,
    response: {
      200: 'BillingGroupInvoiceGetResponse',
      410: BillingGroupModel.BillingGroupInvoiceGetResponse410,
    },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get a single invoice',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-07-22.</p>',
      operationId: 'BillingGroupInvoiceGet',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/billing-group/:billing_group_id/invoice/:invoice_number/lines', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupInvoiceLinesListParams,
    response: {
      200: 'BillingGroupInvoiceLinesListResponse',
      410: BillingGroupModel.BillingGroupInvoiceLinesListResponse410,
    },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get invoice lines for a single invoice',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice/{invoice_number}/lines is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number}/lines instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupInvoiceLinesList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .get('/billing-group/:billing_group_id/invoice', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupInvoiceListParams,
    response: {
      200: 'BillingGroupInvoiceListResponse',
      410: BillingGroupModel.BillingGroupInvoiceListResponse410,
    },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get invoices generated for billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/invoice is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoices instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupInvoiceList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/billing-group/:billing_group_id/project-assign/:project', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupProjectAssignParams,
    response: { 200: 'BillingGroupProjectAssignResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Assign project to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/project-assign/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      operationId: 'BillingGroupProjectAssign',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
  .get('/billing-group/:billing_group_id/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupProjectListParams,
    response: { 200: 'BillingGroupProjectListResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Get projects assigned to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2026-09-22.</p>',
      operationId: 'BillingGroupProjectList',
      security: [{ tokenAuth: [], oauth2: ['billing:read'] }],
    },
  })
  .post('/billing-group/:billing_group_id/projects-assign', ({ params }) => { throw new Error('Not implemented') }, {
    params: BillingGroupModel.BillingGroupProjectsAssignParams,
    response: { 200: 'BillingGroupProjectsAssignResponse' },
    detail: {
      tags: ['BillingGroup'],
      summary: 'Assign projects to billing group',
      description:
        '<p>The API endpoint /v1/billing-group/{billing_group_id}/projects-assign is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/project/{project_id} instead. It will be removed on 2026-07-17.</p>',
      operationId: 'BillingGroupProjectsAssign',
      security: [{ tokenAuth: [], oauth2: ['billing:write'] }],
    },
  })
