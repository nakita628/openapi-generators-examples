import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(StackResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve stacks',
      tags: ['Stacks'],
    }),
    validator(
      'query',
      z.object({
        primaryAssetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StackResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a stack',
      tags: ['Stacks'],
    }),
    validator('json', StackCreateDtoSchema),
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
    validator('json', BulkIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id',
    describeRoute({
      description: 'Retrieve a specific stack by its ID.',
      operationId: 'getStack',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a stack',
      tags: ['Stacks'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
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
          content: { 'application/json': { schema: resolver(StackResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a stack',
      tags: ['Stacks'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    validator('json', StackUpdateDtoSchema),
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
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
      z.object({
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
