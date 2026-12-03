import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DocSchema } from '../components'

export const docsHandler = new Hono()
  .post(
    '/docs',
    describeRoute({
      description: 'Create a new doc inside of this project',
      operationId: 'createDoc',
      responses: {
        '201': { description: 'The doc has successfully been created' },
        '400': { description: 'There was a validation error during creation' },
      },
      security: [{ apiKey: [] }],
      summary: 'Create doc',
      tags: ['Docs'],
    }),
    validator('header', v.object({ 'x-readme-version': v.string() })),
    validator('json', DocSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docs/search',
    describeRoute({
      description: 'Returns all docs that match the search',
      operationId: 'searchDocs',
      responses: {
        '200': { description: 'The search was successful and results were returned' },
        '500': { description: 'There is an internal error' },
      },
      security: [{ apiKey: [] }],
      summary: 'Search docs',
      tags: ['Docs'],
    }),
    validator('query', v.object({ search: v.string() })),
    validator('header', v.object({ 'x-readme-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docs/:slug',
    describeRoute({
      description: 'Returns the doc with this slug',
      operationId: 'getDoc',
      responses: {
        '200': { description: 'The doc exists and has been returned' },
        '404': { description: 'There is no doc with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get doc',
      tags: ['Docs'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.object({ 'x-readme-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/docs/:slug',
    describeRoute({
      description: 'Update a doc with this slug',
      operationId: 'updateDoc',
      responses: {
        '200': { description: 'The doc has successfully been updated' },
        '400': { description: 'There was a validation error during update' },
        '404': { description: 'There is no doc with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Update doc',
      tags: ['Docs'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.object({ 'x-readme-version': v.string() })),
    validator('json', DocSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docs/:slug',
    describeRoute({
      description: 'Delete the doc with this slug',
      operationId: 'deleteDoc',
      responses: {
        '204': { description: 'The doc has successfully been updated' },
        '404': { description: 'There is no doc with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Delete doc',
      tags: ['Docs'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator('header', v.object({ 'x-readme-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
