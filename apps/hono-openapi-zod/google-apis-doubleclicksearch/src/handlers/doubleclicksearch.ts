import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConversionListSchema,
  IdMappingFileSchema,
  ReportSchema,
  ReportRequestSchema,
  SavedColumnListSchema,
  UpdateAvailabilityRequestSchema,
  UpdateAvailabilityResponseSchema,
} from '../components'

export const doubleclicksearchHandler = new Hono()
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/engine/:engineAccountId/conversion',
    describeRoute({
      description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
      operationId: 'doubleclicksearch.conversion.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversionListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['conversion'],
    }),
    validator(
      'param',
      z.object({ agencyId: z.string(), advertiserId: z.string(), engineAccountId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        rowCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        ),
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        startRow: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        adGroupId: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        criterionId: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/idmapping',
    describeRoute({
      description:
        'Downloads a csv file(encoded in UTF-8) that contains ID mappings between legacy SA360 and new SA360. The file includes all children entities of the given advertiser(e.g. engine accounts, campaigns, ad groups, etc.) that exist in both legacy SA360 and new SA360.',
      operationId: 'doubleclicksearch.reports.getIdMappingFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdMappingFileSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', z.object({ agencyId: z.string(), advertiserId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/savedcolumns',
    describeRoute({
      description: 'Retrieve the list of saved columns for a specified advertiser.',
      operationId: 'doubleclicksearch.savedColumns.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedColumnListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['savedColumns'],
    }),
    validator('param', z.object({ agencyId: z.string(), advertiserId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/doubleclicksearch/v2/conversion',
    describeRoute({
      description: 'Updates a batch of conversions in DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversionListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['conversion'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ConversionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/doubleclicksearch/v2/conversion',
    describeRoute({
      description: 'Inserts a batch of new conversions into DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversionListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['conversion'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ConversionListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/doubleclicksearch/v2/conversion/updateAvailability',
    describeRoute({
      description:
        'Updates the availabilities of a batch of floodlight activities in DoubleClick Search.',
      operationId: 'doubleclicksearch.conversion.updateAvailability',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UpdateAvailabilityResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['conversion'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UpdateAvailabilityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/doubleclicksearch/v2/customer/:customerId/conversion',
    describeRoute({
      description: 'Retrieves a list of conversions from a DoubleClick Search engine account.',
      operationId: 'doubleclicksearch.conversion.getByCustomerId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversionListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['conversion'],
    }),
    validator('param', z.object({ customerId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        rowCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        ),
        startDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20091101).max(99991231),
        ),
        startRow: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        adGroupId: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        agencyId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        criterionId: z.string().exactOptional(),
        engineAccountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/doubleclicksearch/v2/reports',
    describeRoute({
      description: 'Inserts a report request into the reporting system.',
      operationId: 'doubleclicksearch.reports.request',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/doubleclicksearch/v2/reports/generate',
    describeRoute({
      description: 'Generates and returns a report immediately.',
      operationId: 'doubleclicksearch.reports.generate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/doubleclicksearch/v2/reports/:reportId',
    describeRoute({
      description: 'Polls for the status of a report request.',
      operationId: 'doubleclicksearch.reports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', z.object({ reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/doubleclicksearch/v2/reports/:reportId/files/:reportFragment',
    describeRoute({
      description: 'Downloads a report file encoded in UTF-8.',
      operationId: 'doubleclicksearch.reports.getFile',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      z.object({
        reportId: z.string(),
        reportFragment: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
