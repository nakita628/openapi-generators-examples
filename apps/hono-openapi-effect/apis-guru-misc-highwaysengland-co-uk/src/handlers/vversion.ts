import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from '../components'

export const vversionHandler = new Hono()
  .get(
    '/v:version/areas',
    describeRoute({
      deprecated: false,
      operationId: 'Areas_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AreaResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns list of areas',
      tags: ['Areas'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/areas/:area_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AreaResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns details of selected area',
      tags: ['Areas'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ area_Ids: Schema.String, version: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    describeRoute({
      deprecated: false,
      operationId: 'Quality_GetDailyDataQualityForSite',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DailyQualityResponseSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Site DailyQuality',
      tags: ['Quality'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/overall',
    describeRoute({
      deprecated: false,
      operationId: 'Quality_GetOverallDataQualityForSites',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverallQualityResponseSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Site OverallQuality',
      tags: ['Quality'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sites: Schema.String, start_date: Schema.String, end_date: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:report_type',
    describeRoute({
      deprecated: false,
      description: "Get's the report.",
      operationId: 'Reports_Index',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Gets the daily report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ report_type: Schema.String, version: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sites: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          reportSubTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/reports/:start_date/to/:end_date/:report_type',
    describeRoute({
      deprecated: false,
      description: "Get's the report.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Gets the daily report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_type: Schema.String,
          start_date: Schema.String,
          end_date: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sites: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          reportSubTypeId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sites',
    describeRoute({
      deprecated: false,
      operationId: 'Sites_Index',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a list of sites',
      tags: ['Sites'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sites/:site_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SiteResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get selected sites',
      tags: ['Sites'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ site_Ids: Schema.String, version: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes',
    describeRoute({
      deprecated: false,
      operationId: 'SiteTypes_Index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SiteTypeResponseSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Return list of site types',
      tags: ['SiteTypes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    describeRoute({
      deprecated: false,
      operationId: 'SiteTypes_GetSitesForPublicFacingAPI',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SiteTypeLayerSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Layer not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns the layer metadata for the LayerId specified.',
      tags: ['SiteTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteType_Id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
