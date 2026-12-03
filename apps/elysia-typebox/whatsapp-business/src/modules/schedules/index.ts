import { Elysia } from 'elysia'
import {
  CursorPagingSchema,
  DayOfWeekSchema,
  GraphAPIErrorSchema,
  RecurrencePatternSchema,
  ScheduleCreateRequestSchema,
  ScheduleCreateResponseSchema,
  WhatsAppBusinessAccountScheduleSchema,
  WhatsAppBusinessAccountSchedulesConnectionSchema,
  WhatsAppScheduleStatusSchema,
  WhatsAppScheduleTypeSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    CursorPaging: CursorPagingSchema,
    DayOfWeek: DayOfWeekSchema,
    GraphAPIError: GraphAPIErrorSchema,
    RecurrencePattern: RecurrencePatternSchema,
    ScheduleCreateRequest: ScheduleCreateRequestSchema,
    ScheduleCreateResponse: ScheduleCreateResponseSchema,
    WhatsAppBusinessAccountSchedule: WhatsAppBusinessAccountScheduleSchema,
    WhatsAppBusinessAccountSchedulesConnection: WhatsAppBusinessAccountSchedulesConnectionSchema,
    WhatsAppScheduleStatus: WhatsAppScheduleStatusSchema,
    WhatsAppScheduleType: WhatsAppScheduleTypeSchema,
  })
  .get('/:Version/:WABA-ID/schedules', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.getWhatsAppBusinessAccountSchedulesParams,
    query: SchedulesModel.getWhatsAppBusinessAccountSchedulesQuery,
    headers: SchedulesModel.getWhatsAppBusinessAccountSchedulesHeaders,
    response: {
      200: 'WhatsAppBusinessAccountSchedulesConnection',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Schedule Management'],
      summary: 'Get WhatsApp Business Account Schedules',
      description:
        'Retrieve all schedules associated with a WhatsApp Business Account, including their\nconfiguration, status, and execution details.\n\n**Use Cases:**\n- List all schedules in a WhatsApp Business Account\n- Monitor schedule status and performance\n- Check schedule configuration and timing details\n- Retrieve schedule execution history and metrics\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include status, schedule_type, and is_active.\n\n**Sorting:**\nResults can be sorted by created_time or updated_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nSchedule data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getWhatsAppBusinessAccountSchedules',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:WABA-ID/schedules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SchedulesModel.createWhatsAppBusinessAccountScheduleParams,
    headers: SchedulesModel.createWhatsAppBusinessAccountScheduleHeaders,
    body: 'ScheduleCreateRequest',
    response: {
      200: 'ScheduleCreateResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      409: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Schedule Management'],
      summary: 'Create WhatsApp Business Account Schedule',
      description:
        'Create a new schedule configuration within a WhatsApp Business Account. This endpoint\nallows businesses to set up automated scheduling for various operations such as business hours,\nautomated responses, and maintenance windows.\n\n**Use Cases:**\n- Create business hours schedules for automated responses\n- Set up maintenance windows for system operations\n- Configure automated message campaigns with timing\n- Establish recurring schedule patterns for business operations\n\n**Prerequisites:**\n- WhatsApp Business Account must have scheduling feature enabled\n- Appropriate permissions for schedule management\n- Valid timezone and time format specifications\n- Business must meet WhatsApp Business API requirements\n\n**Process Flow:**\n1. Submit schedule configuration with timing and recurrence details\n2. System validates schedule parameters and conflicts\n3. Schedule is created and activated based on is_active flag\n4. Monitor schedule status through GET endpoint\n\n**Rate Limiting:**\nSchedule creation is subject to rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Validation:**\n- Start time must be before end time\n- Timezone must be valid IANA timezone identifier\n- Days of week must be valid if specified\n- Recurrence pattern must be consistent with schedule type\n',
      operationId: 'createWhatsAppBusinessAccountSchedule',
      security: [{ bearerAuth: [] }],
    },
  })
