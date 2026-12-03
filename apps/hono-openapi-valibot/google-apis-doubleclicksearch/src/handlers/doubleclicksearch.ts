import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({ agencyId: v.string(), advertiserId: v.string(), engineAccountId: v.string() }),
    ),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        rowCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        startRow: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        adGroupId: v.optional(v.string()),
        adId: v.optional(v.string()),
        campaignId: v.optional(v.string()),
        criterionId: v.optional(v.string()),
        customerId: v.optional(v.string()),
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
    validator('param', v.object({ agencyId: v.string(), advertiserId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ agencyId: v.string(), advertiserId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ customerId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        rowCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        startDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20091101, maximum: 99991231 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20091101),
          v.maxValue(99991231),
        ),
        startRow: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        adGroupId: v.optional(v.string()),
        adId: v.optional(v.string()),
        advertiserId: v.optional(v.string()),
        agencyId: v.optional(v.string()),
        campaignId: v.optional(v.string()),
        criterionId: v.optional(v.string()),
        engineAccountId: v.optional(v.string()),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
    validator('param', v.object({ reportId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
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
      v.object({
        reportId: v.string(),
        reportFragment: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
