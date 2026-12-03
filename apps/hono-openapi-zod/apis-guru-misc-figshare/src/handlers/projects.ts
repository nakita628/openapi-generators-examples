import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArticleSchema,
  ProjectSchema,
  ProjectCompleteSchema,
  ProjectsSearchSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      description: 'Returns a list of public projects',
      operationId: 'projects_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ProjectSchema)) } },
          description: 'OK. An array of projects',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Projects',
      tags: ['projects'],
    }),
    validator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/search',
    describeRoute({
      description: 'Returns a list of public articles',
      operationId: 'projects_search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ProjectSchema)) } },
          description: 'OK. An array of projects',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Projects Search',
      tags: ['projects'],
    }),
    validator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    validator('json', ProjectsSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    describeRoute({
      description: 'View a project',
      operationId: 'project_details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectCompleteSchema) } },
          description: 'OK. Project representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Project',
      tags: ['projects'],
    }),
    validator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/articles',
    describeRoute({
      description: 'List articles in project',
      operationId: 'project_articles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ArticleSchema)) } },
          description: 'OK. Project articles list',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Project Articles',
      tags: ['projects'],
    }),
    validator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
