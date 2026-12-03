import { Elysia, t } from 'elysia'
import { ACLActionSchema } from '../../components/schemas'
import { V11Model } from './model'

export const v11 = new Elysia()
  .model({ ACLAction: ACLActionSchema })
  .post('/v11/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V11Model.createProjectQuery,
    body: V11Model.createProjectBody,
    response: {
      200: V11Model.createProjectResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      428: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create a new project',
      description:
        'Allows to create a new project with the provided configuration. It only requires the project `name` but more configuration can be provided to override the defaults.',
      operationId: 'createProject',
      security: [{ bearerToken: [] }],
    },
  })
