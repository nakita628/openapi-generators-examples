import { Elysia, t } from 'elysia'
import { ActionDescribeanalysisschemesModel } from './model'

export const actionDescribeanalysisschemes = new Elysia()
  .get('/#Action=DescribeAnalysisSchemes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeanalysisschemesModel.GET_DescribeAnalysisSchemesQuery,
    headers: ActionDescribeanalysisschemesModel.GET_DescribeAnalysisSchemesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a <code>text</code> field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DescribeAnalysisSchemes',
    },
  })
  .post('/#Action=DescribeAnalysisSchemes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeanalysisschemesModel.POST_DescribeAnalysisSchemesQuery,
    headers: ActionDescribeanalysisschemesModel.POST_DescribeAnalysisSchemesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets the analysis schemes configured for a domain. An analysis scheme defines language-specific text processing options for a <code>text</code> field. Can be limited to specific analysis schemes by name. By default, shows all analysis schemes and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DescribeAnalysisSchemes',
    },
  })
