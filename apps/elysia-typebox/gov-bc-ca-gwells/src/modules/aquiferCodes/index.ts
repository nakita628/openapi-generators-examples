import { Elysia } from 'elysia'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../../components/schemas'
import { AquiferCodesModel } from './model'

export const aquiferCodes = new Elysia()
  .model({
    AquiferDemand: AquiferDemandSchema,
    AquiferMaterial: AquiferMaterialSchema,
    AquiferProductivity: AquiferProductivitySchema,
    AquiferSubtype: AquiferSubtypeSchema,
    AquiferVulnerability: AquiferVulnerabilitySchema,
    QualityConcern: QualityConcernSchema,
    WaterUse: WaterUseSchema,
  })
  .get('/aquifer-codes/demand', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesDemandListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesDemandListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer demand codes',
      operationId: 'aquifer-codes_demand_list',
    },
  })
  .get('/aquifer-codes/materials', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesMaterialsListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesMaterialsListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer material codes',
      operationId: 'aquifer-codes_materials_list',
    },
  })
  .get('/aquifer-codes/productivity', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesProductivityListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesProductivityListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer productivity codes',
      operationId: 'aquifer-codes_productivity_list',
    },
  })
  .get('/aquifer-codes/quality-concerns', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesQualityConcernsListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesQualityConcernsListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of quality concern codes',
      operationId: 'aquifer-codes_quality-concerns_list',
    },
  })
  .get('/aquifer-codes/subtypes', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesSubtypesListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesSubtypesListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer subtype codes',
      operationId: 'aquifer-codes_subtypes_list',
    },
  })
  .get('/aquifer-codes/vulnerability', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesVulnerabilityListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesVulnerabilityListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of aquifer vulnerability codes',
      operationId: 'aquifer-codes_vulnerability_list',
    },
  })
  .get('/aquifer-codes/water-use', ({ query }) => { throw new Error('Not implemented') }, {
    query: AquiferCodesModel.aquiferCodesWaterUseListQuery,
    response: { 200: AquiferCodesModel.aquiferCodesWaterUseListResponse200 },
    detail: {
      tags: ['aquifer-codes'],
      description: 'return a list of water use codes',
      operationId: 'aquifer-codes_water-use_list',
    },
  })
