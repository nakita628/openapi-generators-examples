import { Elysia } from 'elysia'
import { PaginationSchema, ReferenceSchema, UserReferenceSchema } from '../../components/schemas'
import { LicenseAllocationsModel } from './model'

export const licenseAllocations = new Elysia()
  .model({
    Pagination: PaginationSchema,
    Reference: ReferenceSchema,
    UserReference: UserReferenceSchema,
  })
  .get('/license_allocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LicenseAllocationsModel.listLicenseAllocationsQuery,
    headers: LicenseAllocationsModel.listLicenseAllocationsHeaders,
    response: {
      200: LicenseAllocationsModel.listLicenseAllocationsResponse200,
      401: LicenseAllocationsModel.listLicenseAllocationsResponse401,
      403: LicenseAllocationsModel.listLicenseAllocationsResponse403,
      404: LicenseAllocationsModel.listLicenseAllocationsResponse404,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'List License Allocations',
      description:
        'List the Licenses allocated to Users within your Account\n\nScoped OAuth requires: `licenses.read`\n',
      operationId: 'listLicenseAllocations',
    },
  })
