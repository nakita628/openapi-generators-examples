import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BreakpointSchema,
  DebuggeeSchema,
  EmptySchema,
  GetBreakpointResponseSchema,
  ListActiveBreakpointsResponseSchema,
  ListBreakpointsResponseSchema,
  ListDebuggeesResponseSchema,
  RegisterDebuggeeResponseSchema,
  SetBreakpointResponseSchema,
  SourceLocationSchema,
  StackFrameSchema,
  StatusMessageSchema,
  UpdateActiveBreakpointResponseSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ControllerDebuggeesRegister: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'debuggee?': DebuggeeSchema.describe(
          'Required. Debuggee information to register. The fields `project`, `uniquifier`, `description` and `agent_version` of the debuggee must be set.',
        ),
      }),
    )
    .output(RegisterDebuggeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ControllerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        'agentId?': 'string',
        'successOnTimeout?': 'boolean',
        'waitToken?': 'string',
      }),
    )
    .output(ListActiveBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ControllerDebuggeesDebuggeeIdBreakpointsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        id: 'string',
        'breakpoint?': BreakpointSchema.describe(
          'Required. Updated breakpoint information. The field `id` must be set. The agent must echo all Breakpoint specification fields in the update.',
        ),
      }),
    )
    .output(UpdateActiveBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggees: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'clientVersion?': 'string',
        'includeInactive?': 'boolean',
        'project?': 'string',
      }),
    )
    .output(ListDebuggeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpoints: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        'action.value?': "'CAPTURE' | 'LOG'",
        'clientVersion?': 'string',
        'includeAllUsers?': 'boolean',
        'includeInactive?': 'boolean',
        'stripResults?': 'boolean',
        'waitToken?': 'string',
      }),
    )
    .output(ListBreakpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DebuggerDebuggeesDebuggeeIdBreakpointsSet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        'canaryOption?':
          "'CANARY_OPTION_UNSPECIFIED' | 'CANARY_OPTION_TRY_ENABLE' | 'CANARY_OPTION_TRY_DISABLE'",
        'clientVersion?': 'string',
        'action?': type("'CAPTURE' | 'LOG'").describe(
          'Action that the agent should perform when the code at the breakpoint location is hit.',
        ),
        'canaryExpireTime?': type('string').describe(
          'The deadline for the breakpoint to stay in CANARY_ACTIVE state. The value is meaningless when the breakpoint is not in CANARY_ACTIVE state.',
        ),
        'condition?': type('string').describe(
          'Condition that triggers the breakpoint. The condition is a compound boolean expression composed using expressions in a programming language at the source location.',
        ),
        'createTime?': type('string').describe(
          'Time this breakpoint was created by the server in seconds resolution.',
        ),
        'evaluatedExpressions?': type(VariableSchema)
          .array()
          .describe(
            'Values of evaluated expressions at breakpoint time. The evaluated expressions appear in exactly the same order they are listed in the `expressions` field. The `name` field holds the original expression text, the `value` or `members` field holds the result of the evaluated expression. If the expression cannot be evaluated, the `status` inside the `Variable` will indicate an error and contain the error text.',
          ),
        'expressions?': type('string[]').describe(
          'List of read-only expressions to evaluate at the breakpoint location. The expressions are composed using expressions in the programming language at the source location. If the breakpoint action is `LOG`, the evaluated expressions are included in log statements.',
        ),
        'finalTime?': type('string').describe(
          'Time this breakpoint was finalized as seen by the server in seconds resolution.',
        ),
        'id?': type('string').describe(
          'Breakpoint identifier, unique in the scope of the debuggee.',
        ),
        'isFinalState?': type('boolean').describe(
          'When true, indicates that this is a final result and the breakpoint state will not change from here on.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'A set of custom breakpoint properties, populated by the agent, to be displayed to the user.',
        ),
        'location?': SourceLocationSchema.describe('Breakpoint source location.'),
        'logLevel?': type("'INFO' | 'WARNING' | 'ERROR'").describe(
          'Indicates the severity of the log. Only relevant when action is `LOG`.',
        ),
        'logMessageFormat?': type('string').describe(
          'Only relevant when action is `LOG`. Defines the message to log when the breakpoint hits. The message may include parameter placeholders `$0`, `$1`, etc. These placeholders are replaced with the evaluated value of the appropriate expression. Expressions not referenced in `log_message_format` are not logged. Example: `Message received, id = $0, count = $1` with `expressions` = `[ message.id, message.count ]`.',
        ),
        'stackFrames?': type(StackFrameSchema)
          .array()
          .describe(
            'The stack at breakpoint time, where stack_frames[0] represents the most recently entered function.',
          ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'STATE_CANARY_PENDING_AGENTS' | 'STATE_CANARY_ACTIVE' | 'STATE_ROLLING_TO_ALL' | 'STATE_IS_FINAL'",
        ).describe('The current state of the breakpoint.'),
        'status?': StatusMessageSchema.describe(
          'Breakpoint status. The status includes an error flag and a human readable message. This field is usually unset. The message can be either informational or an error message. Regardless, clients should always display the text message back to the user. Error status indicates complete failure of the breakpoint. Example (non-final state): `Still loading symbols...` Examples (final state): * `Invalid line number` referring to location * `Field f not found in class C` referring to condition',
        ),
        'userEmail?': type('string').describe(
          'E-mail address of the user that created this breakpoint',
        ),
        'variableTable?': type(VariableSchema)
          .array()
          .describe(
            'The `variable_table` exists to aid with computation, memory and network traffic optimization. It enables storing a variable once and reference it from multiple variables, including variables stored in the `variable_table` itself. For example, the same `this` object, which may appear at many levels of the stack, can have all of its data stored once in this table. The stack frame variables then would hold only a reference to it. The variable `var_table_index` field is an index into this repeated field. The stored objects are nameless and get their name from the referencing variable. The effective variable is a merge of the referencing variable and the referenced variable.',
          ),
      }),
    )
    .output(SetBreakpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        breakpointId: 'string',
        'clientVersion?': 'string',
      }),
    )
    .output(GetBreakpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DebuggerDebuggeesDebuggeeIdBreakpointsBreakpointId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        debuggeeId: 'string',
        breakpointId: 'string',
        'clientVersion?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
