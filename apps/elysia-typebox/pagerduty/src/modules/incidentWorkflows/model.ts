import { t, type UnwrapSchema } from 'elysia'
import {
  CursorPaginationSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowTriggerSchema,
  PaginationSchema,
} from '../../components/schemas'

export const IncidentWorkflowsModel = {
  listIncidentWorkflowsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    'include[]': t.Optional(t.UnionEnum(['steps', 'team'], { default: undefined })),
  }),
  listIncidentWorkflowsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentWorkflowsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ incident_workflows: t.Array(IncidentWorkflowSchema) }),
  ]),
  listIncidentWorkflowsResponse400: t.Unknown(),
  listIncidentWorkflowsResponse401: t.Unknown(),
  listIncidentWorkflowsResponse402: t.Unknown(),
  listIncidentWorkflowsResponse403: t.Unknown(),
  listIncidentWorkflowsResponse429: t.Unknown(),
  postIncidentWorkflowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  postIncidentWorkflowBody: t.Object({ incident_workflow: IncidentWorkflowSchema }),
  postIncidentWorkflowResponse201: t.Object({ incident_workflow: IncidentWorkflowSchema }),
  postIncidentWorkflowResponse400: t.Unknown(),
  postIncidentWorkflowResponse401: t.Unknown(),
  postIncidentWorkflowResponse402: t.Unknown(),
  postIncidentWorkflowResponse403: t.Unknown(),
  postIncidentWorkflowResponse429: t.Unknown(),
  getIncidentWorkflowParams: t.Object({ id: t.String() }),
  getIncidentWorkflowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentWorkflowResponse201: t.Object({ incident_workflow: IncidentWorkflowSchema }),
  getIncidentWorkflowResponse400: t.Unknown(),
  getIncidentWorkflowResponse401: t.Unknown(),
  getIncidentWorkflowResponse402: t.Unknown(),
  getIncidentWorkflowResponse403: t.Unknown(),
  getIncidentWorkflowResponse404: t.Unknown(),
  getIncidentWorkflowResponse429: t.Unknown(),
  putIncidentWorkflowParams: t.Object({ id: t.String() }),
  putIncidentWorkflowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  putIncidentWorkflowBody: t.Object({ incident_workflow: IncidentWorkflowSchema }),
  putIncidentWorkflowResponse200: t.Object({ incident_workflow: IncidentWorkflowSchema }),
  putIncidentWorkflowResponse400: t.Unknown(),
  putIncidentWorkflowResponse401: t.Unknown(),
  putIncidentWorkflowResponse402: t.Unknown(),
  putIncidentWorkflowResponse403: t.Unknown(),
  putIncidentWorkflowResponse404: t.Unknown(),
  putIncidentWorkflowResponse429: t.Unknown(),
  deleteIncidentWorkflowParams: t.Object({ id: t.String() }),
  deleteIncidentWorkflowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteIncidentWorkflowResponse400: t.Unknown(),
  deleteIncidentWorkflowResponse401: t.Unknown(),
  deleteIncidentWorkflowResponse402: t.Unknown(),
  deleteIncidentWorkflowResponse403: t.Unknown(),
  deleteIncidentWorkflowResponse404: t.Unknown(),
  deleteIncidentWorkflowResponse429: t.Unknown(),
  createIncidentWorkflowInstanceParams: t.Object({ id: t.String() }),
  createIncidentWorkflowInstanceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentWorkflowInstanceBody: t.Object({
    incident_workflow_instance: t.Object({
      id: t.Optional(
        t.String({
          example: 'P3SNKQS',
          description: 'An identifier to help differentiate between workflow executions.',
        }),
      ),
      incident: t.Optional(
        t.Object({
          id: t.String({ example: 'Q1R2DLCB21K7NP' }),
          type: t.Optional(t.Literal('incident_reference')),
        }),
      ),
    }),
  }),
  createIncidentWorkflowInstanceResponse201: t.Object({
    incident_workflow_instance: IncidentWorkflowInstanceSchema,
  }),
  createIncidentWorkflowInstanceResponse400: t.Unknown(),
  createIncidentWorkflowInstanceResponse401: t.Unknown(),
  createIncidentWorkflowInstanceResponse402: t.Unknown(),
  createIncidentWorkflowInstanceResponse403: t.Unknown(),
  createIncidentWorkflowInstanceResponse404: t.Unknown(),
  createIncidentWorkflowInstanceResponse429: t.Unknown(),
  listIncidentWorkflowActionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    keyword: t.Optional(t.String({ example: 'slack' })),
  }),
  listIncidentWorkflowActionsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentWorkflowActionsResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({
      more: t.ReadonlyOptional(
        t.Boolean({
          description: 'Indicates if there are additional records to return',
          readOnly: true,
        }),
      ),
      actions: t.Optional(t.Array(IncidentWorkflowActionSchema)),
    }),
  ]),
  listIncidentWorkflowActionsResponse400: t.Unknown(),
  listIncidentWorkflowActionsResponse401: t.Unknown(),
  listIncidentWorkflowActionsResponse402: t.Unknown(),
  listIncidentWorkflowActionsResponse403: t.Unknown(),
  listIncidentWorkflowActionsResponse429: t.Unknown(),
  getIncidentWorkflowActionParams: t.Object({ id: t.String() }),
  getIncidentWorkflowActionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentWorkflowActionResponse200: t.Object({
    action: t.Optional(IncidentWorkflowActionSchema),
  }),
  getIncidentWorkflowActionResponse400: t.Unknown(),
  getIncidentWorkflowActionResponse401: t.Unknown(),
  getIncidentWorkflowActionResponse402: t.Unknown(),
  getIncidentWorkflowActionResponse403: t.Unknown(),
  getIncidentWorkflowActionResponse429: t.Unknown(),
  listIncidentWorkflowTriggersQuery: t.Object({
    workflow_id: t.Optional(t.String({ example: 'P4RG7YW' })),
    incident_id: t.Optional(t.String({ example: 'Q2LAR4ADCXC8IB' })),
    service_id: t.Optional(t.String({ example: 'P4RG7YW' })),
    trigger_type: t.Optional(
      t.UnionEnum(['manual', 'conditional', 'incident_type'], { default: undefined }),
    ),
    workflow_name_contains: t.Optional(t.String({ example: 'High Priority' })),
    is_disabled: t.Optional(t.Boolean()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'workflow_id',
          'workflow_id asc',
          'workflow_id desc',
          'workflow_name',
          'workflow_name asc',
          'workflow_name desc',
        ],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  listIncidentWorkflowTriggersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listIncidentWorkflowTriggersResponse200: t.Intersect([
    CursorPaginationSchema,
    t.Object({
      more: t.ReadonlyOptional(
        t.Boolean({
          description: 'Indicates if there are additional records to return',
          readOnly: true,
        }),
      ),
      triggers: t.Optional(t.Array(IncidentWorkflowTriggerSchema)),
    }),
  ]),
  listIncidentWorkflowTriggersResponse400: t.Unknown(),
  listIncidentWorkflowTriggersResponse401: t.Unknown(),
  listIncidentWorkflowTriggersResponse402: t.Unknown(),
  listIncidentWorkflowTriggersResponse403: t.Unknown(),
  listIncidentWorkflowTriggersResponse429: t.Unknown(),
  createIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createIncidentWorkflowTriggerBody: t.Object({
    trigger: t.Intersect([
      t.Unknown(),
      t.Object({
        type: t.Optional(t.Literal('workflow_trigger')),
        trigger_type: t.Optional(
          t.UnionEnum(['conditional', 'manual', 'incident_type'], { default: undefined }),
        ),
        condition: t.Optional(
          t.String({
            description:
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          }),
        ),
        trigger_url: t.Optional(t.String({ format: 'url' })),
        incident_types: t.Optional(
          t.Array(t.String(), {
            description:
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          }),
        ),
        workflow: t.Optional(
          t.Object(
            { id: t.Optional(t.String()) },
            { description: 'Workflow to start when this trigger is invoked' },
          ),
        ),
        services: t.Optional(
          t.Array(t.Object({ id: t.Optional(t.String()) }), {
            description:
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
          }),
        ),
        is_subscribed_to_all_services: t.Optional(
          t.Boolean({
            description: 'Indicates that the Trigger should be associated with All Services',
          }),
        ),
        permissions: t.Optional(
          t.Object(
            {
              restricted: t.Optional(
                t.Boolean({
                  description:
                    'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                }),
              ),
              team_id: t.Optional(
                t.String({
                  description:
                    'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                }),
              ),
            },
            {
              description:
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            },
          ),
        ),
        is_disabled: t.Optional(
          t.Boolean({
            description:
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
            deprecated: true,
          }),
        ),
      }),
    ]),
  }),
  createIncidentWorkflowTriggerResponse201: t.Object({ trigger: IncidentWorkflowTriggerSchema }),
  createIncidentWorkflowTriggerResponse400: t.Unknown(),
  createIncidentWorkflowTriggerResponse401: t.Unknown(),
  createIncidentWorkflowTriggerResponse402: t.Unknown(),
  createIncidentWorkflowTriggerResponse403: t.Unknown(),
  createIncidentWorkflowTriggerResponse404: t.Unknown(),
  createIncidentWorkflowTriggerResponse429: t.Unknown(),
  getIncidentWorkflowTriggerParams: t.Object({ trigger_id: t.String() }),
  getIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getIncidentWorkflowTriggerResponse200: t.Object({
    trigger: t.Optional(IncidentWorkflowTriggerSchema),
  }),
  getIncidentWorkflowTriggerResponse400: t.Unknown(),
  getIncidentWorkflowTriggerResponse401: t.Unknown(),
  getIncidentWorkflowTriggerResponse402: t.Unknown(),
  getIncidentWorkflowTriggerResponse403: t.Unknown(),
  getIncidentWorkflowTriggerResponse429: t.Unknown(),
  updateIncidentWorkflowTriggerParams: t.Object({ trigger_id: t.String() }),
  updateIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateIncidentWorkflowTriggerBody: t.Object({
    trigger: t.Intersect([
      t.Unknown(),
      t.Object({
        type: t.Optional(t.Literal('workflow_trigger')),
        trigger_type_name: t.ReadonlyOptional(
          t.String({ description: 'Human readable name for the trigger type', readOnly: true }),
        ),
        condition: t.Optional(
          t.String({
            description:
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
          }),
        ),
        services: t.Optional(
          t.Array(t.Object({ id: t.Optional(t.String()) }), {
            description:
              'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
          }),
        ),
        is_subscribed_to_all_services: t.Optional(
          t.Boolean({
            description: 'Indicates that the Trigger should be associated with All Services',
          }),
        ),
        permissions: t.Optional(
          t.Object(
            {
              restricted: t.Optional(
                t.Boolean({
                  description:
                    'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                }),
              ),
              team_id: t.Optional(
                t.String({
                  description:
                    'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                }),
              ),
            },
            {
              description:
                'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            },
          ),
        ),
        is_disabled: t.Optional(
          t.Boolean({
            description:
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
            deprecated: true,
          }),
        ),
        incident_types: t.Optional(
          t.Array(t.String(), {
            description:
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
          }),
        ),
      }),
    ]),
  }),
  updateIncidentWorkflowTriggerResponse200: t.Object({ trigger: IncidentWorkflowTriggerSchema }),
  updateIncidentWorkflowTriggerResponse400: t.Unknown(),
  updateIncidentWorkflowTriggerResponse401: t.Unknown(),
  updateIncidentWorkflowTriggerResponse402: t.Unknown(),
  updateIncidentWorkflowTriggerResponse403: t.Unknown(),
  updateIncidentWorkflowTriggerResponse404: t.Unknown(),
  updateIncidentWorkflowTriggerResponse429: t.Unknown(),
  deleteIncidentWorkflowTriggerParams: t.Object({ trigger_id: t.String() }),
  deleteIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteIncidentWorkflowTriggerResponse400: t.Unknown(),
  deleteIncidentWorkflowTriggerResponse401: t.Unknown(),
  deleteIncidentWorkflowTriggerResponse402: t.Unknown(),
  deleteIncidentWorkflowTriggerResponse403: t.Unknown(),
  deleteIncidentWorkflowTriggerResponse404: t.Unknown(),
  deleteIncidentWorkflowTriggerResponse429: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerParams: t.Object({ trigger_id: t.String() }),
  associateServiceToIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  associateServiceToIncidentWorkflowTriggerBody: t.Object({
    service: t.Object({ id: t.Optional(t.String()) }),
  }),
  associateServiceToIncidentWorkflowTriggerResponse201: t.Object({
    trigger: IncidentWorkflowTriggerSchema,
  }),
  associateServiceToIncidentWorkflowTriggerResponse400: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerResponse401: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerResponse402: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerResponse403: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerResponse404: t.Unknown(),
  associateServiceToIncidentWorkflowTriggerResponse429: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerParams: t.Object({
    trigger_id: t.String(),
    service_id: t.String(),
  }),
  deleteServiceFromIncidentWorkflowTriggerHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteServiceFromIncidentWorkflowTriggerResponse201: t.Object({
    trigger: IncidentWorkflowTriggerSchema,
  }),
  deleteServiceFromIncidentWorkflowTriggerResponse400: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerResponse401: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerResponse402: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerResponse403: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerResponse404: t.Unknown(),
  deleteServiceFromIncidentWorkflowTriggerResponse429: t.Unknown(),
} as const

export type IncidentWorkflowsModel = {
  [k in keyof typeof IncidentWorkflowsModel]: UnwrapSchema<(typeof IncidentWorkflowsModel)[k]>
}
