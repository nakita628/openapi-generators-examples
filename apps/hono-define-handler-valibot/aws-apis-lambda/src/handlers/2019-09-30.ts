import { Hono } from 'hono'
import {
  get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler,
  put20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler,
  delete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler,
  get20190930FunctionsFunctionNameConcurrencyHandler,
  get20190930FunctionsFunctionNameProvisionedConcurrencyListALLHandler,
} from '../routes'

export const _20190930Handler = new Hono()
  .get(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    get20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    put20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    delete20190930FunctionsFunctionNameProvisionedConcurrencyQualifierHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2019-09-30/functions/:FunctionName/concurrency',
    get20190930FunctionsFunctionNameConcurrencyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#List=ALL',
    get20190930FunctionsFunctionNameProvisionedConcurrencyListALLHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
