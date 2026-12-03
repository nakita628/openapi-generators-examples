import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  GenericErrorSchema,
  InstallIDSchema,
  LicenseSchema,
  LicenseFlagsEnumSchema,
  LicenseRequestSchema,
  LicenseSummarySchema,
  LicenseSummaryStatusEnumSchema,
  LicenseUserCountRangeSchema,
  LicenseUserCountsSchema,
  PaginatedLicenseListSchema,
  PaginationSchema,
  PatchedLicenseRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EnterpriseModel } from './model'

export const enterprise = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    GenericError: GenericErrorSchema,
    InstallID: InstallIDSchema,
    License: LicenseSchema,
    LicenseFlagsEnum: LicenseFlagsEnumSchema,
    LicenseRequest: LicenseRequestSchema,
    LicenseSummary: LicenseSummarySchema,
    LicenseSummaryStatusEnum: LicenseSummaryStatusEnumSchema,
    LicenseUserCountRange: LicenseUserCountRangeSchema,
    LicenseUserCounts: LicenseUserCountsSchema,
    PaginatedLicenseList: PaginatedLicenseListSchema,
    Pagination: PaginationSchema,
    PatchedLicenseRequest: PatchedLicenseRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/enterprise/license', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnterpriseModel.enterprise_license_listQuery,
    response: { 200: 'PaginatedLicenseList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/enterprise/license', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseRequest',
    response: { 201: 'License', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/enterprise/license/:license_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseModel.enterprise_license_retrieveParams,
    response: { 200: 'License', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/enterprise/license/:license_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnterpriseModel.enterprise_license_updateParams,
    body: 'LicenseRequest',
    response: { 200: 'License', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/enterprise/license/:license_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseModel.enterprise_license_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/enterprise/license/:license_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnterpriseModel.enterprise_license_partial_updateParams,
    body: 'PatchedLicenseRequest',
    response: { 200: 'License', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'License Viewset',
      operationId: 'enterprise_license_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/enterprise/license/:license_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseModel.enterprise_license_used_by_listParams,
    response: {
      200: EnterpriseModel.enterprise_license_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['enterprise'],
      description: 'Get a list of all objects that use this object',
      operationId: 'enterprise_license_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/enterprise/license/install_id', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstallID', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'Get install_id',
      operationId: 'enterprise_license_install_id_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/enterprise/license/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnterpriseModel.enterprise_license_summary_retrieveQuery,
    response: { 200: 'LicenseSummary', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description: 'Get the total license status',
      operationId: 'enterprise_license_summary_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/enterprise/license/user_counts', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnterpriseModel.enterprise_license_user_counts_retrieveQuery,
    response: { 200: 'LicenseUserCounts', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['enterprise'],
      description:
        'Get active user totals and counts for relative or absolute date ranges.\n\nAt least one positive relative count step or a complete absolute range is required.\nRelative and absolute ranges may be combined. Range starts are inclusive and ends are\nexclusive. Counts include currently active, non-anonymous accounts.',
      operationId: 'enterprise_license_user_counts_retrieve',
      security: [{ authentik: [] }],
    },
  })
