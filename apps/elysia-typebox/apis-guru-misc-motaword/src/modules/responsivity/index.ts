import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  LinksMetaSchema,
  ResponsivitySchema,
  ResponsivityListSchema,
} from '../../components/schemas'
import { ResponsivityModel } from './model'

export const responsivity = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    Responsivity: ResponsivitySchema,
    ResponsivityList: ResponsivityListSchema,
  })
  .get('/responsivity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResponsivityModel.getResponsivityQuery,
    response: { 200: 'ResponsivityList', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'View your vendor responsiveness',
      description:
        'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
      operationId: 'getResponsivity',
    },
  })
  .get('/:userId/responsivity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResponsivityModel.getUserResponsivityParams,
    query: ResponsivityModel.getUserResponsivityQuery,
    response: { 200: 'ResponsivityList', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: "Returns a user's vendor responsivity stats",
      operationId: 'getUserResponsivity',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
