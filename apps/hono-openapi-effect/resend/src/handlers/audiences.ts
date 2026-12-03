import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
} from '../components'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    describeRoute({
      operationId: 'audiences/list',
      tags: ['Audiences'],
      summary: 'Retrieve a list of audiences',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAudiencesResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences',
    describeRoute({
      operationId: 'audiences/create',
      tags: ['Audiences'],
      summary: 'Create a list of contacts',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAudienceOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:id',
    describeRoute({
      operationId: 'audiences/get',
      tags: ['Audiences'],
      summary: 'Retrieve a single audience',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audiences/:id',
    describeRoute({
      operationId: 'audiences/remove',
      tags: ['Audiences'],
      summary: 'Remove an existing audience',
      deprecated: true,
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveAudienceResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
