import { Elysia, t } from 'elysia'
import {
  AlgorithmicStemmingSchema,
  AnalysisOptionsSchema,
  AnalysisSchemeLanguageSchema,
  StandardNameSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionDefineanalysisschemeModel } from './model'

export const actionDefineanalysisscheme = new Elysia()
  .model({
    AlgorithmicStemming: AlgorithmicStemmingSchema,
    AnalysisOptions: AnalysisOptionsSchema,
    AnalysisSchemeLanguage: AnalysisSchemeLanguageSchema,
    StandardName: StandardNameSchema,
    String: StringSchema,
  })
  .get('/#Action=DefineAnalysisScheme', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineanalysisschemeModel.GET_DefineAnalysisSchemeQuery,
    headers: ActionDefineanalysisschemeModel.GET_DefineAnalysisSchemeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'GET_DefineAnalysisScheme',
    },
  })
  .post('/#Action=DefineAnalysisScheme', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDefineanalysisschemeModel.POST_DefineAnalysisSchemeQuery,
    headers: ActionDefineanalysisschemeModel.POST_DefineAnalysisSchemeHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures an analysis scheme that can be applied to a <code>text</code> or <code>text-array</code> field to define language-specific text processing options. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-analysis-schemes.html" target="_blank">Configuring Analysis Schemes</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
      operationId: 'POST_DefineAnalysisScheme',
    },
  })
