import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseWithTotalExternalLinkMetadataSchema,
  ExternalBookingInfoSchema,
  ExternalCalendarMeetingEventCreateRequestSchema,
  ExternalCalenderMeetingEventResponseSchema,
  ExternalLinkAvailabilityAndBusyTimesSchema,
  ExternalMeetingBookingSchema,
  ExternalMeetingBookingResponseSchema,
  ErrorResponse,
} from '../components'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create meeting',
      description:
        'Create a new calendar meeting event in your HubSpot account. This endpoint allows you to specify details such as the meeting title, start and end times, and associated users. The organizerUserId is required to identify the meeting organizer.',
      operationId: 'post-/scheduler/2026-09/meetings/calendar',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExternalCalenderMeetingEventResponseSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.meetings.write'] },
        { oauth2: ['crm.schemas.meetings.write'] },
      ],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizerUserId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExternalCalendarMeetingEventCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Meeting Links',
      description:
        'Retrieve a list of meeting links available in the HubSpot account. This endpoint allows filtering by various criteria such as meeting name, organizer user ID, and meeting type. It supports pagination to navigate through large sets of results.',
      operationId: 'get-/scheduler/2026-09/meetings/meeting-links',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponseWithTotalExternalLinkMetadataSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['scheduler.meetings.meeting-link.read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          organizerUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scheduler/2026-09/meetings/meeting-links/book',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Book Meeting',
      description:
        "Book a meeting using a specified meeting link. This endpoint allows you to create a meeting by providing necessary details such as duration, email, and start time. It is useful for scheduling meetings programmatically through HubSpot's API.",
      operationId: 'post-/scheduler/2026-09/meetings/meeting-links/book',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalMeetingBookingResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.tickets.write'] },
        { oauth2: ['crm.objects.commercepayments.write'] },
        { oauth2: ['crm.objects.goals.write'] },
        { oauth2: ['crm.objects.line_items.write'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.products.write'] },
        { oauth2: ['crm.objects.projects.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.objects.projects.sensitive.write'] },
        { oauth2: ['crm.objects.services.write'] },
        { oauth2: ['crm.objects.deals.sensitive.write.v2'] },
        { oauth2: ['tickets.highly_sensitive.v2'] },
        { oauth2: ['crm.objects.listings.write'] },
        { oauth2: ['crm.objects.appointments.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.write'] },
        { oauth2: ['crm.objects.courses.write'] },
        { oauth2: ['crm.objects.appointments.write'] },
        { oauth2: ['tickets.sensitive.v2'] },
        { oauth2: ['crm.objects.deals.write'] },
        { oauth2: ['crm.objects.projects.highly_sensitive.write'] },
        { oauth2: ['crm.objects.companies.sensitive.write.v2'] },
        { oauth2: ['crm.objects.companies.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.deals.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.meetings.write'] },
        { oauth2: ['crm.schemas.meetings.write'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(ExternalMeetingBookingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/:slug',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve availability',
      description:
        'Retrieve the availability and busy times for a specific meeting link. This endpoint is useful for checking available slots for booking meetings based on the provided slug. It requires specifying the timezone and optionally allows adjusting the month view with an offset.',
      operationId: 'get-/scheduler/2026-09/meetings/meeting-links/book/availability-page/{slug}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ExternalLinkAvailabilityAndBusyTimesSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['scheduler.meetings.meeting-link.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          monthOffset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve booking info',
      description:
        'Retrieve detailed booking information for a specific meeting link using its slug. This endpoint provides insights into the availability and settings associated with the meeting link. It is useful for understanding the booking context and ensuring that the correct timezone is applied.',
      operationId: 'get-/scheduler/2026-09/meetings/meeting-links/book/{slug}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalBookingInfoSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['scheduler.meetings.meeting-link.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
