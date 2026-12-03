import { Elysia, t } from 'elysia'
import {
  DBRPSchema,
  DBRPUpdateSchema,
  DBRPsSchema,
  ErrorSchema,
  LinkSchema,
  LinksSchema,
} from '../../components/schemas'
import { DbrpsModel } from './model'

export const dbrps = new Elysia()
  .model({
    DBRP: DBRPSchema,
    DBRPUpdate: DBRPUpdateSchema,
    DBRPs: DBRPsSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Links: LinksSchema,
  })
  .get('/dbrps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DbrpsModel.GetDBRPsQuery,
    headers: DbrpsModel.GetDBRPsHeaders,
    response: { 200: 'DBRPs', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['DBRPs'],
      summary: 'List all database retention policy mappings',
      operationId: 'GetDBRPs',
    },
  })
  .post('/dbrps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DbrpsModel.PostDBRPHeaders,
    body: 'DBRP',
    response: { 201: 'DBRP', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['DBRPs'],
      summary: 'Add a database retention policy mapping',
      operationId: 'PostDBRP',
    },
  })
  .get('/dbrps/:dbrpID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.GetDBRPsIDParams,
    query: DbrpsModel.GetDBRPsIDQuery,
    headers: DbrpsModel.GetDBRPsIDHeaders,
    response: { 200: 'DBRP', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['DBRPs'],
      summary: 'Retrieve a database retention policy mapping',
      operationId: 'GetDBRPsID',
    },
  })
  .delete('/dbrps/:dbrpID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.DeleteDBRPIDParams,
    query: DbrpsModel.DeleteDBRPIDQuery,
    headers: DbrpsModel.DeleteDBRPIDHeaders,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['DBRPs'],
      summary: 'Delete a database retention policy',
      operationId: 'DeleteDBRPID',
    },
  })
  .patch('/dbrps/:dbrpID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.PatchDBRPIDParams,
    query: DbrpsModel.PatchDBRPIDQuery,
    headers: DbrpsModel.PatchDBRPIDHeaders,
    body: 'DBRPUpdate',
    response: { 200: 'DBRP', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      operationId: 'PatchDBRPID',
    },
  })
