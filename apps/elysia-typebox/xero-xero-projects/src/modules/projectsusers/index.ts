import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationSchema,
  ProjectUserSchema,
  ProjectUsersSchema,
} from '../../components/schemas'
import { ProjectsusersModel } from './model'

export const projectsusers = new Elysia()
  .model({
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    ProjectUser: ProjectUserSchema,
    ProjectUsers: ProjectUsersSchema,
  })
  .get('/ProjectsUsers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProjectsusersModel.getProjectUsersQuery,
    headers: ProjectsusersModel.getProjectUsersHeaders,
    response: { 200: 'ProjectUsers', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves a list of all project users',
      description: 'Allows you to retrieve the users on a projects.',
      operationId: 'getProjectUsers',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
