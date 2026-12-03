import { Hono } from 'hono'
import {
  getTasksHandler,
  postTasksHandler,
  getTasksTaskGidHandler,
  putTasksTaskGidHandler,
  deleteTasksTaskGidHandler,
  postTasksTaskGidAddDependenciesHandler,
  postTasksTaskGidAddDependentsHandler,
  postTasksTaskGidAddFollowersHandler,
  postTasksTaskGidAddProjectHandler,
  postTasksTaskGidAddTagHandler,
  getTasksTaskGidDependenciesHandler,
  getTasksTaskGidDependentsHandler,
  postTasksTaskGidDuplicateHandler,
  getTasksTaskGidProjectsHandler,
  postTasksTaskGidRemoveDependenciesHandler,
  postTasksTaskGidRemoveDependentsHandler,
  postTasksTaskGidRemoveFollowersHandler,
  postTasksTaskGidRemoveProjectHandler,
  postTasksTaskGidRemoveTagHandler,
  postTasksTaskGidSetParentHandler,
  getTasksTaskGidStoriesHandler,
  postTasksTaskGidStoriesHandler,
  getTasksTaskGidSubtasksHandler,
  postTasksTaskGidSubtasksHandler,
  getTasksTaskGidTagsHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks',
    postTasksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid',
    getTasksTaskGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:task_gid',
    putTasksTaskGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:task_gid',
    deleteTasksTaskGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/addDependencies',
    postTasksTaskGidAddDependenciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/addDependents',
    postTasksTaskGidAddDependentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/addFollowers',
    postTasksTaskGidAddFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/addProject',
    postTasksTaskGidAddProjectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/addTag',
    postTasksTaskGidAddTagHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/dependencies',
    getTasksTaskGidDependenciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/dependents',
    getTasksTaskGidDependentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/duplicate',
    postTasksTaskGidDuplicateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/projects',
    getTasksTaskGidProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/removeDependencies',
    postTasksTaskGidRemoveDependenciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/removeDependents',
    postTasksTaskGidRemoveDependentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/removeFollowers',
    postTasksTaskGidRemoveFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/removeProject',
    postTasksTaskGidRemoveProjectHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/removeTag',
    postTasksTaskGidRemoveTagHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/setParent',
    postTasksTaskGidSetParentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/stories',
    getTasksTaskGidStoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/stories',
    postTasksTaskGidStoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/subtasks',
    getTasksTaskGidSubtasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:task_gid/subtasks',
    postTasksTaskGidSubtasksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_gid/tags',
    getTasksTaskGidTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
