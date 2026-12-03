import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditRecordResponseSchemaSchema,
  V3ScheduleReferenceSchema,
  CreateScheduleRequestSchema,
  UpdateScheduleRequestSchema,
  ScheduleResponseSchema,
  RotationSchema,
  RotationResponseSchema,
  EventSchema,
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  EventResponseSchema,
  CustomShiftSchema,
  CreateCustomShiftsRequestSchema,
  UpdateCustomShiftRequestSchema,
  OverrideShiftSchema,
  CreateOverridesRequestSchema,
  UpdateOverrideRequestSchema,
  BadRequestResponse,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v3Handler = new Hono()
  .get(
    '/v3/schedules',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'List schedules',
      description:
        "<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a paginated list of schedule references. Returns lightweight\nobjects without embedded rotations or events.\n\nEach result is filtered by the caller's read permission; schedules the\ncaller cannot read are silently excluded.\n",
      operationId: 'listSchedulesV3',
      responses: {
        '200': {
          description: 'Schedules retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    schedules: Type.Array(V3ScheduleReferenceSchema),
                    limit: Type.Optional(Type.Integer({ examples: [100] })),
                    offset: Type.Optional(Type.Integer({ examples: [0] })),
                    more: Type.Optional(
                      Type.Boolean({
                        description: 'Whether additional results exist beyond this page',
                        examples: [false],
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    schedules: [
                      {
                        id: 'PS1A2B3C',
                        type: 'schedule_v3_reference',
                        summary: 'Engineering On-Call',
                        self: 'https://api.pagerduty.com/v3/schedules/PS1A2B3C',
                        html_url: 'https://subdomain.pagerduty.com/schedules/PS1A2B3C',
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          total: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          user_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Create a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new on-call schedule with basic metadata. Rotations and events\nmust be added via separate API calls after creation.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted in the request body and will result in a 400 error.\n',
      operationId: 'createScheduleV3',
      responses: {
        '201': {
          description: 'Schedule created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScheduleResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CreateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Get a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a schedule by ID including rotations and events. Optionally\ninclude the computed final schedule for a time range.\n\nUse `include[]=final_schedule` to get computed on-call assignments.\nUse `since` and `until` to specify the time range.\n',
      operationId: 'getScheduleV3',
      responses: {
        '200': {
          description: 'Schedule retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleResponseSchema)),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    schedule: {
                      id: 'PS1A2B3C',
                      type: 'schedule_v3',
                      name: 'Engineering On-Call',
                      time_zone: 'America/New_York',
                      self: 'https://api.pagerduty.com/v3/schedules/PS1A2B3C',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
          time_zone: Type.Optional(Type.String()),
          overflow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'include[]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('final_schedule'), Type.Literal('users')])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Update a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate schedule metadata (name, description, time zone). `time_zone`\nis required; `name` and `description` are optional and keep their\ncurrent values when omitted.\n\nTo modify rotations or events, use their respective endpoints.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted and will result in a 400 error.\n',
      operationId: 'updateScheduleV3',
      responses: {
        '200': {
          description: 'Schedule updated successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScheduleResponseSchema)),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    schedule: {
                      id: 'PS1A2B3C',
                      type: 'schedule_v3',
                      name: 'Updated Schedule',
                      time_zone: 'America/Los_Angeles',
                      self: 'https://api.pagerduty.com/v3/schedules/PS1A2B3C',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Delete a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a schedule and all associated rotations and events.\n\nIf the schedule is referenced by an active escalation policy, the\ndeletion will be rejected.\n',
      operationId: 'deleteScheduleV3',
      responses: {
        '204': { description: 'Schedule deleted successfully' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/audit/records',
    describeRoute({
      tags: ['Schedules_v3'],
      operationId: 'listSchedulesAuditRecordsV3',
      summary: 'List audit records for a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      responses: {
        '200': {
          description: 'Records matching the query criteria.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditRecordResponseSchemaSchema)),
              examples: { response: { $ref: '#/components/examples/AuditRecordScheduleResponse' } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          since: Type.Optional(Type.String({ format: 'date-time' })),
          until: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'List custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve custom shifts for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every custom shift that overlaps the window.\n',
      operationId: 'listCustomShifts',
      responses: {
        '200': {
          description: 'Custom shifts retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ custom_shifts: Type.Array(CustomShiftSchema) })),
              ),
              examples: { response: { summary: 'Example response', value: { custom_shifts: [] } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.String({ format: 'date-time' }),
          until: Type.String({ format: 'date-time' }),
          time_zone: Type.Optional(Type.String()),
          overflow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Create custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more custom shifts for a schedule. Custom shifts are\nad-hoc one-off coverage periods that exist outside of rotation events.\n\nEach custom shift requires exactly one assignment.\n',
      operationId: 'createCustomShifts',
      responses: {
        '201': {
          description: 'Custom shifts created successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ custom_shifts: Type.Array(CustomShiftSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateCustomShiftsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Get a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single custom shift by ID.\n',
      operationId: 'getCustomShift',
      responses: {
        '200': {
          description: 'Custom shift retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ custom_shift: CustomShiftSchema })),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    custom_shift: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'custom_shift',
                      start_time: '2025-03-15T09:00:00Z',
                      end_time: '2025-03-15T17:00:00Z',
                      assignments: [
                        {
                          id: 'AGOQEAQOOJ3UDGC22OGLXLIRY4',
                          member: { type: 'user_member', user_id: 'PNFNM8M' },
                          type: 'shift_assignment',
                        },
                      ],
                      self: 'https://api.pagerduty.com/v3/schedules/PI7DH85/custom_shifts/ABCDE12345FGHIJ67890KLMNO',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Update a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing custom shift.\n\nIf the shift has already started, only `end_time` can be modified.\n',
      operationId: 'updateCustomShift',
      responses: {
        '200': {
          description: 'Custom shift updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ custom_shift: CustomShiftSchema })),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    custom_shift: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'custom_shift',
                      start_time: '2025-03-15T10:00:00Z',
                      end_time: '2025-03-15T18:00:00Z',
                      assignments: [
                        {
                          id: 'AGOQEAQOOJ3UDGC22OGLXLIRY4',
                          member: { type: 'user_member', user_id: 'PNFNM8M' },
                          type: 'shift_assignment',
                        },
                      ],
                      self: 'https://api.pagerduty.com/v3/schedules/PI7DH85/custom_shifts/ABCDE12345FGHIJ67890KLMNO',
                      html_url: 'https://subdomain.pagerduty.com/schedules/PI7DH85',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateCustomShiftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Delete a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a custom shift by ID. When the shift is not started, it deletes the shift entirely. If the shift is already started, it sets the end_time to now. It returns Bad Request when shift is already ended.\n',
      operationId: 'deleteCustomShift',
      responses: {
        '204': { description: 'Custom shift deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'List overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve overrides for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every override that overlaps the window.\n',
      operationId: 'listOverrides',
      responses: {
        '200': {
          description: 'Overrides retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ overrides: Type.Array(OverrideShiftSchema) })),
              ),
              examples: { response: { summary: 'Example response', value: { overrides: [] } } },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.String({ format: 'date-time' }),
          until: Type.String({ format: 'date-time' }),
          time_zone: Type.Optional(Type.String()),
          overflow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/overrides',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Create overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more overrides for a schedule. An override temporarily\nreplaces a scheduled on-call member with a different member for a\nspecific time period.\n\nEach override must reference either a `rotation_id` or a\n`custom_shift_id` (not both). The overriding member must belong to\nthe account.\n\n**Note:** The create response wraps the result in an `overrides` array.\nSingle-resource endpoints (get, update) wrap in `override` (singular).\n',
      operationId: 'createOverrides',
      responses: {
        '201': {
          description: 'Overrides created successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ overrides: Type.Array(OverrideShiftSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateOverridesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Get an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single override by ID.\n',
      operationId: 'getOverride',
      responses: {
        '200': {
          description: 'Override retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ override: OverrideShiftSchema }))),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    override: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'override_shift',
                      start_time: '2025-03-15T09:00:00Z',
                      end_time: '2025-03-15T17:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), override_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Update an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing override.\n\nOnce the override has started, only `end_time` can be changed.\n',
      operationId: 'updateOverride',
      responses: {
        '200': {
          description: 'Override updated successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ override: OverrideShiftSchema }))),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    override: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'override_shift',
                      start_time: '2025-03-15T10:00:00Z',
                      end_time: '2025-03-15T18:00:00Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), override_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateOverrideRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Delete an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an override by ID.\n',
      operationId: 'deleteOverride',
      responses: {
        '204': { description: 'Override deleted successfully' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), override_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'List rotations',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all rotations for a schedule.\n',
      operationId: 'listRotations',
      responses: {
        '200': {
          description: 'Rotations retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    rotations: Type.Array(RotationSchema),
                    limit: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    more: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    rotations: [{ id: 'ABCDE12345FGHIJ67890KLMNO', type: 'rotation' }],
                    limit: 25,
                    offset: 0,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Create a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new empty rotation for a schedule. After creating a rotation,\nadd events to define the on-call pattern.\n\n**Note:** Rotations have no configuration of their own — all scheduling\nlogic (recurrence, assignment strategy, members) is specified on events.\nThe request body must be empty or `{}`.\n',
      operationId: 'createRotation',
      responses: {
        '201': {
          description: 'Rotation created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RotationResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          { description: 'Empty body — rotations carry no configuration at creation time' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Get a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a rotation by ID including all its events.\n',
      operationId: 'getRotation',
      responses: {
        '200': {
          description: 'Rotation retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RotationResponseSchema)),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    rotation: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'rotation',
                      schedule: { id: 'PS1A2B3C', type: 'schedule_v3_reference' },
                      events: [],
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Delete a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a rotation and all its events.\n\nOn deletion, past events are preserved in the audit history, the current\nactive event is truncated to the deletion time, and future events are\nremoved.\n',
      operationId: 'deleteRotation',
      responses: {
        '204': { description: 'Rotation deleted successfully' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'List events',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all events for a rotation, ordered by start time.\n',
      operationId: 'listEvents',
      responses: {
        '200': {
          description: 'Events retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    events: Type.Array(EventSchema),
                    limit: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    more: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Example response',
                  value: { events: [], limit: 25, offset: 0, more: false },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Create an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new event that defines when and how users are on-call within\na rotation.\n\n**Constraints:**\n- Maximum 5 events per rotation\n- Events within a rotation cannot overlap\n- `effective_since` must be in the future (past values are clamped to now)\n- All users referenced in `assignment_strategy.members` must exist and\n  belong to the account\n',
      operationId: 'createEvent',
      responses: {
        '201': {
          description: 'Event created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Get an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a specific event by ID.\n',
      operationId: 'getEvent',
      responses: {
        '200': {
          description: 'Event retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventResponseSchema)),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    event: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'event',
                      name: 'Weekly On-Call',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Update an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing event.\n\n**Restrictions based on event timing:**\n- **Past events** (effective_until in the past): Cannot be modified\n- **Active events** (currently producing shifts): Can only update\n  `effective_until`\n- **Future events** (effective_since in the future): All fields can\n  be updated\n',
      operationId: 'updateEvent',
      responses: {
        '200': {
          description: 'Event updated successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventResponseSchema)),
              examples: {
                response: {
                  summary: 'Example response',
                  value: {
                    event: {
                      id: 'ABCDE12345FGHIJ67890KLMNO',
                      type: 'event',
                      name: 'Updated Weekly On-Call',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    describeRoute({
      tags: ['Schedules_v3'],
      summary: 'Delete an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an event from a rotation.\n',
      operationId: 'deleteEvent',
      responses: {
        '204': { description: 'Event deleted successfully' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
