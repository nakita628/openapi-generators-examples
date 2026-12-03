import { Elysia, t } from 'elysia'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .get('/exports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportsModel.getExportsQuery,
    response: { 200: ExportsModel.getExportsResponse200 },
    detail: {
      tags: ['Tracking changes'],
      summary: 'List exports',
      description:
        'For medical traceability, Orthanc can be configured to store a log of all the resources that have been exported to remote modalities. In auto-routing scenarios, it is important to prevent this log to grow indefinitely as incoming instances are routed. You can either disable this logging by setting the option `LogExportedResources` to `false` in the configuration file, or periodically clear this log by `DELETE`-ing this URI. This route might be removed in future versions of Orthanc.',
      operationId: 'getExports',
    },
  })
  .delete('/exports', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tracking changes'],
      summary: 'Clear exports',
      description: 'Clear the full history stored in the exports log',
      operationId: 'deleteExports',
    },
  })
