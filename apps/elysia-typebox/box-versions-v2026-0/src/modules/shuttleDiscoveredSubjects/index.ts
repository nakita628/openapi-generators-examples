import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleDiscoveredSubjectSchema,
  ShuttleDiscoveredSubjectsSchema,
  ShuttleSubjectSchema,
  ShuttleSubjectRoleSchema,
  ShuttleTargetSubjectSchema,
} from '../../components/schemas'
import { ShuttleDiscoveredSubjectsModel } from './model'

export const shuttleDiscoveredSubjects = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleDiscoveredSubject: ShuttleDiscoveredSubjectSchema,
    ShuttleDiscoveredSubjects: ShuttleDiscoveredSubjectsSchema,
    ShuttleSubject: ShuttleSubjectSchema,
    ShuttleSubjectRole: ShuttleSubjectRoleSchema,
    ShuttleTargetSubject: ShuttleTargetSubjectSchema,
  })
  .get('/shuttle_discovered_subjects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleDiscoveredSubjectsModel.getShuttleDiscoveredSubjectsV20260Query,
    headers: ShuttleDiscoveredSubjectsModel.getShuttleDiscoveredSubjectsV20260Headers,
    response: {
      200: 'ShuttleDiscoveredSubjects',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle discovered subjects',
      description:
        'Returns a paginated list of subjects discovered on the source system for\nthe shuttle job identified by `job_id`.',
      operationId: 'get_shuttle_discovered_subjects_v2026.0',
    },
  })
