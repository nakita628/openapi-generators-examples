import { Elysia, t } from 'elysia'
import { ActionRetrieveenvironmentinfoModel } from './model'

export const actionRetrieveenvironmentinfo = new Elysia()
  .get('/#Action=RetrieveEnvironmentInfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRetrieveenvironmentinfoModel.GET_RetrieveEnvironmentInfoQuery,
    headers: ActionRetrieveenvironmentinfoModel.GET_RetrieveEnvironmentInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      operationId: 'GET_RetrieveEnvironmentInfo',
    },
  })
  .post('/#Action=RetrieveEnvironmentInfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRetrieveenvironmentinfoModel.POST_RetrieveEnvironmentInfoQuery,
    headers: ActionRetrieveenvironmentinfoModel.POST_RetrieveEnvironmentInfoHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
      operationId: 'POST_RetrieveEnvironmentInfo',
    },
  })
