import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BreakpointSchema,
  EmptySchema,
  GetBreakpointResponseSchema,
  ListActiveBreakpointsResponseSchema,
  ListBreakpointsResponseSchema,
  ListDebuggeesResponseSchema,
  RegisterDebuggeeRequestSchema,
  RegisterDebuggeeResponseSchema,
  SetBreakpointResponseSchema,
  UpdateActiveBreakpointRequestSchema,
  UpdateActiveBreakpointResponseSchema,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/controller/debuggees/register',
    describeRoute({
      description:
        'Registers the debuggee with the controller service. All agents attached to the same application must call this method with exactly the same request content to get back the same stable `debuggee_id`. Agents should call this method again whenever `google.rpc.Code.NOT_FOUND` is returned from any controller method. This protocol allows the controller service to disable debuggees, recover from data loss, or change the `debuggee_id` format. Agents must handle `debuggee_id` value changing upon re-registration.',
      operationId: 'clouddebugger.controller.debuggees.register',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RegisterDebuggeeResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['controller'],
    }),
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
    validator('json', RegisterDebuggeeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/controller/debuggees/:debuggeeId/breakpoints',
    describeRoute({
      description:
        "Returns the list of all active breakpoints for the debuggee. The breakpoint specification (`location`, `condition`, and `expressions` fields) is semantically immutable, although the field values may change. For example, an agent may update the location line number to reflect the actual line where the breakpoint was set, but this doesn't change the breakpoint semantics. This means that an agent does not need to check if a breakpoint has changed when it encounters the same breakpoint on a successive call. Moreover, an agent should remember the breakpoints that are completed until the controller removes them from the active list to avoid setting those breakpoints again.",
      operationId: 'clouddebugger.controller.debuggees.breakpoints.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListActiveBreakpointsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['controller'],
    }),
    validator('param', type({ debuggeeId: 'string' })),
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
        'agentId?': 'string',
        'successOnTimeout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'waitToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/controller/debuggees/:debuggeeId/breakpoints/:id',
    describeRoute({
      description:
        'Updates the breakpoint state or mutable fields. The entire Breakpoint message must be sent back to the controller service. Updates to active breakpoint fields are only allowed if the new value does not change the breakpoint specification. Updates to the `location`, `condition` and `expressions` fields should not alter the breakpoint semantics. These may only make changes such as canonicalizing a value or snapping the location to the correct line of code.',
      operationId: 'clouddebugger.controller.debuggees.breakpoints.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UpdateActiveBreakpointResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['controller'],
    }),
    validator('param', type({ debuggeeId: 'string', id: 'string' })),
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
    validator('json', UpdateActiveBreakpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/debugger/debuggees',
    describeRoute({
      description: 'Lists all the debuggees that the user has access to.',
      operationId: 'clouddebugger.debugger.debuggees.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDebuggeesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['debugger'],
    }),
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
        'clientVersion?': 'string',
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'project?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints',
    describeRoute({
      description: 'Lists all breakpoints for the debuggee.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListBreakpointsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['debugger'],
    }),
    validator('param', type({ debuggeeId: 'string' })),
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
        'action.value?': "'CAPTURE' | 'LOG'",
        'clientVersion?': 'string',
        'includeAllUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'stripResults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'waitToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/set',
    describeRoute({
      description: 'Sets the breakpoint to the debuggee.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.set',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SetBreakpointResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['debugger'],
    }),
    validator('param', type({ debuggeeId: 'string' })),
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
        'canaryOption?':
          "'CANARY_OPTION_UNSPECIFIED' | 'CANARY_OPTION_TRY_ENABLE' | 'CANARY_OPTION_TRY_DISABLE'",
        'clientVersion?': 'string',
      }),
    ),
    validator('json', BreakpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId',
    describeRoute({
      description: 'Gets breakpoint information.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetBreakpointResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['debugger'],
    }),
    validator('param', type({ debuggeeId: 'string', breakpointId: 'string' })),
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
        'clientVersion?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId',
    describeRoute({
      description: 'Deletes the breakpoint from the debuggee.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_debugger'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_debugger'],
        },
      ],
      tags: ['debugger'],
    }),
    validator('param', type({ debuggeeId: 'string', breakpointId: 'string' })),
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
        'clientVersion?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
