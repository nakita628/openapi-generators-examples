import { Elysia } from 'elysia'
import {
  AwsSchema,
  ProjectSchema,
  ProjectsSchema,
  ScopeSchema,
  StringOrNullSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Aws: AwsSchema,
    Project: ProjectSchema,
    Projects: ProjectsSchema,
    Scope: ScopeSchema,
    StringOrNull: StringOrNullSchema,
  })
  .get('/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Projects' },
    detail: {
      tags: [],
      description:
        "List of all the projects you're following on CircleCI, with build information organized by branch.\n",
      operationId: 'getProjects',
    },
  })
