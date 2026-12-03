import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateCampaignDTOSchema,
  CampaignSchema,
  CampaignSummarySchema,
  CampaignSummaryPaginatedResponseSchema,
  UpdateCampaignDTOSchema,
  CampaignContactPaginatedResponseSchema,
  PhoneNumberPaginatedResponseSchema,
  CreateKnowledgeBaseV2DTOSchema,
  KnowledgeBaseV2Schema,
  KnowledgeBaseV2FileSchema,
  AttachKnowledgeBaseV2FileDTOSchema,
  UpdateKnowledgeBaseV2DTOSchema,
  KnowledgeBaseV2WithFilesSchema,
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

export const v2Handler = new Hono()
  .get(
    '/v2/campaign',
    describeRoute({
      operationId: 'CampaignController_findAllV2',
      summary: 'List Campaigns V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignSummaryPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('scheduled'),
              Type.Literal('in-progress'),
              Type.Literal('ended'),
              Type.Literal('cancelled'),
              Type.Literal('archived'),
            ]),
          ),
          includeCounters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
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
    '/v2/campaign',
    describeRoute({
      operationId: 'CampaignController_createV2',
      summary: 'Create Campaign V2',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateCampaignDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_findOneV2',
      summary: 'Get Campaign V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CampaignSummarySchema)) },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeCounters: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_removeV2',
      summary: 'Delete Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/campaign/:id',
    describeRoute({
      operationId: 'CampaignController_updateV2',
      summary: 'Update Campaign',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateCampaignDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/campaign/:id/contacts',
    describeRoute({
      operationId: 'CampaignController_getCampaignV2Contacts',
      summary: 'Get Campaign V2 Contacts',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignContactPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contact.pending'),
                Type.Literal('contact.dispatched'),
                Type.Literal('contact.completed'),
                Type.Literal('contact.failed'),
                Type.Literal('contact.skipped'),
                Type.Literal('contact.predial-failed'),
              ]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(Type.Union([Type.Literal('position'), Type.Literal('status')])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/phone-number',
    describeRoute({
      operationId: 'PhoneNumberController_findAllPaginated',
      summary: 'List Phone Numbers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PhoneNumberPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String({ maxLength: 100 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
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
  .get(
    '/v2/knowledge-base',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_findAll',
      summary: 'List Knowledge Bases V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(KnowledgeBaseV2Schema))),
            },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_create',
      summary: 'Create a Knowledge Base V2',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2Schema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateKnowledgeBaseV2DTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/knowledge-base/:id/file',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_filesGet',
      summary: 'List files in a Knowledge Base V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(KnowledgeBaseV2FileSchema))),
            },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base/:id/file',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_fileAttach',
      summary: 'Attach and ingest a file',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2FileSchema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(AttachKnowledgeBaseV2FileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/knowledge-base/:id/file/:fileId',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_fileDetach',
      summary: 'Detach a file',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2FileSchema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          fileId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/knowledge-base/:id/file/:fileId/retry',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_fileRetry',
      summary: 'Retry indexing a failed file',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2FileSchema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          fileId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/knowledge-base/:id',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_findOne',
      summary: 'Get a Knowledge Base V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KnowledgeBaseV2WithFilesSchema)),
            },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/knowledge-base/:id',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_remove',
      summary: 'Delete a Knowledge Base V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2Schema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/knowledge-base/:id',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_update',
      summary: 'Update a Knowledge Base V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(KnowledgeBaseV2Schema)) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateKnowledgeBaseV2DTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
