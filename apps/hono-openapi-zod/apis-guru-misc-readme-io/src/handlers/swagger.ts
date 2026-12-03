import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead use https://docs.readme.com/developers/reference/api-specification#uploadapispecification to upload a Swagger file to ReadMe',
      operationId: 'uploadSwagger',
      responses: {
        '201': { description: 'The Swagger file was successfully imported' },
        '400': { description: 'There was a validation error during import' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator(
      'form',
      z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#updateapispecification to update a Swagger file.',
      operationId: 'updateSwagger',
      responses: {
        '200': { description: 'The Swagger file was successfully updated' },
        '400': { description: 'There was a validation error during import' },
        '404': { description: 'There is no Swagger file with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'form',
      z.object({ swagger: z.file().meta({ description: 'Swagger file' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/swagger/:id',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#deleteapispecification to delete a Swagger file in ReadMe',
      operationId: 'deleteSwagger',
      responses: {
        '204': { description: 'The Swagger file was successfully deleted' },
        '404': { description: 'There is no Swagger file with that ID' },
      },
      security: [{ apiKey: [] }],
      tags: ['Swagger'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
