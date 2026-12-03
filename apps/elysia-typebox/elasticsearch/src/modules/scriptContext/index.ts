import { Elysia } from 'elysia'
import {
  GlobalGetScriptContextContextSchema,
  GlobalGetScriptContextContextMethodSchema,
  GlobalGetScriptContextContextMethodParamSchema,
  TypesNameSchema,
} from '../../components/schemas'
import { ScriptContextModel } from './model'

export const scriptContext = new Elysia()
  .model({
    GlobalGetScriptContextContext: GlobalGetScriptContextContextSchema,
    GlobalGetScriptContextContextMethod: GlobalGetScriptContextContextMethodSchema,
    GlobalGetScriptContextContextMethodParam: GlobalGetScriptContextContextMethodParamSchema,
    TypesName: TypesNameSchema,
  })
  .get('/_script_context', () => { throw new Error('Not implemented') }, {
    response: { 200: ScriptContextModel.getScriptContextResponse200 },
    detail: {
      tags: ['script'],
      summary: 'Get script contexts',
      description:
        'Get a list of supported script contexts and their methods.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'get-script-context',
    },
  })
