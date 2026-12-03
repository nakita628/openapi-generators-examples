import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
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
      z.object({
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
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
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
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
      z.object({
        code: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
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
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    country: z.string().exactOptional(),
                    date: z.string().exactOptional(),
                    latitude: z.float32().exactOptional(),
                    longitude: z.float32().exactOptional(),
                    province: z
                      .array(
                        z.object({
                          active: z.int().exactOptional(),
                          confirmed: z.int().exactOptional(),
                          deaths: z.int().exactOptional(),
                          recovered: z.int().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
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
      z.object({
        name: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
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
                z.array(
                  z.object({
                    active: z.int().exactOptional(),
                    confirmed: z.int().exactOptional(),
                    critical: z.int().exactOptional(),
                    date: z.string().exactOptional(),
                    deaths: z.int().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.array(
                  z.object({
                    active: z.int().exactOptional(),
                    confirmed: z.int().exactOptional(),
                    critical: z.int().exactOptional(),
                    date: z.string().exactOptional(),
                    deaths: z.int().exactOptional(),
                    recovered: z.int().exactOptional(),
                  }),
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
      z.object({
        date: z.string().exactOptional(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
