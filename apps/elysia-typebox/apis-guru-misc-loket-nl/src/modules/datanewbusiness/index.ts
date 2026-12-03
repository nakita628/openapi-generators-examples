import { Elysia, t } from 'elysia'
import { DatanewbusinessModel } from './model'

export const datanewbusiness = new Elysia()
  .get('/datanewbusiness/functions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DatanewbusinessModel.GetDataNewBusinessFunctionsHeaders,
    response: {
      200: t.Void(),
      400: DatanewbusinessModel.GetDataNewBusinessFunctionsResponse400,
      401: DatanewbusinessModel.GetDataNewBusinessFunctionsResponse401,
      403: DatanewbusinessModel.GetDataNewBusinessFunctionsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data New Business'],
      summary: 'Get a list of functions',
      description:
        '__Activity name :__  GetDataNewBusinessFunctions <br/> Get a list of functions known by Data New Business. <br/>\n',
      operationId: 'GetDataNewBusinessFunctions',
    },
  })
  .get('/datanewbusiness/token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: DatanewbusinessModel.GetDataNewBusinessTokenHeaders,
    response: {
      200: t.Void(),
      400: DatanewbusinessModel.GetDataNewBusinessTokenResponse400,
      401: DatanewbusinessModel.GetDataNewBusinessTokenResponse401,
      403: DatanewbusinessModel.GetDataNewBusinessTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data New Business'],
      summary: 'Get Data New Business token',
      description:
        '__Activity name :__ GetDataNewBusinessToken\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
      operationId: 'GetDataNewBusinessToken',
    },
  })
