import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssistantPinnedConflictResponseDTOSchema,
  AssistantManagedConflictResponseDTOSchema,
  CreateAssistantDTOSchema,
  AssistantSaveResponseSchema,
  AssistantSchema,
  UpdateAssistantDTOSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const assistantHandler = new Hono()
  .get(
    '/assistant',
    describeRoute({
      operationId: 'AssistantController_findAll',
      summary: 'List Assistants',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssistantSchema))),
            },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantSaveResponseSchema)),
            },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateAssistantDTOSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssistantSchema)) },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssistantSchema)) },
          },
        },
        '409': {
          description:
            'One of its versions is pinned (see AssistantPinnedConflictResponseDTO), or Vapi for CX manages the assistant (see AssistantManagedConflictResponseDTO).',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      AssistantPinnedConflictResponseDTOSchema,
                      Type.Object({ error: Type.Literal('assistant_pinned') }),
                    ]),
                    Type.Intersect([
                      AssistantManagedConflictResponseDTOSchema,
                      Type.Object({ error: Type.Literal('assistant_managed_by_vapi_agents') }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantSaveResponseSchema)),
            },
          },
        },
        '409': {
          description:
            'Vapi for CX manages the assistant (see AssistantManagedConflictResponseDTO). Other 409s on this route carry a plain message instead.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssistantManagedConflictResponseDTOSchema)),
            },
          },
        },
      },
      tags: ['Assistants'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateAssistantDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
