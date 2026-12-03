import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
      v.object({
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
      v.object({
        code: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
                v.array(
                  v.partial(
                    v.object({
                      country: v.string(),
                      date: v.string(),
                      latitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      province: v.array(
                        v.partial(
                          v.object({
                            active: v.pipe(v.number(), v.integer()),
                            confirmed: v.pipe(v.number(), v.integer()),
                            deaths: v.pipe(v.number(), v.integer()),
                            recovered: v.pipe(v.number(), v.integer()),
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
      v.object({
        name: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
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
                v.array(
                  v.partial(
                    v.object({
                      active: v.pipe(v.number(), v.integer()),
                      confirmed: v.pipe(v.number(), v.integer()),
                      critical: v.pipe(v.number(), v.integer()),
                      date: v.string(),
                      deaths: v.pipe(v.number(), v.integer()),
                      recovered: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      active: v.pipe(v.number(), v.integer()),
                      confirmed: v.pipe(v.number(), v.integer()),
                      critical: v.pipe(v.number(), v.integer()),
                      date: v.string(),
                      deaths: v.pipe(v.number(), v.integer()),
                      recovered: v.pipe(v.number(), v.integer()),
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
      v.object({
        date: v.optional(v.string()),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
