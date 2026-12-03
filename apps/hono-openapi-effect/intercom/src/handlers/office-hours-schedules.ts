import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OfficeHoursScheduleSchema,
  OfficeHoursScheduleListSchema,
  CreateOfficeHoursScheduleRequestSchema,
  UpdateOfficeHoursScheduleRequestSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursExceptionListSchema,
  CreateOfficeHoursExceptionRequestSchema,
  UpdateOfficeHoursExceptionRequestSchema,
  ErrorSchema,
  IntercomVersionSchema,
  UnauthorizedResponse,
} from '../components'

export const officeHoursSchedulesHandler = new Hono()
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    describeRoute({
      summary: 'Retrieve an office hours exception',
      tags: ['Office Hours'],
      operationId: 'getOfficeHoursException',
      description: 'You can fetch the details of a single office hours exception.',
      responses: {
        '200': {
          description: 'Office hours exception found',
          content: {
            'application/json': {
              examples: {
                'Office hours exception found': {
                  value: {
                    type: 'office_hours_exception',
                    id: '456',
                    office_hours_schedule_id: '123',
                    exception_date: '2026-12-25',
                    exception_type: 'closed',
                    name: 'Christmas Day',
                    time_intervals: null,
                    recurring_annually: true,
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule or exception not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
                'Office hours exception not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f58c31d2-a33c-41e2-ad14-d2c7e907f5fd',
                    errors: [
                      {
                        code: 'office_hours_exception_not_found',
                        message: 'Office hours exception not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    describeRoute({
      summary: 'Update an office hours exception',
      tags: ['Office Hours'],
      operationId: 'updateOfficeHoursException',
      description: 'You can update an existing office hours exception.',
      responses: {
        '200': {
          description: 'Office hours exception updated',
          content: {
            'application/json': {
              examples: {
                'Office hours exception updated': {
                  value: {
                    type: 'office_hours_exception',
                    id: '456',
                    office_hours_schedule_id: '123',
                    exception_date: '2026-12-25',
                    exception_type: 'custom_hours',
                    name: 'Christmas Day (reduced hours)',
                    time_intervals: [{ start_minute: 540, end_minute: 780, day_of_week: 4 }],
                    recurring_annually: true,
                    created_at: 1717200000,
                    updated_at: 1717203600,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: '3b886172-7c30-49c4-adcd-64c4da2cc22c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :day_of_week',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule or exception not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
                'Office hours exception not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f58c31d2-a33c-41e2-ad14-d2c7e907f5fd',
                    errors: [
                      {
                        code: 'office_hours_exception_not_found',
                        message: 'Office hours exception not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              examples: {
                'Intervals on a closed exception': {
                  value: {
                    type: 'error.list',
                    request_id: 'f14c2e4e-484b-4960-af3a-46636c3ad153',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'time_intervals must not be provided for a closed exception',
                      },
                    ],
                  },
                },
                'Interval off the 15-minute grid': {
                  value: {
                    type: 'error.list',
                    request_id: 'cca3b23b-1fb4-444d-a793-1099086544ff',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'time_intervals start_minute and end_minute must be integers on a 15-minute boundary',
                      },
                    ],
                  },
                },
                'Invalid exception_type': {
                  value: {
                    type: 'error.list',
                    request_id: 'b9c61923-b499-4ac3-a5ac-5b5b9d7a7d45',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "Exception type must be 'closed' or 'custom_hours'",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOfficeHoursExceptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions/:id',
    describeRoute({
      summary: 'Delete an office hours exception',
      tags: ['Office Hours'],
      operationId: 'deleteOfficeHoursException',
      description: 'You can delete a single office hours exception.',
      responses: {
        '200': {
          description: 'Office hours exception deleted',
          content: {
            'application/json': {
              examples: {
                'Office hours exception deleted': {
                  value: { id: '456', object: 'office_hours_exception', deleted: true },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['456'] })),
                    object: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['office_hours_exception'] }),
                    ),
                    deleted: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule or exception not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
                'Office hours exception not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f58c31d2-a33c-41e2-ad14-d2c7e907f5fd',
                    errors: [
                      {
                        code: 'office_hours_exception_not_found',
                        message: 'Office hours exception not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ office_hours_schedule_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    describeRoute({
      summary: 'List all office hours exceptions',
      tags: ['Office Hours'],
      operationId: 'listOfficeHoursExceptions',
      description:
        'You can fetch a list of all exceptions for an office hours schedule, ordered by date with the earliest first.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'office_hours_exception.list',
                    data: [
                      {
                        type: 'office_hours_exception',
                        id: '457',
                        office_hours_schedule_id: '123',
                        exception_date: '2026-12-24',
                        exception_type: 'custom_hours',
                        name: 'Christmas Eve',
                        time_intervals: [{ start_minute: 540, end_minute: 780, day_of_week: 3 }],
                        recurring_annually: true,
                        created_at: 1717200000,
                        updated_at: 1717200000,
                      },
                      {
                        type: 'office_hours_exception',
                        id: '456',
                        office_hours_schedule_id: '123',
                        exception_date: '2026-12-25',
                        exception_type: 'closed',
                        name: 'Christmas Day',
                        time_intervals: null,
                        recurring_annually: true,
                        created_at: 1717200000,
                        updated_at: 1717200000,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursExceptionListSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules/:office_hours_schedule_id/office_hours_exceptions',
    describeRoute({
      summary: 'Create an office hours exception',
      tags: ['Office Hours'],
      operationId: 'createOfficeHoursException',
      description:
        'You can create an exception for an office hours schedule. Use `closed` to mark the day closed (omit `time_intervals`) or `custom_hours` to supply replacement intervals.',
      responses: {
        '201': {
          description: 'Office hours exception created',
          content: {
            'application/json': {
              examples: {
                'Office hours exception created': {
                  value: {
                    type: 'office_hours_exception',
                    id: '458',
                    office_hours_schedule_id: '123',
                    exception_date: '2026-12-25',
                    exception_type: 'closed',
                    name: 'Christmas Day',
                    time_intervals: null,
                    recurring_annually: true,
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursExceptionSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: 'e6180ccb-38df-4f47-aa82-97eb5c6c1482',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :day_of_week',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              examples: {
                'Missing exception_type': {
                  value: {
                    type: 'error.list',
                    request_id: '6f68d983-3afb-4ddc-a5fc-0181f07a0da0',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'exception_type is required when creating an exception',
                      },
                    ],
                  },
                },
                'Intervals on a closed exception': {
                  value: {
                    type: 'error.list',
                    request_id: 'f14c2e4e-484b-4960-af3a-46636c3ad153',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'time_intervals must not be provided for a closed exception',
                      },
                    ],
                  },
                },
                'Missing time_intervals': {
                  value: {
                    type: 'error.list',
                    request_id: 'aa205b58-370f-4ddd-adc1-82381d9555e8',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Time intervals are required for custom hours exceptions',
                      },
                    ],
                  },
                },
                'Duplicate date': {
                  value: {
                    type: 'error.list',
                    request_id: '72a58e2b-58f7-4af2-ad85-1922f1a26479',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'An exception already exists for this date',
                      },
                    ],
                  },
                },
                'Interval off the 15-minute grid': {
                  value: {
                    type: 'error.list',
                    request_id: 'cca3b23b-1fb4-444d-a793-1099086544ff',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'time_intervals start_minute and end_minute must be integers on a 15-minute boundary',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ office_hours_schedule_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOfficeHoursExceptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules/:id',
    describeRoute({
      summary: 'Retrieve an office hours schedule',
      tags: ['Office Hours'],
      operationId: 'getOfficeHoursSchedule',
      description: 'You can fetch the details of a single office hours schedule.',
      responses: {
        '200': {
          description: 'Office hours schedule found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule found': {
                  value: {
                    type: 'office_hours_schedule',
                    id: '123',
                    name: 'Standard Support Hours',
                    time_zone_name: 'America/New_York',
                    time_intervals: [{ start_minute: 540, end_minute: 1020, day_of_week: 0 }],
                    twenty_four_seven: false,
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/office_hours_schedules/:id',
    describeRoute({
      summary: 'Update an office hours schedule',
      tags: ['Office Hours'],
      operationId: 'updateOfficeHoursSchedule',
      description: 'You can update an existing office hours schedule.',
      responses: {
        '200': {
          description: 'Office hours schedule updated',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule updated': {
                  value: {
                    type: 'office_hours_schedule',
                    id: '123',
                    name: 'Extended Support Hours',
                    time_zone_name: 'America/New_York',
                    time_intervals: [{ start_minute: 480, end_minute: 1080, day_of_week: 0 }],
                    twenty_four_seven: false,
                    created_at: 1717200000,
                    updated_at: 1717203600,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: '8a13f337-edee-4f90-adaa-52dd58dfd63c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :day_of_week',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              examples: {
                'Duplicate name': {
                  value: {
                    type: 'error.list',
                    request_id: 'e7bfd750-7e4b-44c0-a711-e8ab09e0b897',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'A schedule already exists with this name',
                      },
                    ],
                  },
                },
                'Interval off the 15-minute grid': {
                  value: {
                    type: 'error.list',
                    request_id: '36146ba3-853f-482c-a9b2-435c6848a0c2',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'time_intervals start_minute and end_minute must be integers on a 15-minute boundary',
                      },
                    ],
                  },
                },
                'Invalid time zone': {
                  value: {
                    type: 'error.list',
                    request_id: 'b46c814a-bafd-4ad4-a84f-416f753c9096',
                    errors: [{ code: 'parameter_invalid', message: 'Time zone is invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOfficeHoursScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/office_hours_schedules/:id',
    describeRoute({
      summary: 'Delete an office hours schedule',
      tags: ['Office Hours'],
      operationId: 'deleteOfficeHoursSchedule',
      description:
        "You can delete a single office hours schedule. The workspace's default schedule can't be deleted.\n",
      responses: {
        '200': {
          description: 'Office hours schedule deleted',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule deleted': {
                  value: { id: '123', object: 'office_hours_schedule', deleted: true },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
                    object: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['office_hours_schedule'] }),
                    ),
                    deleted: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': {
          description: 'Office hours schedule not found',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule not found': {
                  value: {
                    type: 'error.list',
                    request_id: '01664eba-f831-4abf-a194-acf282811d5d',
                    errors: [
                      {
                        code: 'office_hours_schedule_not_found',
                        message: 'Office hours schedule not found',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              examples: {
                'Default schedule': {
                  value: {
                    type: 'error.list',
                    request_id: '1c24c1c0-009f-44f8-ab8f-35f607ef0a83',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Cannot delete the default office hours.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/office_hours_schedules',
    describeRoute({
      summary: 'List all office hours schedules',
      tags: ['Office Hours'],
      operationId: 'listOfficeHoursSchedules',
      description: 'You can fetch a list of all office hours schedules for the workspace.',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              examples: {
                'Successful response': {
                  value: {
                    type: 'office_hours_schedule.list',
                    data: [
                      {
                        type: 'office_hours_schedule',
                        id: '123',
                        name: 'Standard Support Hours',
                        time_zone_name: 'America/New_York',
                        time_intervals: [
                          { start_minute: 540, end_minute: 1020, day_of_week: 0 },
                          { start_minute: 1980, end_minute: 2460, day_of_week: 1 },
                        ],
                        twenty_four_seven: false,
                        created_at: 1717200000,
                        updated_at: 1717200000,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursScheduleListSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/office_hours_schedules',
    describeRoute({
      summary: 'Create an office hours schedule',
      tags: ['Office Hours'],
      operationId: 'createOfficeHoursSchedule',
      description: 'You can create a new office hours schedule for the workspace.',
      responses: {
        '201': {
          description: 'Office hours schedule created',
          content: {
            'application/json': {
              examples: {
                'Office hours schedule created': {
                  value: {
                    type: 'office_hours_schedule',
                    id: '125',
                    name: 'Standard Support Hours',
                    time_zone_name: 'America/New_York',
                    time_intervals: [{ start_minute: 540, end_minute: 1020, day_of_week: 0 }],
                    twenty_four_seven: false,
                    created_at: 1717200000,
                    updated_at: 1717200000,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(OfficeHoursScheduleSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Unknown field': {
                  value: {
                    type: 'error.list',
                    request_id: '5c7edb8e-8f11-4cfc-a8b8-d2f0f80d432e',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'found unpermitted parameter: :day_of_week',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              examples: {
                'Missing time_intervals': {
                  value: {
                    type: 'error.list',
                    request_id: '074541fe-2ac8-45f6-a367-263b43483ef9',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message: 'time_intervals is required when creating a new schedule',
                      },
                    ],
                  },
                },
                'Duplicate name': {
                  value: {
                    type: 'error.list',
                    request_id: 'e7bfd750-7e4b-44c0-a711-e8ab09e0b897',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'A schedule already exists with this name',
                      },
                    ],
                  },
                },
                'Interval off the 15-minute grid': {
                  value: {
                    type: 'error.list',
                    request_id: '36146ba3-853f-482c-a9b2-435c6848a0c2',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'time_intervals start_minute and end_minute must be integers on a 15-minute boundary',
                      },
                    ],
                  },
                },
                'Invalid time zone': {
                  value: {
                    type: 'error.list',
                    request_id: 'b46c814a-bafd-4ad4-a84f-416f753c9096',
                    errors: [{ code: 'parameter_invalid', message: 'Time zone is invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOfficeHoursScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
