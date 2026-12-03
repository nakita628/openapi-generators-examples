import { Elysia } from 'elysia'
import { LanguagePackSchema } from '../../components/schemas'
import { LangModel } from './model'

export const lang = new Elysia()
  .model({ LanguagePack: LanguagePackSchema })
  .get('/lang/:lang', ({ params }) => { throw new Error('Not implemented') }, {
    params: LangModel.getI18nLangParams,
    response: { 200: LangModel.getI18nLangResponse200 },
    detail: {
      tags: ['Miscellaneous'],
      description: 'returns the JSON language pack given the language code',
      operationId: 'getI18nLang',
    },
  })
