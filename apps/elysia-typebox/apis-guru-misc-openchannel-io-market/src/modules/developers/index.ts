import { Elysia, t } from 'elysia'
import { DevelopersModel } from './model'

export const developers = new Elysia()
  .get('/developers', ({ query }) => { throw new Error('Not implemented') }, {
    query: DevelopersModel.getDevelopersQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['developers : Find and modify developers'],
      summary: 'Returns a paginated list of developers',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      operationId: 'getDevelopers',
    },
  })
  .get('/developers/:developerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevelopersModel.getDevelopersByDeveloperIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['developers : Find and modify developers'],
      summary: 'Returns a single developer',
      operationId: 'getDevelopersByDeveloperId',
    },
  })
  .post('/developers/:developerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevelopersModel.postDevelopersByDeveloperIdParams,
    query: DevelopersModel.postDevelopersByDeveloperIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['developers : Find and modify developers'],
      summary: "Updates the developer record or adds the developer if it doesn't exist",
      operationId: 'postDevelopersByDeveloperId',
    },
  })
  .delete('/developers/:developerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevelopersModel.deleteDevelopersByDeveloperIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['developers : Find and modify developers'],
      summary: 'Removes a single developer',
      operationId: 'deleteDevelopersByDeveloperId',
    },
  })
  .patch('/developers/:developerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevelopersModel.patchDevelopersByDeveloperIdParams,
    query: DevelopersModel.patchDevelopersByDeveloperIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['developers : Find and modify developers'],
      summary: 'Updates the developer fields',
      operationId: 'patchDevelopersByDeveloperId',
    },
  })
