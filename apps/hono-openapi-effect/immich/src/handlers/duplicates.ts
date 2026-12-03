import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  DuplicateResolveDtoSchema,
  DuplicateResponseDtoSchema,
} from '../components'

export const duplicatesHandler = new Hono()
  .get(
    '/duplicates',
    describeRoute({
      description: 'Retrieve a list of duplicate assets available to the authenticated user.',
      operationId: 'getAssetDuplicates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DuplicateResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve duplicates',
      tags: ['Duplicates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/duplicates',
    describeRoute({
      description: 'Delete multiple duplicate assets specified by their IDs.',
      operationId: 'deleteDuplicates',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete duplicates',
      tags: ['Duplicates'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/duplicates/resolve',
    describeRoute({
      description:
        'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
      operationId: 'resolveDuplicates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BulkIdResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Resolve duplicate groups',
      tags: ['Duplicates'],
    }),
    validator('json', Schema.toStandardSchemaV1(DuplicateResolveDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/duplicates/:id',
    describeRoute({
      description:
        'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
      operationId: 'deleteDuplicate',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Dismiss a duplicate group',
      tags: ['Duplicates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
