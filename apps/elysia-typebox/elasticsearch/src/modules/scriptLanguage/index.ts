import { Elysia } from 'elysia'
import {
  GlobalGetScriptLanguagesLanguageContextSchema,
  TypesScriptLanguageSchema,
} from '../../components/schemas'
import { ScriptLanguageModel } from './model'

export const scriptLanguage = new Elysia()
  .model({
    GlobalGetScriptLanguagesLanguageContext: GlobalGetScriptLanguagesLanguageContextSchema,
    TypesScriptLanguage: TypesScriptLanguageSchema,
  })
  .get('/_script_language', () => { throw new Error('Not implemented') }, {
    response: { 200: ScriptLanguageModel.getScriptLanguagesResponse200 },
    detail: {
      tags: ['script'],
      summary: 'Get script languages',
      description:
        'Get a list of available script types, languages, and contexts.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'get-script-languages',
    },
  })
