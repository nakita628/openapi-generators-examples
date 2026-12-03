import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorModelSchema,
  LinkSchema,
  LinkCollectionSchema,
  ReportDefinitionSchema,
} from '../components'

export const reportsHandler = new Hono()
  .get(
    '/Reports',
    describeRoute({
      description: 'Get links to all saved report definitions under authorised application',
      operationId: 'GetReportDefinitionsFromApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets all reports',
      tags: ['Reports'],
    }),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reports',
    describeRoute({
      description: 'Creates a new report defintion object',
      operationId: 'PostReportDefinition',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new report definition',
      tags: ['Reports'],
    }),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    validator('json', ReportDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
