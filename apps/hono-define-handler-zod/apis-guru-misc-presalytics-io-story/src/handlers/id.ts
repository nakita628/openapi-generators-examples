import { Hono } from 'hono'
import {
  getIdHandler,
  putIdHandler,
  deleteIdHandler,
  getIdAnalyticsHandler,
  getIdCollaboratorsHandler,
  postIdCollaboratorsHandler,
  getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeHandler,
  postIdCollaboratorsInactiveHandler,
  getIdCollaboratorsStoryCollaboratorUseridHandler,
  putIdCollaboratorsStoryCollaboratorUseridHandler,
  deleteIdCollaboratorsStoryCollaboratorUseridHandler,
  getIdEventsHandler,
  postIdEventsHandler,
  postIdFileHandler,
  getIdFileOoxmlAutomationIdHandler,
  deleteIdFileOoxmlAutomationIdHandler,
  getIdMessagesHandler,
  postIdMessagesHandler,
  getIdOutlineHandler,
  postIdOutlineHandler,
  getIdPublicIndexHandler,
  getIdRevealHandler,
  getIdSessionsHandler,
  postIdSessionsHandler,
  getIdStatusHandler,
} from '../routes'

export const idHandler = new Hono()
  .get(
    '/:id',
    getIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:id',
    putIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:id',
    deleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/analytics',
    getIdAnalyticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/collaborators',
    getIdCollaboratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/collaborators',
    postIdCollaboratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/collaborators/authorize/:story_collaborator_userid/:permissiontype',
    getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:id/collaborators/inactive',
    postIdCollaboratorsInactiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/collaborators/:story_collaborator_userid',
    getIdCollaboratorsStoryCollaboratorUseridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:id/collaborators/:story_collaborator_userid',
    putIdCollaboratorsStoryCollaboratorUseridHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:id/collaborators/:story_collaborator_userid',
    deleteIdCollaboratorsStoryCollaboratorUseridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/events',
    getIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/events',
    postIdEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/file',
    postIdFileHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/file/:ooxml_automation_id',
    getIdFileOoxmlAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:id/file/:ooxml_automation_id',
    deleteIdFileOoxmlAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/messages',
    getIdMessagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/messages',
    postIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/outline',
    getIdOutlineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/outline',
    postIdOutlineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/public/',
    getIdPublicIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/reveal',
    getIdRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/sessions',
    getIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:id/sessions',
    postIdSessionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:id/status',
    getIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
