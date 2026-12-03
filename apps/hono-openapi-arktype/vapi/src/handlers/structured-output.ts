import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AssistantManagedConflictResponseDTOSchema,
  CreateStructuredOutputDTOSchema,
  StructuredOutputRunResultSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRerunResponseSchema,
  StructuredOutputSchema,
  StructuredOutputPaginatedResponseSchema,
  UpdateStructuredOutputDTOSchema,
  StructuredOutputRunDTOSchema,
} from '../components'

export const structuredOutputHandler = new Hono()
  .get(
    '/structured-output',
    describeRoute({
      operationId: 'StructuredOutputController_findAll',
      summary: 'List Structured Outputs',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(StructuredOutputPaginatedResponseSchema) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/structured-output',
    describeRoute({
      operationId: 'StructuredOutputController_create',
      summary: 'Create Structured Output',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(StructuredOutputSchema) } },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': { schema: resolver(AssistantManagedConflictResponseDTOSchema) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateStructuredOutputDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_findOne',
      summary: 'Get Structured Output',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(StructuredOutputSchema) } },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_remove',
      summary: 'Delete Structured Output',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(StructuredOutputSchema) } },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': { schema: resolver(AssistantManagedConflictResponseDTOSchema) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/structured-output/:id',
    describeRoute({
      operationId: 'StructuredOutputController_update',
      summary: 'Update Structured Output',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(StructuredOutputSchema) } },
        },
        '409': {
          description:
            'The write links or unlinks an assistant managed by Vapi for CX, which would rewrite its artifact plan.',
          content: {
            'application/json': { schema: resolver(AssistantManagedConflictResponseDTOSchema) },
          },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ schemaOverride: 'string' })),
    validator('json', UpdateStructuredOutputDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/structured-output/run',
    describeRoute({
      operationId: 'StructuredOutputController_run',
      summary: 'Run Structured Output',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(StructuredOutputRunPreviewResponseSchema).and(
                    type({ '[string]': StructuredOutputRunResultSchema }),
                  ),
                ).or(StructuredOutputRerunResponseSchema),
              ),
            },
          },
        },
        '201': { description: '', content: { 'application/json': { schema: resolver(type({})) } } },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('json', StructuredOutputRunDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
