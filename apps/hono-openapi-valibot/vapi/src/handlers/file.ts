import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(FileSchema)) } },
        },
      },
      tags: ['Files'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          purpose: v.picklist(['assistant', 'composer-attachment', 'knowledge-base-v2']),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
