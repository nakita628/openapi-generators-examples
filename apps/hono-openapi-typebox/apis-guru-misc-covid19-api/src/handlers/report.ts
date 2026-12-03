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

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    describeRoute({
      description:
        'Get daily report for all countries. Date is mandatory parametar. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter.',
      operationId: 'getDailyReportAllCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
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
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportAllCountries',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.String(),
          'date-format': Type.Optional(
            Type.Union(
              [
                Type.Literal('YYYY-MM-DD'),
                Type.Literal('YYYY-DD-MM'),
                Type.Literal('DD-MM-YYYY'),
                Type.Literal('MM-DD-YYYY'),
              ],
              { default: 'YYYY-MM-DD' },
            ),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    describeRoute({
      description:
        'Get daily report for specific country. Country code and date are mandatory in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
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
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportByCountryCode',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String(),
          date: Type.String(),
          'date-format': Type.Optional(
            Type.Union(
              [
                Type.Literal('YYYY-MM-DD'),
                Type.Literal('YYYY-DD-MM'),
                Type.Literal('DD-MM-YYYY'),
                Type.Literal('MM-DD-YYYY'),
              ],
              { default: 'YYYY-MM-DD' },
            ),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    describeRoute({
      description:
        'Get daily report for specific country. Country name and date are mandatory in parametars. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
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
                      country: Type.Optional(Type.String()),
                      date: Type.Optional(Type.String()),
                      latitude: Type.Optional(Type.Number()),
                      longitude: Type.Optional(Type.Number()),
                      province: Type.Optional(
                        Type.Array(
                          Type.Object({
                            active: Type.Optional(Type.Integer()),
                            confirmed: Type.Optional(Type.Integer()),
                            deaths: Type.Optional(Type.Integer()),
                            recovered: Type.Optional(Type.Integer()),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportByCountryName',
      tags: ['Country'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          date: Type.String(),
          'date-format': Type.Optional(
            Type.Union(
              [
                Type.Literal('YYYY-MM-DD'),
                Type.Literal('YYYY-DD-MM'),
                Type.Literal('DD-MM-YYYY'),
                Type.Literal('MM-DD-YYYY'),
              ],
              { default: 'YYYY-MM-DD' },
            ),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    describeRoute({
      description: 'Get daily report data for whole world.',
      operationId: 'getDailyReportTotals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      active: Type.Optional(Type.Integer()),
                      confirmed: Type.Optional(Type.Integer()),
                      critical: Type.Optional(Type.Integer()),
                      date: Type.Optional(Type.String()),
                      deaths: Type.Optional(Type.Integer()),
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
                      active: Type.Optional(Type.Integer()),
                      confirmed: Type.Optional(Type.Integer()),
                      critical: Type.Optional(Type.Integer()),
                      date: Type.Optional(Type.String()),
                      deaths: Type.Optional(Type.Integer()),
                      recovered: Type.Optional(Type.Integer()),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Data about COVID-19 for whole world',
        },
      },
      summary: 'getDailyReportTotals',
      tags: ['Totals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String()),
          'date-format': Type.Optional(
            Type.Union(
              [
                Type.Literal('YYYY-MM-DD'),
                Type.Literal('YYYY-DD-MM'),
                Type.Literal('DD-MM-YYYY'),
                Type.Literal('MM-DD-YYYY'),
              ],
              { default: 'YYYY-MM-DD' },
            ),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
