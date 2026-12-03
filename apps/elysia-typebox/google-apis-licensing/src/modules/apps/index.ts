import { Elysia } from 'elysia'
import {
  EmptySchema,
  LicenseAssignmentSchema,
  LicenseAssignmentInsertSchema,
  LicenseAssignmentListSchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    Empty: EmptySchema,
    LicenseAssignment: LicenseAssignmentSchema,
    LicenseAssignmentInsert: LicenseAssignmentInsertSchema,
    LicenseAssignmentList: LicenseAssignmentListSchema,
  })
  .post('/apps/licensing/v1/product/:productId/sku/:skuId/user', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.licensingLicenseAssignmentsInsertParams,
    query: AppsModel.licensingLicenseAssignmentsInsertQuery,
    body: 'LicenseAssignmentInsert',
    response: { 200: 'LicenseAssignment' },
    detail: {
      tags: ['licenseAssignments'],
      description: 'Assign a license.',
      operationId: 'licensing.licenseAssignments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
    },
  })
  .get('/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.licensingLicenseAssignmentsGetParams,
    query: AppsModel.licensingLicenseAssignmentsGetQuery,
    response: { 200: 'LicenseAssignment' },
    detail: {
      tags: ['licenseAssignments'],
      description: "Get a specific user's license by product SKU.",
      operationId: 'licensing.licenseAssignments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
    },
  })
  .put(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.licensingLicenseAssignmentsUpdateParams,
      query: AppsModel.licensingLicenseAssignmentsUpdateQuery,
      body: 'LicenseAssignment',
      response: { 200: 'LicenseAssignment' },
      detail: {
        tags: ['licenseAssignments'],
        description: "Reassign a user's product SKU with a different SKU in the same product.",
        operationId: 'licensing.licenseAssignments.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
          },
        ],
      },
    },
  )
  .delete(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.licensingLicenseAssignmentsDeleteParams,
      query: AppsModel.licensingLicenseAssignmentsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['licenseAssignments'],
        description: 'Revoke a license.',
        operationId: 'licensing.licenseAssignments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
          },
        ],
      },
    },
  )
  .patch(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.licensingLicenseAssignmentsPatchParams,
      query: AppsModel.licensingLicenseAssignmentsPatchQuery,
      body: 'LicenseAssignment',
      response: { 200: 'LicenseAssignment' },
      detail: {
        tags: ['licenseAssignments'],
        description:
          "Reassign a user's product SKU with a different SKU in the same product. This method supports patch semantics.",
        operationId: 'licensing.licenseAssignments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
          },
        ],
      },
    },
  )
  .get('/apps/licensing/v1/product/:productId/sku/:skuId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.licensingLicenseAssignmentsListForProductAndSkuParams,
    query: AppsModel.licensingLicenseAssignmentsListForProductAndSkuQuery,
    response: { 200: 'LicenseAssignmentList' },
    detail: {
      tags: ['licenseAssignments'],
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProductAndSku',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
    },
  })
  .get('/apps/licensing/v1/product/:productId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.licensingLicenseAssignmentsListForProductParams,
    query: AppsModel.licensingLicenseAssignmentsListForProductQuery,
    response: { 200: 'LicenseAssignmentList' },
    detail: {
      tags: ['licenseAssignments'],
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProduct',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
    },
  })
