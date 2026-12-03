import { Elysia } from 'elysia'
import {
  AliasContextSchema,
  BreakpointSchema,
  CloudRepoSourceContextSchema,
  CloudWorkspaceIdSchema,
  CloudWorkspaceSourceContextSchema,
  DebuggeeSchema,
  EmptySchema,
  ExtendedSourceContextSchema,
  FormatMessageSchema,
  GerritSourceContextSchema,
  GetBreakpointResponseSchema,
  GitSourceContextSchema,
  ListActiveBreakpointsResponseSchema,
  ListBreakpointsResponseSchema,
  ListDebuggeesResponseSchema,
  ProjectRepoIdSchema,
  RegisterDebuggeeRequestSchema,
  RegisterDebuggeeResponseSchema,
  RepoIdSchema,
  SetBreakpointResponseSchema,
  SourceContextSchema,
  SourceLocationSchema,
  StackFrameSchema,
  StatusMessageSchema,
  UpdateActiveBreakpointRequestSchema,
  UpdateActiveBreakpointResponseSchema,
  VariableSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AliasContext: AliasContextSchema,
    Breakpoint: BreakpointSchema,
    CloudRepoSourceContext: CloudRepoSourceContextSchema,
    CloudWorkspaceId: CloudWorkspaceIdSchema,
    CloudWorkspaceSourceContext: CloudWorkspaceSourceContextSchema,
    Debuggee: DebuggeeSchema,
    Empty: EmptySchema,
    ExtendedSourceContext: ExtendedSourceContextSchema,
    FormatMessage: FormatMessageSchema,
    GerritSourceContext: GerritSourceContextSchema,
    GetBreakpointResponse: GetBreakpointResponseSchema,
    GitSourceContext: GitSourceContextSchema,
    ListActiveBreakpointsResponse: ListActiveBreakpointsResponseSchema,
    ListBreakpointsResponse: ListBreakpointsResponseSchema,
    ListDebuggeesResponse: ListDebuggeesResponseSchema,
    ProjectRepoId: ProjectRepoIdSchema,
    RegisterDebuggeeRequest: RegisterDebuggeeRequestSchema,
    RegisterDebuggeeResponse: RegisterDebuggeeResponseSchema,
    RepoId: RepoIdSchema,
    SetBreakpointResponse: SetBreakpointResponseSchema,
    SourceContext: SourceContextSchema,
    SourceLocation: SourceLocationSchema,
    StackFrame: StackFrameSchema,
    StatusMessage: StatusMessageSchema,
    UpdateActiveBreakpointRequest: UpdateActiveBreakpointRequestSchema,
    UpdateActiveBreakpointResponse: UpdateActiveBreakpointResponseSchema,
    Variable: VariableSchema,
  })
  .post('/v2/controller/debuggees/register', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.clouddebuggerControllerDebuggeesRegisterQuery,
    body: 'RegisterDebuggeeRequest',
    response: { 200: 'RegisterDebuggeeResponse' },
    detail: {
      tags: ['controller'],
      description:
        'Registers the debuggee with the controller service. All agents attached to the same application must call this method with exactly the same request content to get back the same stable `debuggee_id`. Agents should call this method again whenever `google.rpc.Code.NOT_FOUND` is returned from any controller method. This protocol allows the controller service to disable debuggees, recover from data loss, or change the `debuggee_id` format. Agents must handle `debuggee_id` value changing upon re-registration.',
      operationId: 'clouddebugger.controller.debuggees.register',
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
    },
  })
  .get('/v2/controller/debuggees/:debuggeeId/breakpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.clouddebuggerControllerDebuggeesBreakpointsListParams,
    query: V2Model.clouddebuggerControllerDebuggeesBreakpointsListQuery,
    response: { 200: 'ListActiveBreakpointsResponse' },
    detail: {
      tags: ['controller'],
      description:
        "Returns the list of all active breakpoints for the debuggee. The breakpoint specification (`location`, `condition`, and `expressions` fields) is semantically immutable, although the field values may change. For example, an agent may update the location line number to reflect the actual line where the breakpoint was set, but this doesn't change the breakpoint semantics. This means that an agent does not need to check if a breakpoint has changed when it encounters the same breakpoint on a successive call. Moreover, an agent should remember the breakpoints that are completed until the controller removes them from the active list to avoid setting those breakpoints again.",
      operationId: 'clouddebugger.controller.debuggees.breakpoints.list',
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
    },
  })
  .put('/v2/controller/debuggees/:debuggeeId/breakpoints/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.clouddebuggerControllerDebuggeesBreakpointsUpdateParams,
    query: V2Model.clouddebuggerControllerDebuggeesBreakpointsUpdateQuery,
    body: 'UpdateActiveBreakpointRequest',
    response: { 200: 'UpdateActiveBreakpointResponse' },
    detail: {
      tags: ['controller'],
      description:
        'Updates the breakpoint state or mutable fields. The entire Breakpoint message must be sent back to the controller service. Updates to active breakpoint fields are only allowed if the new value does not change the breakpoint specification. Updates to the `location`, `condition` and `expressions` fields should not alter the breakpoint semantics. These may only make changes such as canonicalizing a value or snapping the location to the correct line of code.',
      operationId: 'clouddebugger.controller.debuggees.breakpoints.update',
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
    },
  })
  .get('/v2/debugger/debuggees', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.clouddebuggerDebuggerDebuggeesListQuery,
    response: { 200: 'ListDebuggeesResponse' },
    detail: {
      tags: ['debugger'],
      description: 'Lists all the debuggees that the user has access to.',
      operationId: 'clouddebugger.debugger.debuggees.list',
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
    },
  })
  .get('/v2/debugger/debuggees/:debuggeeId/breakpoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsListParams,
    query: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsListQuery,
    response: { 200: 'ListBreakpointsResponse' },
    detail: {
      tags: ['debugger'],
      description: 'Lists all breakpoints for the debuggee.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.list',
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
    },
  })
  .post('/v2/debugger/debuggees/:debuggeeId/breakpoints/set', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsSetParams,
    query: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsSetQuery,
    body: 'Breakpoint',
    response: { 200: 'SetBreakpointResponse' },
    detail: {
      tags: ['debugger'],
      description: 'Sets the breakpoint to the debuggee.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.set',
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
    },
  })
  .get('/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsGetParams,
    query: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsGetQuery,
    response: { 200: 'GetBreakpointResponse' },
    detail: {
      tags: ['debugger'],
      description: 'Gets breakpoint information.',
      operationId: 'clouddebugger.debugger.debuggees.breakpoints.get',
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
    },
  })
  .delete(
    '/v2/debugger/debuggees/:debuggeeId/breakpoints/:breakpointId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsDeleteParams,
      query: V2Model.clouddebuggerDebuggerDebuggeesBreakpointsDeleteQuery,
      response: { 200: 'Empty' },
      detail: {
        tags: ['debugger'],
        description: 'Deletes the breakpoint from the debuggee.',
        operationId: 'clouddebugger.debugger.debuggees.breakpoints.delete',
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
      },
    },
  )
