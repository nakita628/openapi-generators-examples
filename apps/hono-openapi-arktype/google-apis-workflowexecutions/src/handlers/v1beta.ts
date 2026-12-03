import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CancelExecutionRequestSchema,
  ExecutionSchema,
  ListExecutionsResponseSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    describeRoute({
      description: 'Returns an execution of the given name.',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExecutionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'view?': "'EXECUTION_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/:name:cancel',
    describeRoute({
      description: 'Cancels an execution of the given name.',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.cancel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExecutionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', CancelExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/:parent/executions',
    describeRoute({
      description:
        'Returns a list of executions which belong to the workflow with the given name. The method returns executions of all workflow revisions. Returned executions are ordered by their start time (newest first).',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListExecutionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'view?': "'EXECUTION_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/:parent/executions',
    describeRoute({
      description: 'Creates a new execution using the latest revision of the given workflow.',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExecutionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', ExecutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
