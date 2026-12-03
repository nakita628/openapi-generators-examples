import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WorkflowCreateDtoSchema,
  WorkflowLogEntryDtoSchema,
  WorkflowResponseDtoSchema,
  WorkflowResultSchema,
  WorkflowShareResponseDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTriggerResponseDtoSchema,
  WorkflowUpdateDtoSchema,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      description: 'Retrieve a list of workflows available to the authenticated user.',
      operationId: 'searchWorkflows',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(WorkflowResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      z.object({
        description: z.string().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        logging: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        trigger: WorkflowTriggerSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    describeRoute({
      description:
        'Create a new workflow, the workflow can also be created with empty filters and actions.',
      operationId: 'createWorkflow',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WorkflowResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a workflow',
      tags: ['Workflows'],
    }),
    validator('json', WorkflowCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/triggers',
    describeRoute({
      description: 'Retrieve a list of all available workflow triggers.',
      operationId: 'getWorkflowTriggers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(WorkflowTriggerResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all workflow triggers',
      tags: ['Workflows'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:id',
    describeRoute({
      description: 'Retrieve information about a specific workflow by its ID.',
      operationId: 'getWorkflow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WorkflowResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a workflow',
      tags: ['Workflows'],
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
    '/workflows/:id',
    describeRoute({
      description:
        'Update the information of a specific workflow by its ID. This endpoint can be used to update the workflow name, description, trigger type, filters and actions order, etc.',
      operationId: 'updateWorkflow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WorkflowResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a workflow',
      tags: ['Workflows'],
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
    validator('json', WorkflowUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/:id',
    describeRoute({
      description: 'Delete a workflow by its ID.',
      operationId: 'deleteWorkflow',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a workflow',
      tags: ['Workflows'],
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
  .get(
    '/workflows/:id/logs',
    describeRoute({
      description: 'Retrieve logs of a workflows runs by ID',
      operationId: 'getWorkflowLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(WorkflowLogEntryDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve workflow logs',
      tags: ['Workflows'],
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
    validator(
      'query',
      z.object({
        before: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(9007199254740991),
          )
          .default(50)
          .exactOptional(),
        result: WorkflowResultSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/:id/share',
    describeRoute({
      description: 'Retrieve a workflow details without ids, default values, etc.',
      operationId: 'getWorkflowForShare',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WorkflowShareResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a workflow',
      tags: ['Workflows'],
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
