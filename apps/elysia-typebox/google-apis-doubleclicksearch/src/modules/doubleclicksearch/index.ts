import { Elysia, t } from 'elysia'
import {
  AvailabilitySchema,
  ConversionSchema,
  ConversionListSchema,
  CustomDimensionSchema,
  CustomMetricSchema,
  IdMappingFileSchema,
  ReportSchema,
  ReportApiColumnSpecSchema,
  ReportRequestSchema,
  ReportRowSchema,
  SavedColumnSchema,
  SavedColumnListSchema,
  UpdateAvailabilityRequestSchema,
  UpdateAvailabilityResponseSchema,
} from '../../components/schemas'
import { DoubleclicksearchModel } from './model'

export const doubleclicksearch = new Elysia()
  .model({
    Availability: AvailabilitySchema,
    Conversion: ConversionSchema,
    ConversionList: ConversionListSchema,
    CustomDimension: CustomDimensionSchema,
    CustomMetric: CustomMetricSchema,
    IdMappingFile: IdMappingFileSchema,
    Report: ReportSchema,
    ReportApiColumnSpec: ReportApiColumnSpecSchema,
    ReportRequest: ReportRequestSchema,
    ReportRow: ReportRowSchema,
    SavedColumn: SavedColumnSchema,
    SavedColumnList: SavedColumnListSchema,
    UpdateAvailabilityRequest: UpdateAvailabilityRequestSchema,
    UpdateAvailabilityResponse: UpdateAvailabilityResponseSchema,
  })
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/engine/:engineAccountId/conversion',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DoubleclicksearchModel.doubleclicksearchConversionGetParams,
      query: DoubleclicksearchModel.doubleclicksearchConversionGetQuery,
      response: { 200: 'ConversionList' },
      detail: {
        tags: ['conversion'],
        description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
        operationId: 'doubleclicksearch.conversion.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
            Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
          },
        ],
      },
    },
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/idmapping',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DoubleclicksearchModel.doubleclicksearchReportsGetIdMappingFileParams,
      query: DoubleclicksearchModel.doubleclicksearchReportsGetIdMappingFileQuery,
      response: { 200: 'IdMappingFile' },
      detail: {
        tags: ['reports'],
        description:
          'Downloads a csv file(encoded in UTF-8) that contains ID mappings between legacy SA360 and new SA360. The file includes all children entities of the given advertiser(e.g. engine accounts, campaigns, ad groups, etc.) that exist in both legacy SA360 and new SA360.',
        operationId: 'doubleclicksearch.reports.getIdMappingFile',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
            Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
          },
        ],
      },
    },
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/savedcolumns',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DoubleclicksearchModel.doubleclicksearchSavedColumnsListParams,
      query: DoubleclicksearchModel.doubleclicksearchSavedColumnsListQuery,
      response: { 200: 'SavedColumnList' },
      detail: {
        tags: ['savedColumns'],
        description: 'Retrieve the list of saved columns for a specified advertiser.',
        operationId: 'doubleclicksearch.savedColumns.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
            Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
          },
        ],
      },
    },
  )
  .put('/doubleclicksearch/v2/conversion', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DoubleclicksearchModel.doubleclicksearchConversionUpdateQuery,
    body: 'ConversionList',
    response: { 200: 'ConversionList' },
    detail: {
      tags: ['conversion'],
      description: 'Updates a batch of conversions in DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/doubleclicksearch/v2/conversion', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DoubleclicksearchModel.doubleclicksearchConversionInsertQuery,
    body: 'ConversionList',
    response: { 200: 'ConversionList' },
    detail: {
      tags: ['conversion'],
      description: 'Inserts a batch of new conversions into DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/doubleclicksearch/v2/conversion/updateAvailability', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DoubleclicksearchModel.doubleclicksearchConversionUpdateAvailabilityQuery,
    body: 'UpdateAvailabilityRequest',
    response: { 200: 'UpdateAvailabilityResponse' },
    detail: {
      tags: ['conversion'],
      description:
        'Updates the availabilities of a batch of floodlight activities in DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.updateAvailability',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .get('/doubleclicksearch/v2/customer/:customerId/conversion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DoubleclicksearchModel.doubleclicksearchConversionGetByCustomerIdParams,
    query: DoubleclicksearchModel.doubleclicksearchConversionGetByCustomerIdQuery,
    response: { 200: 'ConversionList' },
    detail: {
      tags: ['conversion'],
      description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
      operationId: 'doubleclicksearch.conversion.getByCustomerId',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/doubleclicksearch/v2/reports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DoubleclicksearchModel.doubleclicksearchReportsRequestQuery,
    body: 'ReportRequest',
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Inserts a report request into the reporting system.',
      operationId: 'doubleclicksearch.reports.request',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .post('/doubleclicksearch/v2/reports/generate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DoubleclicksearchModel.doubleclicksearchReportsGenerateQuery,
    body: 'ReportRequest',
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Generates and returns a report immediately.',
      operationId: 'doubleclicksearch.reports.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .get('/doubleclicksearch/v2/reports/:reportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DoubleclicksearchModel.doubleclicksearchReportsGetParams,
    query: DoubleclicksearchModel.doubleclicksearchReportsGetQuery,
    response: { 200: 'Report' },
    detail: {
      tags: ['reports'],
      description: 'Polls for the status of a report request.',
      operationId: 'doubleclicksearch.reports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
  .get('/doubleclicksearch/v2/reports/:reportId/files/:reportFragment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DoubleclicksearchModel.doubleclicksearchReportsGetFileParams,
    query: DoubleclicksearchModel.doubleclicksearchReportsGetFileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['reports'],
      description: 'Downloads a report file encoded in UTF-8.',
      operationId: 'doubleclicksearch.reports.getFile',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
    },
  })
