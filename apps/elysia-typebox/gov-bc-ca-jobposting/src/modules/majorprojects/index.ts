import { Elysia } from 'elysia'
import { ErrorSchema, MajorProjectSchema } from '../../components/schemas'
import { MajorprojectsModel } from './model'

export const majorprojects = new Elysia()
  .model({ Error: ErrorSchema, MajorProject: MajorProjectSchema })
  .get('/majorProjects', () => { throw new Error('Not implemented') }, {
    response: { 200: MajorprojectsModel.getMajorProjectsResponse200, default: 'Error' },
    detail: {
      tags: ['Job Feed'],
      summary: 'Major Projects',
      description:
        "The Major Projects endpoint returns details of all of the\nmajor projects defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      operationId: 'getMajorProjects',
    },
  })
