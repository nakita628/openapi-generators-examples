import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const countryHandler = new Hono()
  .get(
    '/country',
    describeRoute({
      description:
        'Get latest data for specific country. Country name and format are in parametars.',
      operationId: 'getLatestCountryDataByName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByName',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
    describeRoute({
      description: 'Get latest data from all countries.',
      operationId: 'getLatestAllCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Returns all countries with latest data about COVID-19',
        },
      },
      summary: 'getLatestAllCountries',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/code',
    describeRoute({
      description:
        'Get latest data for specific country. Country code and format are in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type.',
      operationId: 'getLatestCountryDataByCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      confirmed: Type.Optional(Type.Integer()),
                      country: Type.Optional(Type.String()),
                      critical: Type.Optional(Type.Integer()),
                      deaths: Type.Optional(Type.Integer()),
                      lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByCode',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String(),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
