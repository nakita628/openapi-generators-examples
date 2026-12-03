import { Elysia, t } from 'elysia'
import {
  AuditMetadataSchema,
  AuditRecordSchema,
  AuditRecordResponseSchemaSchema,
  ComputedShiftAssignmentSchema,
  CreateCustomShiftsRequestSchema,
  CreateEventRequestSchema,
  CreateOverridesRequestSchema,
  CreateScheduleRequestSchema,
  CursorPaginationSchema,
  CustomShiftSchema,
  EscalationPolicyReferenceSchema,
  EventSchema,
  EventAssignmentStrategySchema,
  EventResponseSchema,
  FinalScheduleSchema,
  OverrideShiftSchema,
  ReferenceSchema,
  RotationSchema,
  RotationResponseSchema,
  ScheduleResponseSchema,
  ShiftAssignmentSchema,
  ShiftMemberSchema,
  ShiftSourceSchema,
  TeamReferenceSchema,
  UpdateCustomShiftRequestSchema,
  UpdateEventRequestSchema,
  UpdateOverrideRequestSchema,
  UpdateScheduleRequestSchema,
  UserReferenceSchema,
  V3ErrorResponseSchema,
  V3ScheduleReferenceSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    AuditMetadata: AuditMetadataSchema,
    AuditRecord: AuditRecordSchema,
    AuditRecordResponseSchema: AuditRecordResponseSchemaSchema,
    ComputedShiftAssignment: ComputedShiftAssignmentSchema,
    CreateCustomShiftsRequest: CreateCustomShiftsRequestSchema,
    CreateEventRequest: CreateEventRequestSchema,
    CreateOverridesRequest: CreateOverridesRequestSchema,
    CreateScheduleRequest: CreateScheduleRequestSchema,
    CursorPagination: CursorPaginationSchema,
    CustomShift: CustomShiftSchema,
    EscalationPolicyReference: EscalationPolicyReferenceSchema,
    Event: EventSchema,
    EventAssignmentStrategy: EventAssignmentStrategySchema,
    EventResponse: EventResponseSchema,
    FinalSchedule: FinalScheduleSchema,
    OverrideShift: OverrideShiftSchema,
    Reference: ReferenceSchema,
    Rotation: RotationSchema,
    RotationResponse: RotationResponseSchema,
    ScheduleResponse: ScheduleResponseSchema,
    ShiftAssignment: ShiftAssignmentSchema,
    ShiftMember: ShiftMemberSchema,
    ShiftSource: ShiftSourceSchema,
    TeamReference: TeamReferenceSchema,
    UpdateCustomShiftRequest: UpdateCustomShiftRequestSchema,
    UpdateEventRequest: UpdateEventRequestSchema,
    UpdateOverrideRequest: UpdateOverrideRequestSchema,
    UpdateScheduleRequest: UpdateScheduleRequestSchema,
    UserReference: UserReferenceSchema,
    V3ErrorResponse: V3ErrorResponseSchema,
    V3ScheduleReference: V3ScheduleReferenceSchema,
    ZonedDateTime: ZonedDateTimeSchema,
  })
  .get('/v3/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.listSchedulesV3Query,
    response: {
      200: V3Model.listSchedulesV3Response200,
      400: 'V3ErrorResponse',
      401: V3Model.listSchedulesV3Response401,
      403: V3Model.listSchedulesV3Response403,
      500: V3Model.listSchedulesV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List schedules',
      description:
        "<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a paginated list of schedule references. Returns lightweight\nobjects without embedded rotations or events.\n\nEach result is filtered by the caller's read permission; schedules the\ncaller cannot read are silently excluded.\n",
      operationId: 'listSchedulesV3',
    },
  })
  .post('/v3/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateScheduleRequest',
    response: {
      201: 'ScheduleResponse',
      400: 'V3ErrorResponse',
      401: V3Model.createScheduleV3Response401,
      403: V3Model.createScheduleV3Response403,
      500: V3Model.createScheduleV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Create a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new on-call schedule with basic metadata. Rotations and events\nmust be added via separate API calls after creation.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted in the request body and will result in a 400 error.\n',
      operationId: 'createScheduleV3',
    },
  })
  .get('/v3/schedules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.getScheduleV3Params,
    query: V3Model.getScheduleV3Query,
    response: {
      200: 'ScheduleResponse',
      401: V3Model.getScheduleV3Response401,
      403: V3Model.getScheduleV3Response403,
      404: V3Model.getScheduleV3Response404,
      500: V3Model.getScheduleV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Get a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a schedule by ID including rotations and events. Optionally\ninclude the computed final schedule for a time range.\n\nUse `include[]=final_schedule` to get computed on-call assignments.\nUse `since` and `until` to specify the time range.\n',
      operationId: 'getScheduleV3',
    },
  })
  .put('/v3/schedules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateScheduleV3Params,
    body: 'UpdateScheduleRequest',
    response: {
      200: 'ScheduleResponse',
      400: 'V3ErrorResponse',
      401: V3Model.updateScheduleV3Response401,
      403: V3Model.updateScheduleV3Response403,
      404: V3Model.updateScheduleV3Response404,
      500: V3Model.updateScheduleV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Update a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate schedule metadata (name, description, time zone). `time_zone`\nis required; `name` and `description` are optional and keep their\ncurrent values when omitted.\n\nTo modify rotations or events, use their respective endpoints.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted and will result in a 400 error.\n',
      operationId: 'updateScheduleV3',
    },
  })
  .delete('/v3/schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteScheduleV3Params,
    response: {
      204: t.Void(),
      401: V3Model.deleteScheduleV3Response401,
      403: V3Model.deleteScheduleV3Response403,
      404: V3Model.deleteScheduleV3Response404,
      500: V3Model.deleteScheduleV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Delete a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a schedule and all associated rotations and events.\n\nIf the schedule is referenced by an active escalation policy, the\ndeletion will be rejected.\n',
      operationId: 'deleteScheduleV3',
    },
  })
  .get('/v3/schedules/:id/audit/records', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.listSchedulesAuditRecordsV3Params,
    query: V3Model.listSchedulesAuditRecordsV3Query,
    headers: V3Model.listSchedulesAuditRecordsV3Headers,
    response: {
      200: 'AuditRecordResponseSchema',
      400: V3Model.listSchedulesAuditRecordsV3Response400,
      401: V3Model.listSchedulesAuditRecordsV3Response401,
      402: V3Model.listSchedulesAuditRecordsV3Response402,
      403: V3Model.listSchedulesAuditRecordsV3Response403,
      404: V3Model.listSchedulesAuditRecordsV3Response404,
      429: V3Model.listSchedulesAuditRecordsV3Response429,
      500: V3Model.listSchedulesAuditRecordsV3Response500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List audit records for a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      operationId: 'listSchedulesAuditRecordsV3',
    },
  })
  .get('/v3/schedules/:id/custom_shifts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.listCustomShiftsParams,
    query: V3Model.listCustomShiftsQuery,
    response: {
      200: V3Model.listCustomShiftsResponse200,
      400: 'V3ErrorResponse',
      401: V3Model.listCustomShiftsResponse401,
      403: V3Model.listCustomShiftsResponse403,
      404: V3Model.listCustomShiftsResponse404,
      500: V3Model.listCustomShiftsResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve custom shifts for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every custom shift that overlaps the window.\n',
      operationId: 'listCustomShifts',
    },
  })
  .post('/v3/schedules/:id/custom_shifts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createCustomShiftsParams,
    body: 'CreateCustomShiftsRequest',
    response: {
      201: V3Model.createCustomShiftsResponse201,
      400: 'V3ErrorResponse',
      401: V3Model.createCustomShiftsResponse401,
      403: V3Model.createCustomShiftsResponse403,
      404: V3Model.createCustomShiftsResponse404,
      500: V3Model.createCustomShiftsResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Create custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more custom shifts for a schedule. Custom shifts are\nad-hoc one-off coverage periods that exist outside of rotation events.\n\nEach custom shift requires exactly one assignment.\n',
      operationId: 'createCustomShifts',
    },
  })
  .get('/v3/schedules/:id/custom_shifts/:custom_shift_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getCustomShiftParams,
    response: {
      200: V3Model.getCustomShiftResponse200,
      401: V3Model.getCustomShiftResponse401,
      403: V3Model.getCustomShiftResponse403,
      404: V3Model.getCustomShiftResponse404,
      500: V3Model.getCustomShiftResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Get a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single custom shift by ID.\n',
      operationId: 'getCustomShift',
    },
  })
  .put('/v3/schedules/:id/custom_shifts/:custom_shift_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateCustomShiftParams,
    body: 'UpdateCustomShiftRequest',
    response: {
      200: V3Model.updateCustomShiftResponse200,
      400: 'V3ErrorResponse',
      401: V3Model.updateCustomShiftResponse401,
      403: V3Model.updateCustomShiftResponse403,
      404: V3Model.updateCustomShiftResponse404,
      500: V3Model.updateCustomShiftResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Update a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing custom shift.\n\nIf the shift has already started, only `end_time` can be modified.\n',
      operationId: 'updateCustomShift',
    },
  })
  .delete('/v3/schedules/:id/custom_shifts/:custom_shift_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteCustomShiftParams,
    response: {
      204: t.Void(),
      400: 'V3ErrorResponse',
      401: V3Model.deleteCustomShiftResponse401,
      403: V3Model.deleteCustomShiftResponse403,
      404: V3Model.deleteCustomShiftResponse404,
      500: V3Model.deleteCustomShiftResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Delete a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a custom shift by ID. When the shift is not started, it deletes the shift entirely. If the shift is already started, it sets the end_time to now. It returns Bad Request when shift is already ended.\n',
      operationId: 'deleteCustomShift',
    },
  })
  .get('/v3/schedules/:id/overrides', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.listOverridesParams,
    query: V3Model.listOverridesQuery,
    response: {
      200: V3Model.listOverridesResponse200,
      400: 'V3ErrorResponse',
      401: V3Model.listOverridesResponse401,
      403: V3Model.listOverridesResponse403,
      404: V3Model.listOverridesResponse404,
      500: V3Model.listOverridesResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve overrides for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every override that overlaps the window.\n',
      operationId: 'listOverrides',
    },
  })
  .post('/v3/schedules/:id/overrides', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createOverridesParams,
    body: 'CreateOverridesRequest',
    response: {
      201: V3Model.createOverridesResponse201,
      400: 'V3ErrorResponse',
      401: V3Model.createOverridesResponse401,
      403: V3Model.createOverridesResponse403,
      404: V3Model.createOverridesResponse404,
      500: V3Model.createOverridesResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Create overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more overrides for a schedule. An override temporarily\nreplaces a scheduled on-call member with a different member for a\nspecific time period.\n\nEach override must reference either a `rotation_id` or a\n`custom_shift_id` (not both). The overriding member must belong to\nthe account.\n\n**Note:** The create response wraps the result in an `overrides` array.\nSingle-resource endpoints (get, update) wrap in `override` (singular).\n',
      operationId: 'createOverrides',
    },
  })
  .get('/v3/schedules/:id/overrides/:override_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getOverrideParams,
    response: {
      200: V3Model.getOverrideResponse200,
      401: V3Model.getOverrideResponse401,
      403: V3Model.getOverrideResponse403,
      404: V3Model.getOverrideResponse404,
      500: V3Model.getOverrideResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Get an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single override by ID.\n',
      operationId: 'getOverride',
    },
  })
  .put('/v3/schedules/:id/overrides/:override_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateOverrideParams,
    body: 'UpdateOverrideRequest',
    response: {
      200: V3Model.updateOverrideResponse200,
      400: 'V3ErrorResponse',
      401: V3Model.updateOverrideResponse401,
      403: V3Model.updateOverrideResponse403,
      404: V3Model.updateOverrideResponse404,
      500: V3Model.updateOverrideResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Update an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing override.\n\nOnce the override has started, only `end_time` can be changed.\n',
      operationId: 'updateOverride',
    },
  })
  .delete('/v3/schedules/:id/overrides/:override_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteOverrideParams,
    response: {
      204: t.Void(),
      401: V3Model.deleteOverrideResponse401,
      403: V3Model.deleteOverrideResponse403,
      404: V3Model.deleteOverrideResponse404,
      500: V3Model.deleteOverrideResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Delete an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an override by ID.\n',
      operationId: 'deleteOverride',
    },
  })
  .get('/v3/schedules/:id/rotations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.listRotationsParams,
    query: V3Model.listRotationsQuery,
    response: {
      200: V3Model.listRotationsResponse200,
      401: V3Model.listRotationsResponse401,
      403: V3Model.listRotationsResponse403,
      404: V3Model.listRotationsResponse404,
      500: V3Model.listRotationsResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List rotations',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all rotations for a schedule.\n',
      operationId: 'listRotations',
    },
  })
  .post('/v3/schedules/:id/rotations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createRotationParams,
    body: V3Model.createRotationBody,
    response: {
      201: 'RotationResponse',
      400: 'V3ErrorResponse',
      401: V3Model.createRotationResponse401,
      403: V3Model.createRotationResponse403,
      404: V3Model.createRotationResponse404,
      500: V3Model.createRotationResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Create a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new empty rotation for a schedule. After creating a rotation,\nadd events to define the on-call pattern.\n\n**Note:** Rotations have no configuration of their own — all scheduling\nlogic (recurrence, assignment strategy, members) is specified on events.\nThe request body must be empty or `{}`.\n',
      operationId: 'createRotation',
    },
  })
  .get('/v3/schedules/:id/rotations/:rotation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getRotationParams,
    response: {
      200: 'RotationResponse',
      401: V3Model.getRotationResponse401,
      403: V3Model.getRotationResponse403,
      404: V3Model.getRotationResponse404,
      500: V3Model.getRotationResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Get a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a rotation by ID including all its events.\n',
      operationId: 'getRotation',
    },
  })
  .delete('/v3/schedules/:id/rotations/:rotation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteRotationParams,
    response: {
      204: t.Void(),
      401: V3Model.deleteRotationResponse401,
      403: V3Model.deleteRotationResponse403,
      404: V3Model.deleteRotationResponse404,
      500: V3Model.deleteRotationResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Delete a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a rotation and all its events.\n\nOn deletion, past events are preserved in the audit history, the current\nactive event is truncated to the deletion time, and future events are\nremoved.\n',
      operationId: 'deleteRotation',
    },
  })
  .get('/v3/schedules/:id/rotations/:rotation_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.listEventsParams,
    query: V3Model.listEventsQuery,
    response: {
      200: V3Model.listEventsResponse200,
      401: V3Model.listEventsResponse401,
      403: V3Model.listEventsResponse403,
      404: V3Model.listEventsResponse404,
      500: V3Model.listEventsResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'List events',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all events for a rotation, ordered by start time.\n',
      operationId: 'listEvents',
    },
  })
  .post('/v3/schedules/:id/rotations/:rotation_id/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.createEventParams,
    body: 'CreateEventRequest',
    response: {
      201: 'EventResponse',
      400: 'V3ErrorResponse',
      401: V3Model.createEventResponse401,
      403: V3Model.createEventResponse403,
      404: V3Model.createEventResponse404,
      500: V3Model.createEventResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Create an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new event that defines when and how users are on-call within\na rotation.\n\n**Constraints:**\n- Maximum 5 events per rotation\n- Events within a rotation cannot overlap\n- `effective_since` must be in the future (past values are clamped to now)\n- All users referenced in `assignment_strategy.members` must exist and\n  belong to the account\n',
      operationId: 'createEvent',
    },
  })
  .get('/v3/schedules/:id/rotations/:rotation_id/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getEventParams,
    response: {
      200: 'EventResponse',
      401: V3Model.getEventResponse401,
      403: V3Model.getEventResponse403,
      404: V3Model.getEventResponse404,
      500: V3Model.getEventResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Get an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a specific event by ID.\n',
      operationId: 'getEvent',
    },
  })
  .put('/v3/schedules/:id/rotations/:rotation_id/events/:event_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.updateEventParams,
    body: 'UpdateEventRequest',
    response: {
      200: 'EventResponse',
      400: 'V3ErrorResponse',
      401: V3Model.updateEventResponse401,
      403: V3Model.updateEventResponse403,
      404: V3Model.updateEventResponse404,
      500: V3Model.updateEventResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Update an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing event.\n\n**Restrictions based on event timing:**\n- **Past events** (effective_until in the past): Cannot be modified\n- **Active events** (currently producing shifts): Can only update\n  `effective_until`\n- **Future events** (effective_since in the future): All fields can\n  be updated\n',
      operationId: 'updateEvent',
    },
  })
  .delete('/v3/schedules/:id/rotations/:rotation_id/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteEventParams,
    response: {
      204: t.Void(),
      401: V3Model.deleteEventResponse401,
      403: V3Model.deleteEventResponse403,
      404: V3Model.deleteEventResponse404,
      500: V3Model.deleteEventResponse500,
    },
    detail: {
      tags: ['Schedules_v3'],
      summary: 'Delete an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an event from a rotation.\n',
      operationId: 'deleteEvent',
    },
  })
