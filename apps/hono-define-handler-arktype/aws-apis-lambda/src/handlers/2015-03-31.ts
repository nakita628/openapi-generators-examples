import { Hono } from 'hono'
import {
  get20150331FunctionsFunctionNamePolicyHandler,
  post20150331FunctionsFunctionNamePolicyHandler,
  get20150331FunctionsFunctionNameAliasesHandler,
  post20150331FunctionsFunctionNameAliasesHandler,
  get20150331EventSourceMappingsIndexHandler,
  post20150331EventSourceMappingsIndexHandler,
  post20150331FunctionsHandler,
  get20150331FunctionsFunctionNameAliasesNameHandler,
  put20150331FunctionsFunctionNameAliasesNameHandler,
  delete20150331FunctionsFunctionNameAliasesNameHandler,
  get20150331EventSourceMappingsUUIDHandler,
  put20150331EventSourceMappingsUUIDHandler,
  delete20150331EventSourceMappingsUUIDHandler,
  get20150331FunctionsFunctionNameHandler,
  delete20150331FunctionsFunctionNameHandler,
  get20150331FunctionsFunctionNameConfigurationHandler,
  put20150331FunctionsFunctionNameConfigurationHandler,
  post20150331FunctionsFunctionNameInvocationsHandler,
  get20150331FunctionsIndexHandler,
  get20150331FunctionsFunctionNameVersionsHandler,
  post20150331FunctionsFunctionNameVersionsHandler,
  delete20150331FunctionsFunctionNamePolicyStatementIdHandler,
  put20150331FunctionsFunctionNameCodeHandler,
} from '../routes'

export const _20150331Handler = new Hono()
  .get(
    '/2015-03-31/functions/:FunctionName/policy',
    get20150331FunctionsFunctionNamePolicyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/functions/:FunctionName/policy',
    post20150331FunctionsFunctionNamePolicyHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases',
    get20150331FunctionsFunctionNameAliasesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/functions/:FunctionName/aliases',
    post20150331FunctionsFunctionNameAliasesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/event-source-mappings/',
    get20150331EventSourceMappingsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/event-source-mappings/',
    post20150331EventSourceMappingsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/functions',
    post20150331FunctionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    get20150331FunctionsFunctionNameAliasesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    put20150331FunctionsFunctionNameAliasesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/aliases/:Name',
    delete20150331FunctionsFunctionNameAliasesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/event-source-mappings/:UUID',
    get20150331EventSourceMappingsUUIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-03-31/event-source-mappings/:UUID',
    put20150331EventSourceMappingsUUIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-03-31/event-source-mappings/:UUID',
    delete20150331EventSourceMappingsUUIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/functions/:FunctionName',
    get20150331FunctionsFunctionNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-03-31/functions/:FunctionName',
    delete20150331FunctionsFunctionNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/functions/:FunctionName/configuration',
    get20150331FunctionsFunctionNameConfigurationHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2015-03-31/functions/:FunctionName/configuration',
    put20150331FunctionsFunctionNameConfigurationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/functions/:FunctionName/invocations',
    post20150331FunctionsFunctionNameInvocationsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2015-03-31/functions/',
    get20150331FunctionsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2015-03-31/functions/:FunctionName/versions',
    get20150331FunctionsFunctionNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2015-03-31/functions/:FunctionName/versions',
    post20150331FunctionsFunctionNameVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2015-03-31/functions/:FunctionName/policy/:StatementId',
    delete20150331FunctionsFunctionNamePolicyStatementIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2015-03-31/functions/:FunctionName/code',
    put20150331FunctionsFunctionNameCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
