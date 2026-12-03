import { Hono } from 'hono'
import {
  deleteTasksTaskIdHandler,
  putTasksTaskIdClientTaskPONumberHandler,
  getTasksTaskIdContactsHandler,
  putTasksTaskIdContactsHandler,
  getTasksTaskIdCustomFieldsHandler,
  putTasksTaskIdCustomFieldsHandler,
  getTasksTaskIdDatesHandler,
  putTasksTaskIdDatesHandler,
  getTasksTaskIdFilesHandler,
  postTasksTaskIdFilesInputHandler,
  getTasksTaskIdInstructionsHandler,
  putTasksTaskIdInstructionsHandler,
  putTasksTaskIdNameHandler,
  getTasksTaskIdProgressHandler,
  postTasksTaskIdStartHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .delete(
    '/tasks/:taskId',
    deleteTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    putTasksTaskIdClientTaskPONumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/contacts',
    getTasksTaskIdContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/contacts',
    putTasksTaskIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/customFields',
    getTasksTaskIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/customFields',
    putTasksTaskIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/dates',
    getTasksTaskIdDatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/dates',
    putTasksTaskIdDatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/files',
    getTasksTaskIdFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskId/files/input',
    postTasksTaskIdFilesInputHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/instructions',
    getTasksTaskIdInstructionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/instructions',
    putTasksTaskIdInstructionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId/name',
    putTasksTaskIdNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId/progress',
    getTasksTaskIdProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskId/start',
    postTasksTaskIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
