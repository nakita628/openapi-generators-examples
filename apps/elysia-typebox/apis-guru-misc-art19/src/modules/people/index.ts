import { Elysia, t } from 'elysia'
import { PeopleModel } from './model'

export const people = new Elysia()
  .get('/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.getPeopleQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Person'],
      summary: 'Get a list of people',
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      operationId: 'getPeople',
      security: [{ api_key: [] }],
    },
  })
  .get('/people/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPeopleByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Person'],
      summary: 'Get a specific person',
      description:
        'Each series, season, and episode has a Credits section where you may add people and roles.\nThis is an internal tool to recognize contributors. It is not related to ART19 users or account permissions.\nEach Person added will have no additional access or permissions granted as a result of being included in the Credits section.\n',
      operationId: 'getPeopleById',
      security: [{ api_key: [] }],
    },
  })
