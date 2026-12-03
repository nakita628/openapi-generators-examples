import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const vversionHandler = new Hono()
  .get(
    '/v:version/areas',
    describeRoute({
      deprecated: false,
      operationId: 'Areas_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AreaResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Returns list of areas',
      tags: ['Areas'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/areas/:area_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AreaResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ area_Ids: Type.String(), version: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(DailyQualityResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ siteId: Type.String(), start_date: Type.String(), end_date: Type.String() }),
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
              schema: resolver(toStandardSchemaV1(OverallQualityResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ sites: Type.String(), start_date: Type.String(), end_date: Type.String() }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) } },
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
      toStandardSchemaV1(Type.Object({ report_type: Type.String(), version: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sites: Type.String(),
          start_date: Type.String(),
          end_date: Type.String(),
          page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          page_size: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          reportSubTypeId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          report_type: Type.String(),
          start_date: Type.String(),
          end_date: Type.String(),
          version: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sites: Type.String(),
          page: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          page_size: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          reportSubTypeId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SiteResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a list of sites',
      tags: ['Sites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v:version/sites/:site_Ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SiteResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ site_Ids: Type.String(), version: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SiteTypeResponseSchema)) },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Return list of site types',
      tags: ['SiteTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ version: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SiteTypeLayerSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          siteType_Id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          version: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
