import { Elysia, t } from 'elysia'
import { MacrosModel } from './model'

export const macros = new Elysia().post('/macros/:macroId/run', ({ params }) => { throw new Error('Not implemented') }, {
  params: MacrosModel.runParams,
  response: { default: t.Void() },
  detail: {
    tags: ['Macros'],
    summary: 'Executes a macro.',
    description:
      'Runs a specified macro on a specified list of items ("list" variable in the macro code). The list of items can be empty if the macro doesn\'t use it. Additional custom parameters can be provided to the macro when necessary ("params" variable in the macro code).\n\n <BR>Note: Macros that support parameters can be also run from GUI (Views in Home Portal),so they should also handle the empty parameters map (e.g. by defining default values when parameters are not provided).',
    operationId: 'run',
  },
})
