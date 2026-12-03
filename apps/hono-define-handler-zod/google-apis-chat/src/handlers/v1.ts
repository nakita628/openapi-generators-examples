import { Hono } from 'hono'
import {
  getV1MediaResourceNameHandler,
  getV1SpacesHandler,
  postV1SpacesHandler,
  getV1SpacesFindDirectMessageHandler,
  postV1SpacesSetupHandler,
  getV1NameHandler,
  putV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameCompleteImportHandler,
  postV1ParentAttachmentsUploadHandler,
  getV1ParentMembersHandler,
  postV1ParentMembersHandler,
  getV1ParentMessagesHandler,
  postV1ParentMessagesHandler,
  getV1ParentReactionsHandler,
  postV1ParentReactionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/media/:resourceName',
    getV1MediaResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/spaces',
    getV1SpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/spaces',
    postV1SpacesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/spaces:findDirectMessage',
    getV1SpacesFindDirectMessageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/spaces:setup',
    postV1SpacesSetupHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:name',
    putV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:completeImport',
    postV1NameCompleteImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/attachments:upload',
    postV1ParentAttachmentsUploadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/members',
    getV1ParentMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/members',
    postV1ParentMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/messages',
    getV1ParentMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/messages',
    postV1ParentMessagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/reactions',
    getV1ParentReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/reactions',
    postV1ParentReactionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
