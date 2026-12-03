import { Hono } from 'hono'
import {
  getV2TemplatesNamespaceKindNameParameterSchemaHandler,
  getV2ActionsHandler,
  getV2TasksHandler,
  postV2TasksHandler,
  getV2TasksTaskIdHandler,
  postV2TasksTaskIdCancelHandler,
  postV2TasksTaskIdRetryHandler,
  getV2TasksTaskIdEventsHandler,
  postV2DryRunHandler,
  postV2AutocompleteProviderResourceHandler,
  getV2TemplatingExtensionsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    getV2TemplatesNamespaceKindNameParameterSchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/actions',
    getV2ActionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tasks',
    getV2TasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tasks',
    postV2TasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tasks/:taskId',
    getV2TasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tasks/:taskId/cancel',
    postV2TasksTaskIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/tasks/:taskId/retry',
    postV2TasksTaskIdRetryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/tasks/:taskId/events',
    getV2TasksTaskIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/dry-run',
    postV2DryRunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    postV2AutocompleteProviderResourceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/templating-extensions',
    getV2TemplatingExtensionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
