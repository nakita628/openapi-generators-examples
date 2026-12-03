import { Elysia } from 'elysia'
import { ReportModel } from './model'

export const report = new Elysia()
  .get('/report/country/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getDailyReportAllCountriesQuery,
    response: { 200: ReportModel.getDailyReportAllCountriesResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getDailyReportAllCountries',
      description:
        'Get daily report for all countries. Date is mandatory parametar. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter.',
      operationId: 'getDailyReportAllCountries',
    },
  })
  .get('/report/country/code', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getDailyReportByCountryCodeQuery,
    response: { 200: ReportModel.getDailyReportByCountryCodeResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getDailyReportByCountryCode',
      description:
        'Get daily report for specific country. Country code and date are mandatory in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryCode',
    },
  })
  .get('/report/country/name', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getDailyReportByCountryNameQuery,
    response: { 200: ReportModel.getDailyReportByCountryNameResponse200 },
    detail: {
      tags: ['Country'],
      summary: 'getDailyReportByCountryName',
      description:
        'Get daily report for specific country. Country name and date are mandatory in parametars. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryName',
    },
  })
  .get('/report/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.getDailyReportTotalsQuery,
    response: { 200: ReportModel.getDailyReportTotalsResponse200 },
    detail: {
      tags: ['Totals'],
      summary: 'getDailyReportTotals',
      description: 'Get daily report data for whole world.',
      operationId: 'getDailyReportTotals',
    },
  })
