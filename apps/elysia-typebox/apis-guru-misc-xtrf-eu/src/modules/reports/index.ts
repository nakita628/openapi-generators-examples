import { Elysia, t } from 'elysia'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .post('/reports/export/xml', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Exports reports definition to XML.',
      description: 'Exports reports definition to XML.',
      operationId: 'exportToXML',
    },
  })
  .post('/reports/import/xml', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Imports reports definition from XML.',
      description:
        'Imports a report definition from an XML using a file token. To obtain the token, you first need to upload a temporary XML file, as specified in the Files section. Note that the name of the imported report must be unique.',
      operationId: 'importFromXML',
    },
  })
  .delete('/reports/:reportId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.delete_11Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Removes a report.',
      description: 'Removes a report.',
      operationId: 'delete_11',
    },
  })
  .post('/reports/:reportId/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.duplicate_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Duplicates a report.',
      description: 'Duplicates a report.',
      operationId: 'duplicate_1',
    },
  })
  .put('/reports/:reportId/preferred', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.setPreferredParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Marks report as preferred or not.',
      description: 'Marks report as preferred or not.',
      operationId: 'setPreferred',
    },
  })
  .get('/reports/:reportId/result/csv', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.generateCSVParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Generates CSV content for a report.',
      description: 'Generates CSV content for a report.',
      operationId: 'generateCSV',
    },
  })
  .get('/reports/:reportId/result/printerFriendly', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.generatePrinterFriendlyParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Generates printer friendly content for a report.',
      description: 'Generates printer friendly content for a report.',
      operationId: 'generatePrinterFriendly',
    },
  })
