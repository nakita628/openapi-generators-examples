import { Hono } from 'hono'
import {
  getSchemaResponsesIndexHandler,
  postSchemaResponsesIndexHandler,
  getSchemaResponsesSchemaResponseIdHandler,
  deleteSchemaResponsesSchemaResponseIdHandler,
  patchSchemaResponsesSchemaResponseIdHandler,
  getSchemaResponsesSchemaResponseIdActionsIndexHandler,
  postSchemaResponsesSchemaResponseIdActionsIndexHandler,
  getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdHandler,
  getSchemaResponsesSchemaResponseIdSchemaBlocksIndexHandler,
  getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdHandler,
} from '../routes'

export const schemaResponsesHandler = new Hono()
  .get(
    '/schema_responses/',
    getSchemaResponsesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schema_responses/',
    postSchemaResponsesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schema_responses/:schema_response_id',
    getSchemaResponsesSchemaResponseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schema_responses/:schema_response_id',
    deleteSchemaResponsesSchemaResponseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/schema_responses/:schema_response_id',
    patchSchemaResponsesSchemaResponseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schema_responses/:schema_response_id/actions/',
    getSchemaResponsesSchemaResponseIdActionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schema_responses/:schema_response_id/actions/',
    postSchemaResponsesSchemaResponseIdActionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schema_responses/:schema_response_id/actions/:schema_response_action_id',
    getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/',
    getSchemaResponsesSchemaResponseIdSchemaBlocksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schema_responses/:schema_response_id/schema_blocks/:schema_response_block_id',
    getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
