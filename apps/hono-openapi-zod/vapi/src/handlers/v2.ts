import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(CampaignSummaryPaginatedResponseSchema) },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        includeCounters: z.stringbool().exactOptional(),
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
    '/v2/campaign',
    describeRoute({
      operationId: 'CampaignController_createV2',
      summary: 'Create Campaign V2',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateCampaignDTOSchema),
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
          content: { 'application/json': { schema: resolver(CampaignSummarySchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ includeCounters: z.stringbool().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateCampaignDTOSchema),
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
            'application/json': { schema: resolver(CampaignContactPaginatedResponseSchema) },
          },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'contact.pending',
                'contact.dispatched',
                'contact.completed',
                'contact.failed',
                'contact.skipped',
                'contact.predial-failed',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .exactOptional(),
        sortBy: z.enum(['position', 'status']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PhoneNumberPaginatedResponseSchema) } },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        search: z.string().max(100).exactOptional(),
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
  .get(
    '/v2/knowledge-base',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_findAll',
      summary: 'List Knowledge Bases V2',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(z.array(KnowledgeBaseV2Schema)) } },
        },
      },
      tags: ['Knowledge Bases V2'],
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
      }),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2Schema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateKnowledgeBaseV2DTOSchema),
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
          content: { 'application/json': { schema: resolver(z.array(KnowledgeBaseV2FileSchema)) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2FileSchema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', AttachKnowledgeBaseV2FileDTOSchema),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2FileSchema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid(), fileId: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2FileSchema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid(), fileId: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2WithFilesSchema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2Schema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(KnowledgeBaseV2Schema) } },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateKnowledgeBaseV2DTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
