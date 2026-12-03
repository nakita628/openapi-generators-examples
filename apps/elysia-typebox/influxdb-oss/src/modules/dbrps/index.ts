import { Elysia, t } from 'elysia'
import {
  DBRPSchema,
  DBRPCreateSchema,
  DBRPGetSchema,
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
    DBRPCreate: DBRPCreateSchema,
    DBRPGet: DBRPGetSchema,
    DBRPUpdate: DBRPUpdateSchema,
    DBRPs: DBRPsSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Links: LinksSchema,
  })
  .get('/dbrps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DbrpsModel.GetDBRPsQuery,
    headers: DbrpsModel.GetDBRPsHeaders,
    response: {
      200: 'DBRPs',
      400: 'Error',
      401: DbrpsModel.GetDBRPsResponse401,
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['DBRPs'],
      summary: 'List database retention policy mappings',
      description:
        'Lists database retention policy (DBRP) mappings.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      operationId: 'GetDBRPs',
    },
  })
  .post('/dbrps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DbrpsModel.PostDBRPHeaders,
    body: 'DBRPCreate',
    response: {
      201: 'DBRP',
      400: 'Error',
      401: DbrpsModel.PostDBRPResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['DBRPs'],
      summary: 'Add a database retention policy mapping',
      description:
        'Creates a database retention policy (DBRP) mapping and returns the mapping.\n\nUse this endpoint to add InfluxDB 1.x API compatibility to your\nInfluxDB Cloud or InfluxDB OSS 2.x buckets. Your buckets must contain a\nDBRP mapping in order to query and write using the InfluxDB 1.x API.\nobject.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      operationId: 'PostDBRP',
    },
  })
  .get('/dbrps/:dbrpID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.GetDBRPsIDParams,
    query: DbrpsModel.GetDBRPsIDQuery,
    headers: DbrpsModel.GetDBRPsIDHeaders,
    response: {
      200: 'DBRPGet',
      400: 'Error',
      401: DbrpsModel.GetDBRPsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['DBRPs'],
      summary: 'Retrieve a database retention policy mapping',
      description:
        'Retrieves the specified retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      operationId: 'GetDBRPsID',
    },
  })
  .delete('/dbrps/:dbrpID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.DeleteDBRPIDParams,
    query: DbrpsModel.DeleteDBRPIDQuery,
    headers: DbrpsModel.DeleteDBRPIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: DbrpsModel.DeleteDBRPIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['DBRPs'],
      summary: 'Delete a database retention policy',
      description:
        'Deletes the specified database retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      operationId: 'DeleteDBRPID',
    },
  })
  .patch('/dbrps/:dbrpID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DbrpsModel.PatchDBRPIDParams,
    query: DbrpsModel.PatchDBRPIDQuery,
    headers: DbrpsModel.PatchDBRPIDHeaders,
    body: 'DBRPUpdate',
    response: {
      200: 'DBRPGet',
      400: 'Error',
      401: DbrpsModel.PatchDBRPIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      operationId: 'PatchDBRPID',
    },
  })
