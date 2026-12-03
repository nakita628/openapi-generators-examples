import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ agencyId: 'string', advertiserId: 'string', engineAccountId: 'string' }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        rowCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        startRow: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adGroupId?': 'string',
        'adId?': 'string',
        'campaignId?': 'string',
        'criterionId?': 'string',
        'customerId?': 'string',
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
    validator('param', type({ agencyId: 'string', advertiserId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ agencyId: 'string', advertiserId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ customerId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        endDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        rowCount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        startDate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 20091101 & number.integer <= 99991231'),
        startRow: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adGroupId?': 'string',
        'adId?': 'string',
        'advertiserId?': 'string',
        'agencyId?': 'string',
        'campaignId?': 'string',
        'criterionId?': 'string',
        'engineAccountId?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ reportId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      type({
        reportId: 'string',
        reportFragment: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
