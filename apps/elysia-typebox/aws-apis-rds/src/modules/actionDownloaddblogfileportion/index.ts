import { Elysia, t } from 'elysia'
import { ActionDownloaddblogfileportionModel } from './model'

export const actionDownloaddblogfileportion = new Elysia()
  .get('/#Action=DownloadDBLogFilePortion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDownloaddblogfileportionModel.GET_DownloadDBLogFilePortionQuery,
    headers: ActionDownloaddblogfileportionModel.GET_DownloadDBLogFilePortionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_DownloadDBLogFilePortion',
    },
  })
  .post('/#Action=DownloadDBLogFilePortion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDownloaddblogfileportionModel.POST_DownloadDBLogFilePortionQuery,
    headers: ActionDownloaddblogfileportionModel.POST_DownloadDBLogFilePortionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_DownloadDBLogFilePortion',
    },
  })
