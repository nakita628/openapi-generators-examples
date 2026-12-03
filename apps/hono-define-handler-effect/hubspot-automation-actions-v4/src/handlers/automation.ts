import { Hono } from 'hono'
import {
  getAutomationActions202609AppIdHandler,
  postAutomationActions202609AppIdHandler,
  getAutomationActions202609AppIdDefinitionIdHandler,
  deleteAutomationActions202609AppIdDefinitionIdHandler,
  patchAutomationActions202609AppIdDefinitionIdHandler,
  getAutomationActions202609AppIdDefinitionIdFunctionsHandler,
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler,
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler,
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler,
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler,
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler,
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler,
  getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler,
  postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler,
  getAutomationActions202609AppIdDefinitionIdRevisionsHandler,
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler,
  postAutomationActionsCallbacks202609CompleteHandler,
  postAutomationActionsCallbacks202609CallbackIdCompleteHandler,
} from '../routes'

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    getAutomationActions202609AppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/actions/2026-09/:appId',
    postAutomationActions202609AppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    getAutomationActions202609AppIdDefinitionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    deleteAutomationActions202609AppIdDefinitionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    patchAutomationActions202609AppIdDefinitionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    getAutomationActions202609AppIdDefinitionIdFunctionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    getAutomationActions202609AppIdDefinitionIdRequiresObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    postAutomationActions202609AppIdDefinitionIdRequiresObjectHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    getAutomationActions202609AppIdDefinitionIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    postAutomationActionsCallbacks202609CompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    postAutomationActionsCallbacks202609CallbackIdCompleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
