import { Elysia, t } from 'elysia'
import { ActionDeleteanalysisschemeModel } from './model'

export const actionDeleteanalysisscheme = new Elysia()
  .get('/#Action=DeleteAnalysisScheme', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteanalysisschemeModel.GET_DeleteAnalysisSchemeQuery,
    headers: ActionDeleteanalysisschemeModel.GET_DeleteAnalysisSchemeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'GET_DeleteAnalysisScheme',
    },
  })
  .post('/#Action=DeleteAnalysisScheme', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteanalysisschemeModel.POST_DeleteAnalysisSchemeQuery,
    headers: ActionDeleteanalysisschemeModel.POST_DeleteAnalysisSchemeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes an analysis scheme. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'POST_DeleteAnalysisScheme',
    },
  })
