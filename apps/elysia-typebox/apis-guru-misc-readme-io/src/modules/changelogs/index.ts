import { Elysia, t } from 'elysia'
import { ChangelogSchema } from '../../components/schemas'
import { ChangelogsModel } from './model'

export const changelogs = new Elysia()
  .model({ Changelog: ChangelogSchema })
  .get('/changelogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChangelogsModel.getChangelogsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Changelog'],
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs associated with the project API key',
      operationId: 'getChangelogs',
      security: [{ apiKey: [] }],
    },
  })
  .post('/changelogs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Changelog',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Changelog'],
      summary: 'Create changelog',
      description: 'Create a new changelog inside of this project',
      operationId: 'createChangelog',
      security: [{ apiKey: [] }],
    },
  })
  .get('/changelogs/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChangelogsModel.getChangelogParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Changelog'],
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug',
      operationId: 'getChangelog',
      security: [{ apiKey: [] }],
    },
  })
  .put('/changelogs/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChangelogsModel.updateChangelogParams,
    body: 'Changelog',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Changelog'],
      summary: 'Update changelog',
      description: 'Update a changelog with this slug',
      operationId: 'updateChangelog',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/changelogs/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChangelogsModel.deleteChangelogParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Changelog'],
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug',
      operationId: 'deleteChangelog',
      security: [{ apiKey: [] }],
    },
  })
