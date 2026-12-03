import { Elysia } from 'elysia'
import {
  CommonNameSchema,
  CoreGetScriptContextContextSchema,
  CoreGetScriptContextContextMethodSchema,
  CoreGetScriptContextContextMethodParamSchema,
} from '../../components/schemas'
import { ScriptContextModel } from './model'

export const scriptContext = new Elysia()
  .model({
    CommonName: CommonNameSchema,
    CoreGetScriptContextContext: CoreGetScriptContextContextSchema,
    CoreGetScriptContextContextMethod: CoreGetScriptContextContextMethodSchema,
    CoreGetScriptContextContextMethodParam: CoreGetScriptContextContextMethodParamSchema,
  })
  .get('/_script_context', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptContextModel.getScriptContext0Query,
    response: { 200: ScriptContextModel.getScriptContext0Response200 },
    detail: {
      tags: [],
      description: 'Returns all script contexts.',
      operationId: 'get_script_context.0',
    },
  })
