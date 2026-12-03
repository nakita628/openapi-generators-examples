import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(WorkflowResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          description: v.string(),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          logging: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.string(),
          trigger: WorkflowTriggerSchema,
        }),
      ),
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
            'application/json': { schema: resolver(v.array(WorkflowTriggerResponseDtoSchema)) },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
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
          content: { 'application/json': { schema: resolver(v.array(WorkflowLogEntryDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve workflow logs',
      tags: ['Workflows'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(9007199254740991),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        result: v.optional(WorkflowResultSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
