import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateFileDTOSchema, FileSchema, UpdateFileDTOSchema } from '../components'

export const fileHandler = new Hono()
  .get(
    '/file',
    describeRoute({
      operationId: 'FileController_findAll',
      summary: 'List Files',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.array(FileSchema)) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        purpose: z.enum(['assistant', 'composer-attachment', 'knowledge-base-v2']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file',
    describeRoute({
      operationId: 'FileController_create',
      summary: 'Upload File',
      responses: {
        '201': {
          description: 'File uploaded successfully',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
        '400': { description: 'Invalid file' },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('form', CreateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_findOne',
      summary: 'Get File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_remove',
      summary: 'Delete File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/file/:id',
    describeRoute({
      operationId: 'FileController_update',
      summary: 'Update File',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
