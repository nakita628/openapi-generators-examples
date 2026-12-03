import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BulkIdsDtoSchema,
  StackCreateDtoSchema,
  StackResponseDtoSchema,
  StackUpdateDtoSchema,
} from '../components'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      description: 'Retrieve a list of stacks.',
      operationId: 'searchStacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StackResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve stacks',
      tags: ['Stacks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryAssetId: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    describeRoute({
      description:
        'Create a new stack by providing a name and a list of asset IDs to include in the stack. If any of the provided asset IDs are primary assets of an existing stack, the existing stack will be merged into the newly created stack.',
      operationId: 'createStack',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StackResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a stack',
      tags: ['Stacks'],
    }),
    validator('json', Schema.toStandardSchemaV1(StackCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks',
    describeRoute({
      description: 'Delete multiple stacks by providing a list of stack IDs.',
      operationId: 'deleteStacks',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete stacks',
      tags: ['Stacks'],
    }),
    validator('json', Schema.toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id',
    describeRoute({
      description: 'Retrieve a specific stack by its ID.',
      operationId: 'getStack',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StackResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a stack',
      tags: ['Stacks'],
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
  .put(
    '/stacks/:id',
    describeRoute({
      description: 'Update an existing stack by its ID.',
      operationId: 'updateStack',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StackResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a stack',
      tags: ['Stacks'],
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
    validator('json', Schema.toStandardSchemaV1(StackUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id',
    describeRoute({
      description: 'Delete a specific stack by its ID.',
      operationId: 'deleteStack',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a stack',
      tags: ['Stacks'],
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
  .delete(
    '/stacks/:id/assets/:assetId',
    describeRoute({
      description: 'Remove a specific asset from a stack by providing the stack ID and asset ID.',
      operationId: 'removeAssetFromStack',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove an asset from a stack',
      tags: ['Stacks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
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
