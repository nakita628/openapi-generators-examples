import { Elysia } from 'elysia'
import {
  CommonBuiltinScriptLanguageSchema,
  CommonScriptLanguageSchema,
  CoreGetScriptLanguagesLanguageContextSchema,
} from '../../components/schemas'
import { ScriptLanguageModel } from './model'

export const scriptLanguage = new Elysia()
  .model({
    CommonBuiltinScriptLanguage: CommonBuiltinScriptLanguageSchema,
    CommonScriptLanguage: CommonScriptLanguageSchema,
    CoreGetScriptLanguagesLanguageContext: CoreGetScriptLanguagesLanguageContextSchema,
  })
  .get('/_script_language', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptLanguageModel.getScriptLanguages0Query,
    response: { 200: ScriptLanguageModel.getScriptLanguages0Response200 },
    detail: {
      tags: [],
      description: 'Returns available script types, languages and contexts.',
      operationId: 'get_script_languages.0',
    },
  })
