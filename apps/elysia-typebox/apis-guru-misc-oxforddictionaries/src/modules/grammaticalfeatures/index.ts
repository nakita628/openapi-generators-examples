import { Elysia, t } from 'elysia'
import { UtilityLabelsSchema } from '../../components/schemas'
import { GrammaticalfeaturesModel } from './model'

export const grammaticalfeatures = new Elysia()
  .model({ UtilityLabels: UtilityLabelsSchema })
  .get('/grammaticalFeatures/:source_language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GrammaticalfeaturesModel.getGrammaticalFeaturesBySource_languageParams,
    headers: GrammaticalfeaturesModel.getGrammaticalFeaturesBySource_languageHeaders,
    response: { 200: 'UtilityLabels', 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available grammatical features in a dataset',
      description:
        'Returns a list of the available [grammatical features](documentation/glossary?term=grammaticalfeatures) for a given language dataset.\n',
      operationId: 'getGrammaticalFeaturesBySource_language',
    },
  })
