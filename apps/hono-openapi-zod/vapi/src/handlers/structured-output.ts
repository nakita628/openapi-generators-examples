import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ schemaOverride: z.string() })),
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
                z.xor([
                  z.intersection(
                    StructuredOutputRunPreviewResponseSchema,
                    z.record(z.string(), StructuredOutputRunResultSchema),
                  ),
                  StructuredOutputRerunResponseSchema,
                ]),
              ),
            },
          },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
      tags: ['Structured Outputs'],
      security: [{ bearer: [] }],
    }),
    validator('json', StructuredOutputRunDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
