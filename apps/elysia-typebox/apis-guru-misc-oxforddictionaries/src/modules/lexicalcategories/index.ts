import { Elysia, t } from 'elysia'
import { UtilityLabelsSchema } from '../../components/schemas'
import { LexicalcategoriesModel } from './model'

export const lexicalcategories = new Elysia()
  .model({ UtilityLabels: UtilityLabelsSchema })
  .get('/lexicalcategories/:language', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LexicalcategoriesModel.getLexicalcategoriesByLanguageParams,
    headers: LexicalcategoriesModel.getLexicalcategoriesByLanguageHeaders,
    response: { 200: 'UtilityLabels', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available lexical categories in a dataset',
      description:
        'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
      operationId: 'getLexicalcategoriesByLanguage',
    },
  })
