import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'id?': 'string',
        'status?': "'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'",
        'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
        },
      },
      tags: ['Campaigns'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'contact.pending' | 'contact.dispatched' | 'contact.completed' | 'contact.failed' | 'contact.skipped' | 'contact.predial-failed'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'sortBy?': "'position' | 'status'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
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
      type({
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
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
  .get(
    '/v2/knowledge-base',
    describeRoute({
      operationId: 'KnowledgeBaseV2Controller_findAll',
      summary: 'List Knowledge Bases V2',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(type(KnowledgeBaseV2Schema).array()) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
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
          content: {
            'application/json': { schema: resolver(type(KnowledgeBaseV2FileSchema).array()) },
          },
        },
      },
      tags: ['Knowledge Bases V2'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid', fileId: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid', fileId: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateKnowledgeBaseV2DTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
