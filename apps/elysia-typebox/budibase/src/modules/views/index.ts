import { Elysia } from 'elysia'
import {
  NameSearchSchema,
  RowSearchSchema,
  SearchOutputSchema,
  ViewSchema,
  ViewOutputSchema,
  ViewSearchSchema,
} from '../../components/schemas'
import { ViewsModel } from './model'

export const views = new Elysia()
  .model({
    NameSearch: NameSearchSchema,
    RowSearch: RowSearchSchema,
    SearchOutput: SearchOutputSchema,
    View: ViewSchema,
    ViewOutput: ViewOutputSchema,
    ViewSearch: ViewSearchSchema,
  })
  .post('/views', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ViewsModel.viewCreateHeaders,
    body: 'View',
    response: { 200: 'ViewOutput' },
    detail: {
      tags: ['views'],
      summary: 'Create a view',
      description: 'Create a view, this can be against an internal or external table.',
      operationId: 'viewCreate',
    },
  })
  .get('/views/:viewId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.viewGetByIdParams,
    headers: ViewsModel.viewGetByIdHeaders,
    response: { 200: 'ViewOutput' },
    detail: {
      tags: ['views'],
      summary: 'Retrieve a view',
      description: 'Lookup a view, this could be internal or external.',
      operationId: 'viewGetById',
    },
  })
  .put('/views/:viewId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.viewUpdateParams,
    headers: ViewsModel.viewUpdateHeaders,
    body: 'View',
    response: { 200: 'ViewOutput' },
    detail: {
      tags: ['views'],
      summary: 'Update a view',
      description: 'Update a view, this can be against an internal or external table.',
      operationId: 'viewUpdate',
    },
  })
  .delete('/views/:viewId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.viewDestroyParams,
    headers: ViewsModel.viewDestroyHeaders,
    response: { 200: 'ViewOutput' },
    detail: {
      tags: ['views'],
      summary: 'Delete a view',
      description: 'Delete a view, this can be against an internal or external table.',
      operationId: 'viewDestroy',
    },
  })
  .post('/views/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ViewsModel.viewSearchHeaders,
    body: 'NameSearch',
    response: { 200: 'ViewSearch' },
    detail: {
      tags: ['views'],
      summary: 'Search for views',
      description: 'Based on view properties (currently only name) search for views.',
      operationId: 'viewSearch',
    },
  })
  .post('/views/:viewId/rows/search', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ViewsModel.rowViewSearchParams,
    headers: ViewsModel.rowViewSearchHeaders,
    body: 'RowSearch',
    response: { 200: 'SearchOutput' },
    detail: { tags: ['rows'], summary: 'Search for rows in a view', operationId: 'rowViewSearch' },
  })
