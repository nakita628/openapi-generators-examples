import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(AreaResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns list of areas',
      tags: ['Areas'],
    }),
    validator('param', v.object({ version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/areas/:area_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AreaResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns details of selected area',
      tags: ['Areas'],
    }),
    validator('param', v.object({ area_Ids: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/quality/daily',
    describeRoute({
      deprecated: false,
      operationId: 'Quality_GetDailyDataQualityForSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DailyQualityResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Site DailyQuality',
      tags: ['Quality'],
    }),
    validator('param', v.object({ version: v.string() })),
    validator(
      'query',
      v.object({ siteId: v.string(), start_date: v.string(), end_date: v.string() }),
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
          content: { 'application/json': { schema: resolver(OverallQualityResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Site OverallQuality',
      tags: ['Quality'],
    }),
    validator('param', v.object({ version: v.string() })),
    validator(
      'query',
      v.object({ sites: v.string(), start_date: v.string(), end_date: v.string() }),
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
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Gets the daily report.',
      tags: ['Reports'],
    }),
    validator('param', v.object({ report_type: v.string(), version: v.string() })),
    validator(
      'query',
      v.object({
        sites: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ObjectSchema) } },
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
      v.object({
        report_type: v.string(),
        start_date: v.string(),
        end_date: v.string(),
        version: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        sites: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reportSubTypeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a list of sites',
      tags: ['Sites'],
    }),
    validator('param', v.object({ version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sites/:site_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get selected sites',
      tags: ['Sites'],
    }),
    validator('param', v.object({ site_Ids: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes',
    describeRoute({
      deprecated: false,
      operationId: 'SiteTypes_Index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteTypeResponseSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Return list of site types',
      tags: ['SiteTypes'],
    }),
    validator('param', v.object({ version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sitetypes/:siteType_Id/sites',
    describeRoute({
      deprecated: false,
      operationId: 'SiteTypes_GetSitesForPublicFacingAPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteTypeLayerSchema) } },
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
      v.object({
        siteType_Id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        version: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
