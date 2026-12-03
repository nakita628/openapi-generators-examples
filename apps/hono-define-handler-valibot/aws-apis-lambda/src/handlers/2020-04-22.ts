import { Hono } from 'hono'
import {
  get20200422CodeSigningConfigsIndexHandler,
  post20200422CodeSigningConfigsIndexHandler,
  get20200422CodeSigningConfigsCodeSigningConfigArnHandler,
  put20200422CodeSigningConfigsCodeSigningConfigArnHandler,
  delete20200422CodeSigningConfigsCodeSigningConfigArnHandler,
  get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsHandler,
} from '../routes'

export const _20200422Handler = new Hono()
  .get(
    '/2020-04-22/code-signing-configs/',
    get20200422CodeSigningConfigsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-04-22/code-signing-configs/',
    post20200422CodeSigningConfigsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    get20200422CodeSigningConfigsCodeSigningConfigArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    put20200422CodeSigningConfigsCodeSigningConfigArnHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    delete20200422CodeSigningConfigsCodeSigningConfigArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn/functions',
    get20200422CodeSigningConfigsCodeSigningConfigArnFunctionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
