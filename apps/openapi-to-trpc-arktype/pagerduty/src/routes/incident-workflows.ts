import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CursorPaginationSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowTriggerSchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const incidentWorkflowsRouter = t.router({
  getIncidentWorkflows: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
        'include[]?': "'steps' | 'team'",
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ incident_workflows: type(IncidentWorkflowSchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflows: t.procedure
    .input(type({ incident_workflow: IncidentWorkflowSchema }))
    .output(type({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ incident_workflow: IncidentWorkflowSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsId: t.procedure
    .input(type({ id: 'string', incident_workflow: IncidentWorkflowSchema }))
    .output(type({ incident_workflow: IncidentWorkflowSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIncidentWorkflowsIdInstances: t.procedure
    .input(
      type({
        id: 'string',
        incident_workflow_instance: type({
          'id?': type('string').describe(
            'An identifier to help differentiate between workflow executions.',
          ),
          'incident?': type({ id: 'string', 'type?': "'incident_reference'" }),
        }),
      }),
    )
    .output(type({ incident_workflow_instance: IncidentWorkflowInstanceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActions: t.procedure
    .input(type({ 'limit?': 'number.integer', 'cursor?': 'string', 'keyword?': 'string' }))
    .output(
      type(CursorPaginationSchema).and(
        type({
          'more?': type('boolean').describe('Indicates if there are additional records to return'),
          'actions?': type(IncidentWorkflowActionSchema).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsActionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'action?': IncidentWorkflowActionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggers: t.procedure
    .input(
      type({
        'workflow_id?': 'string',
        'incident_id?': 'string',
        'service_id?': 'string',
        'trigger_type?': "'manual' | 'conditional' | 'incident_type'",
        'workflow_name_contains?': 'string',
        'is_disabled?': 'boolean',
        'sort_by?':
          "'workflow_id' | 'workflow_id asc' | 'workflow_id desc' | 'workflow_name' | 'workflow_name asc' | 'workflow_name desc'",
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          'more?': type('boolean').describe('Indicates if there are additional records to return'),
          'triggers?': type(IncidentWorkflowTriggerSchema).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentWorkflowsTriggers: t.procedure
    .input(
      type({
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type?': "'conditional' | 'manual' | 'incident_type'",
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'trigger_url?': 'string.url',
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
            'workflow?': type({ 'id?': 'string' }).describe(
              'Workflow to start when this trigger is invoked',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
            ),
          }),
        ),
      }),
    )
    .output(type({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentWorkflowsTriggersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'trigger?': IncidentWorkflowTriggerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentWorkflowsTriggersId: t.procedure
    .input(
      type({
        id: 'string',
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type_name?': type('string').describe(
              'Human readable name for the trigger type',
            ),
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
            ),
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
          }),
        ),
      }),
    )
    .output(type({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIncidentWorkflowsTriggersIdServices: t.procedure
    .input(type({ id: 'string', service: type({ 'id?': 'string' }) }))
    .output(type({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId: t.procedure
    .input(type({ trigger_id: 'string', service_id: 'string' }))
    .output(type({ trigger: IncidentWorkflowTriggerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
