import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      country: Schema.optionalKey(Schema.String),
                      date: Schema.optionalKey(Schema.String),
                      latitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      longitude: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isBetween({
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                        ),
                      ),
                      province: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          date: Schema.String,
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      critical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      date: Schema.optionalKey(Schema.String),
                      deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      confirmed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      critical: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      date: Schema.optionalKey(Schema.String),
                      deaths: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      recovered: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          'date-format': Schema.Literals([
            'YYYY-MM-DD',
            'YYYY-DD-MM',
            'DD-MM-YYYY',
            'MM-DD-YYYY',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('YYYY-MM-DD'))),
          format: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
