import { Elysia } from 'elysia'
import { DateRangeSchema, FileSchema } from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({ DateRange: DateRangeSchema, File: FileSchema })
  .get('/reports/:reportId/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.dfareportingFilesGetParams,
    query: ReportsModel.dfareportingFilesGetQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['files'],
      description:
        'Retrieves a report file by its report ID and file ID. This method supports media download.',
      operationId: 'dfareporting.files.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
    },
  })
