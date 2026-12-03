import { Elysia, t } from 'elysia'
import {
  ControllersAdvisoriesResponseSchema,
  ControllersAdvisoriesSystemsResponseSchema,
  ControllersAdvisoryDetailAttributesSchema,
  ControllersAdvisoryDetailItemSchema,
  ControllersAdvisoryDetailResponseSchema,
  ControllersAdvisoryInlineItemSchema,
  ControllersAdvisoryItemSchema,
  ControllersAdvisoryItemAttributesSchema,
  ControllersAdvisorySystemsResponseSchema,
  ControllersFilterDataSchema,
  ControllersLinksSchema,
  ControllersListMetaSchema,
  ControllersPackageDetailAttributesSchema,
  ControllersPackageDetailItemSchema,
  ControllersPackageDetailResponseSchema,
  ControllersPackageItemSchema,
  ControllersPackageSystemItemSchema,
  ControllersPackageSystemsResponseSchema,
  ControllersPackageVersionItemSchema,
  ControllersPackageVersionsResponseSchema,
  ControllersPackagesResponseSchema,
  ControllersSystemAdvisoriesDBLookupSchema,
  ControllersSystemAdvisoriesResponseSchema,
  ControllersSystemAdvisoryItemSchema,
  ControllersSystemAdvisoryItemAttributesSchema,
  ControllersSystemDetailResponseSchema,
  ControllersSystemInlineItemSchema,
  ControllersSystemItemSchema,
  ControllersSystemItemAttributesSchema,
  ControllersSystemPackageDataSchema,
  ControllersSystemPackageInlineSchema,
  ControllersSystemPackageResponseSchema,
  ControllersSystemsAdvisoriesRequestSchema,
  ControllersSystemsAdvisoriesResponseSchema,
  ControllersSystemsResponseSchema,
  ModelsPackageUpdateSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ControllersAdvisoriesResponse: ControllersAdvisoriesResponseSchema,
    ControllersAdvisoriesSystemsResponse: ControllersAdvisoriesSystemsResponseSchema,
    ControllersAdvisoryDetailAttributes: ControllersAdvisoryDetailAttributesSchema,
    ControllersAdvisoryDetailItem: ControllersAdvisoryDetailItemSchema,
    ControllersAdvisoryDetailResponse: ControllersAdvisoryDetailResponseSchema,
    ControllersAdvisoryInlineItem: ControllersAdvisoryInlineItemSchema,
    ControllersAdvisoryItem: ControllersAdvisoryItemSchema,
    ControllersAdvisoryItemAttributes: ControllersAdvisoryItemAttributesSchema,
    ControllersAdvisorySystemsResponse: ControllersAdvisorySystemsResponseSchema,
    ControllersFilterData: ControllersFilterDataSchema,
    ControllersLinks: ControllersLinksSchema,
    ControllersListMeta: ControllersListMetaSchema,
    ControllersPackageDetailAttributes: ControllersPackageDetailAttributesSchema,
    ControllersPackageDetailItem: ControllersPackageDetailItemSchema,
    ControllersPackageDetailResponse: ControllersPackageDetailResponseSchema,
    ControllersPackageItem: ControllersPackageItemSchema,
    ControllersPackageSystemItem: ControllersPackageSystemItemSchema,
    ControllersPackageSystemsResponse: ControllersPackageSystemsResponseSchema,
    ControllersPackageVersionItem: ControllersPackageVersionItemSchema,
    ControllersPackageVersionsResponse: ControllersPackageVersionsResponseSchema,
    ControllersPackagesResponse: ControllersPackagesResponseSchema,
    ControllersSystemAdvisoriesDBLookup: ControllersSystemAdvisoriesDBLookupSchema,
    ControllersSystemAdvisoriesResponse: ControllersSystemAdvisoriesResponseSchema,
    ControllersSystemAdvisoryItem: ControllersSystemAdvisoryItemSchema,
    ControllersSystemAdvisoryItemAttributes: ControllersSystemAdvisoryItemAttributesSchema,
    ControllersSystemDetailResponse: ControllersSystemDetailResponseSchema,
    ControllersSystemInlineItem: ControllersSystemInlineItemSchema,
    ControllersSystemItem: ControllersSystemItemSchema,
    ControllersSystemItemAttributes: ControllersSystemItemAttributesSchema,
    ControllersSystemPackageData: ControllersSystemPackageDataSchema,
    ControllersSystemPackageInline: ControllersSystemPackageInlineSchema,
    ControllersSystemPackageResponse: ControllersSystemPackageResponseSchema,
    ControllersSystemsAdvisoriesRequest: ControllersSystemsAdvisoriesRequestSchema,
    ControllersSystemsAdvisoriesResponse: ControllersSystemsAdvisoriesResponseSchema,
    ControllersSystemsResponse: ControllersSystemsResponseSchema,
    ModelsPackageUpdate: ModelsPackageUpdateSchema,
  })
  .get('/api/patch/v1/advisories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listAdvisoriesQuery,
    response: { 200: 'ControllersAdvisoriesResponse' },
    detail: {
      tags: [],
      summary: 'Show me all applicable advisories for all my systems',
      description: 'Show me all applicable advisories for all my systems',
      operationId: 'listAdvisories',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/advisories/:advisory_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.detailAdvisoryParams,
    response: { 200: 'ControllersAdvisoryDetailResponse' },
    detail: {
      tags: [],
      summary: 'Show me details an advisory by given advisory name',
      description: 'Show me details an advisory by given advisory name',
      operationId: 'detailAdvisory',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/advisories/:advisory_id/systems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAdvisorySystemsParams,
    query: ApiModel.listAdvisorySystemsQuery,
    response: { 200: 'ControllersAdvisorySystemsResponse' },
    detail: {
      tags: [],
      summary: 'Show me systems on which the given advisory is applicable',
      description: 'Show me systems on which the given advisory is applicable',
      operationId: 'listAdvisorySystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/advisories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.exportAdvisoriesQuery,
    response: { 200: ApiModel.exportAdvisoriesResponse200 },
    detail: {
      tags: [],
      summary: 'Export applicable advisories for all my systems',
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportAdvisories',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/advisories/:advisory_id/systems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.exportAdvisorySystemsParams,
    query: ApiModel.exportAdvisorySystemsQuery,
    response: { 200: ApiModel.exportAdvisorySystemsResponse200 },
    detail: {
      tags: [],
      summary: 'Export systems for my account',
      description: 'Export systems for my account',
      operationId: 'exportAdvisorySystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.exportPackagesQuery,
    response: { 200: ApiModel.exportPackagesResponse200 },
    detail: {
      tags: [],
      summary: 'Show me all installed packages across my systems',
      description: 'Show me all installed packages across my systems',
      operationId: 'exportPackages',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/packages/:package_name/systems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.exportPackageSystemsParams,
    query: ApiModel.exportPackageSystemsQuery,
    response: { 200: ApiModel.exportPackageSystemsResponse200 },
    detail: {
      tags: [],
      summary: 'Show me all my systems which have a package installed',
      description: 'Show me all my systems which have a package installed',
      operationId: 'exportPackageSystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/systems', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.exportSystemsQuery,
    response: { 200: ApiModel.exportSystemsResponse200 },
    detail: {
      tags: [],
      summary: 'Export systems for my account',
      description: 'Export systems for my account',
      operationId: 'exportSystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/systems/:inventory_id/advisories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.exportSystemAdvisoriesParams,
    query: ApiModel.exportSystemAdvisoriesQuery,
    response: { 200: ApiModel.exportSystemAdvisoriesResponse200 },
    detail: {
      tags: [],
      summary: 'Export applicable advisories for all my systems',
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportSystemAdvisories',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/export/systems/:inventory_id/packages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.exportSystemPackagesParams,
    query: ApiModel.exportSystemPackagesQuery,
    response: { 200: ApiModel.exportSystemPackagesResponse200 },
    detail: {
      tags: [],
      summary: 'Show me details about a system packages by given inventory id',
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'exportSystemPackages',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPackagesQuery,
    response: { 200: 'ControllersPackagesResponse' },
    detail: {
      tags: [],
      summary: 'Show me all installed packages across my systems',
      description: 'Show me all installed packages across my systems',
      operationId: 'listPackages',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/packages/:package_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.LatestPackageParams,
    response: { 200: 'ControllersPackageDetailResponse' },
    detail: {
      tags: [],
      summary: 'Show me metadata of selected package',
      description: 'Show me metadata of selected package',
      operationId: 'LatestPackage',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/packages/:package_name/systems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.packageSystemsParams,
    query: ApiModel.packageSystemsQuery,
    response: { 200: 'ControllersPackageSystemsResponse' },
    detail: {
      tags: [],
      summary: 'Show me all my systems which have a package installed',
      description: 'Show me all my systems which have a package installed',
      operationId: 'packageSystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/packages/:package_name/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.packageVersionsParams,
    query: ApiModel.packageVersionsQuery,
    response: { 200: 'ControllersPackageVersionsResponse' },
    detail: {
      tags: [],
      summary: 'Show me all package versions installed on some system',
      description: 'Show me all package versions installed on some system',
      operationId: 'packageVersions',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/systems', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listSystemsQuery,
    response: { 200: 'ControllersSystemsResponse' },
    detail: {
      tags: [],
      summary: 'Show me all my systems',
      description: 'Show me all my systems',
      operationId: 'listSystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/systems/:inventory_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.detailSystemParams,
    response: { 200: 'ControllersSystemDetailResponse' },
    detail: {
      tags: [],
      summary: 'Show me details about a system by given inventory id',
      description: 'Show me details about a system by given inventory id',
      operationId: 'detailSystem',
      security: [{ RhIdentity: [] }],
    },
  })
  .delete('/api/patch/v1/systems/:inventory_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletesystemParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete system by inventory id',
      description: 'Delete system by inventory id',
      operationId: 'deletesystem',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/systems/:inventory_id/advisories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listSystemAdvisoriesParams,
    query: ApiModel.listSystemAdvisoriesQuery,
    response: { 200: 'ControllersSystemAdvisoriesResponse' },
    detail: {
      tags: [],
      summary: 'Show me advisories for a system by given inventory id',
      description: 'Show me advisories for a system by given inventory id',
      operationId: 'listSystemAdvisories',
      security: [{ RhIdentity: [] }],
    },
  })
  .get('/api/patch/v1/systems/:inventory_id/packages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.systemPackagesParams,
    query: ApiModel.systemPackagesQuery,
    response: { 200: 'ControllersSystemPackageResponse' },
    detail: {
      tags: [],
      summary: 'Show me details about a system packages by given inventory id',
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'systemPackages',
      security: [{ RhIdentity: [] }],
    },
  })
  .post('/api/patch/v1/views/advisories/systems', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ControllersSystemsAdvisoriesRequest',
    response: { 200: 'ControllersAdvisoriesSystemsResponse' },
    detail: {
      tags: [],
      summary: 'View advisory-system pairs for selected systems and advisories',
      description: 'View advisory-system pairs for selected systems and advisories',
      operationId: 'viewAdvisoriesSystems',
      security: [{ RhIdentity: [] }],
    },
  })
  .post('/api/patch/v1/views/systems/advisories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ControllersSystemsAdvisoriesRequest',
    response: { 200: 'ControllersSystemsAdvisoriesResponse' },
    detail: {
      tags: [],
      summary: 'View system-advisory pairs for selected systems and advisories',
      description: 'View system-advisory pairs for selected systems and advisories',
      operationId: 'viewSystemsAdvisories',
      security: [{ RhIdentity: [] }],
    },
  })
