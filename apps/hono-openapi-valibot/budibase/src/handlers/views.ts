import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SearchOutputSchema,
  RowSearchSchema,
  NameSearchSchema,
  ViewSchema,
  ViewOutputSchema,
  ViewSearchSchema,
} from '../components'

export const viewsHandler = new Hono()
  .post(
    '/views',
    describeRoute({
      operationId: 'viewCreate',
      summary: 'Create a view',
      description: 'Create a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description:
            'Returns the created view, including the ID which has been generated for it.',
          content: {
            'application/json': {
              schema: resolver(ViewOutputSchema),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    validator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewGetById',
      summary: 'Retrieve a view',
      description: 'Lookup a view, this could be internal or external.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the retrieved view.',
          content: {
            'application/json': {
              schema: resolver(ViewOutputSchema),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ viewId: v.string() })),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewUpdate',
      summary: 'Update a view',
      description: 'Update a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the updated view.',
          content: {
            'application/json': {
              schema: resolver(ViewOutputSchema),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ viewId: v.string() })),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    validator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:viewId',
    describeRoute({
      operationId: 'viewDestroy',
      summary: 'Delete a view',
      description: 'Delete a view, this can be against an internal or external table.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the deleted view.',
          content: {
            'application/json': {
              schema: resolver(ViewOutputSchema),
              examples: { view: { $ref: '#/components/examples/view' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ viewId: v.string() })),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/search',
    describeRoute({
      operationId: 'viewSearch',
      summary: 'Search for views',
      description: 'Based on view properties (currently only name) search for views.',
      tags: ['views'],
      responses: {
        '200': {
          description: 'Returns the found views, based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(ViewSearchSchema),
              examples: { views: { $ref: '#/components/examples/views' } },
            },
          },
        },
      },
    }),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    validator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/views/:viewId/rows/search',
    describeRoute({
      operationId: 'rowViewSearch',
      summary: 'Search for rows in a view',
      tags: ['rows'],
      responses: {
        '200': {
          description:
            'The response will contain an array of rows that match the search parameters.',
          content: {
            'application/json': {
              schema: resolver(SearchOutputSchema),
              examples: { search: { $ref: '#/components/examples/rows' } },
            },
          },
        },
      },
    }),
    validator('param', v.object({ viewId: v.string() })),
    validator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    validator('json', RowSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
