import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CacheSchema,
  ChallengeTypesSchema,
  DeniedActionEnumSchema,
  FlowSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowDiagramSchema,
  FlowInspectionSchema,
  FlowRequestSchema,
  FlowStageBindingSchema,
  FlowStageBindingRequestSchema,
  InvalidResponseActionEnumSchema,
  LinkSchema,
  PaginatedFlowListSchema,
  PaginatedFlowStageBindingListSchema,
  PatchedFlowRequestSchema,
  PatchedFlowStageBindingRequestSchema,
  PolicyEngineModeSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/bindings/',
    describeRoute({
      operationId: 'flows_bindings_list',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedFlowStageBindingListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        evaluate_on_plan: z.stringbool().exactOptional(),
        fsb_uuid: z.uuid().exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        }).exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policies: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        re_evaluate_policies: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        stage: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/bindings/',
    describeRoute({
      operationId: 'flows_bindings_create',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FlowStageBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/',
    describeRoute({
      operationId: 'flows_bindings_retrieve',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowStageBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    describeRoute({
      operationId: 'flows_bindings_update',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowStageBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ fsb_uuid: z.uuid() })),
    validator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    describeRoute({
      operationId: 'flows_bindings_destroy',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    describeRoute({
      operationId: 'flows_bindings_partial_update',
      description: 'FlowStageBinding Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowStageBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ fsb_uuid: z.uuid() })),
    validator('json', PatchedFlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    describeRoute({
      operationId: 'flows_bindings_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    describeRoute({
      operationId: 'flows_executor_get',
      description: 'Get the next pending challenge from the currently active flow.',
      tags: ['flows'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChallengeTypesSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ flow_slug: z.string() })),
    validator('query', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    describeRoute({
      operationId: 'flows_executor_solve',
      description: 'Solve the previously retrieved challenge and advanced to the next stage.',
      tags: ['flows'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChallengeTypesSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ flow_slug: z.string() })),
    validator('query', z.object({ query: z.string() })),
    validator('json', FlowChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    describeRoute({
      operationId: 'flows_inspector_get',
      description: 'Get current flow state and record it',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowInspectionSchema) } },
          description: '',
        },
        '400': { description: 'No flow plan in session.' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ flow_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    describeRoute({
      operationId: 'flows_instances_list',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedFlowListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.\n\n',
        }).exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        }).exactOptional(),
        flow_uuid: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/instances/',
    describeRoute({
      operationId: 'flows_instances_create',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FlowSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/',
    describeRoute({
      operationId: 'flows_instances_retrieve',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    describeRoute({
      operationId: 'flows_instances_update',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    validator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    describeRoute({
      operationId: 'flows_instances_destroy',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    describeRoute({
      operationId: 'flows_instances_partial_update',
      description: 'Flow Viewset',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    validator('json', PatchedFlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    describeRoute({
      operationId: 'flows_instances_diagram_retrieve',
      description: 'Return the graph of flow with slug `slug`, for the client to render',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FlowDiagramSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    describeRoute({
      operationId: 'flows_instances_execute_retrieve',
      description: 'Execute flow for current user',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: '',
        },
        '400': { description: 'Flow not applicable' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    describeRoute({
      operationId: 'flows_instances_export_retrieve',
      description: 'Export flow to .yaml file',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': { content: { 'application/json': { schema: resolver(z.file()) } }, description: '' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    describeRoute({
      operationId: 'flows_instances_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/instances/cache_clear/',
    describeRoute({
      operationId: 'flows_instances_cache_clear_create',
      description: 'Clear flow cache',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully cleared cache' },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/cache_info/',
    describeRoute({
      operationId: 'flows_instances_cache_info_retrieve',
      description: 'Info about cached flows',
      tags: ['flows'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CacheSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
