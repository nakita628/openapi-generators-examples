import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssistantPinnedConflictResponseDTOSchema,
  AssistantManagedConflictResponseDTOSchema,
  CreateAssistantDTOSchema,
  AssistantSaveResponseSchema,
  AssistantSchema,
  UpdateAssistantDTOSchema,
} from '../components'

export const assistantHandler = new Hono()
  .get(
    '/assistant',
    describeRoute({
      operationId: 'AssistantController_findAll',
      summary: 'List Assistants',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.array(AssistantSchema)) } },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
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
    '/assistant',
    describeRoute({
      operationId: 'AssistantController_create',
      summary: 'Create Assistant',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(AssistantSaveResponseSchema) } },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateAssistantDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assistant/:id',
    describeRoute({
      operationId: 'AssistantController_findOne',
      summary: 'Get Assistant',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AssistantSchema) } },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assistant/:id',
    describeRoute({
      operationId: 'AssistantController_remove',
      summary: 'Delete Assistant',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AssistantSchema) } },
        },
        '409': {
          description:
            'One of its versions is pinned (see AssistantPinnedConflictResponseDTO), or Vapi for CX manages the assistant (see AssistantManagedConflictResponseDTO).',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.intersection(
                    AssistantPinnedConflictResponseDTOSchema,
                    z.object({ error: z.literal('assistant_pinned') }),
                  ),
                  z.intersection(
                    AssistantManagedConflictResponseDTOSchema,
                    z.object({ error: z.literal('assistant_managed_by_vapi_agents') }),
                  ),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/assistant/:id',
    describeRoute({
      operationId: 'AssistantController_update',
      summary: 'Update Assistant',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AssistantSaveResponseSchema) } },
        },
        '409': {
          description:
            'Vapi for CX manages the assistant (see AssistantManagedConflictResponseDTO). Other 409s on this route carry a plain message instead.',
          content: {
            'application/json': { schema: resolver(AssistantManagedConflictResponseDTOSchema) },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateAssistantDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
