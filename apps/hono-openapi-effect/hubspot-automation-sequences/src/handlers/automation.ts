import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
  PublicCreateSequenceResponseSchema,
  PublicSequenceEnrollmentLiteResponseSchema,
  PublicSequenceEnrollmentRequestSchema,
  PublicSequenceEnrollmentResponseSchema,
  PublicSequencePerformanceResponseSchema,
  PublicSequenceRequestSchema,
  PublicSequenceResponseSchema,
  PublicSequenceResponseV2Schema,
  ErrorResponse,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/sequences/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'List sequences',
      description:
        'Retrieve a list of sequences for a specified user in your HubSpot account. This endpoint allows you to filter sequences by user ID and optionally paginate through results using a cursor. It is useful for managing and reviewing sequences associated with a particular user. ',
      operationId: 'get-/automation/sequences/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/enrollments',
    describeRoute({
      tags: ['Enrollment'],
      summary: 'Enroll a contact',
      description:
        'Enroll a contact into a sequence using the specified sequence ID. This operation requires the user ID to be provided as a query parameter. The request body must include the contact ID, sender email, and sequence ID. This endpoint is useful for automating the enrollment of contacts into predefined sequences for streamlined communication and follow-up processes.',
      operationId: 'post-/automation/sequences/2026-09/enrollments',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSequenceEnrollmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/enrollments/contact/:contactId',
    describeRoute({
      tags: ['Enrollment'],
      summary: 'Retrieve enrollment details',
      description:
        "Retrieve the sequence enrollment details for a specific contact in your HubSpot account. This endpoint provides information about the sequence a contact is enrolled in, including enrollment dates and the sequence's name and ID.",
      operationId: 'get-/automation/sequences/2026-09/enrollments/contact/{contactId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSequenceEnrollmentResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ contactId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/enrollments',
    describeRoute({
      tags: ['Enrollment'],
      summary: 'Enroll Service Account',
      description:
        'Enroll a service account into a sequence using the specified enrollment details. This endpoint is useful for automating the process of adding service accounts to sequences, which can help streamline workflows and ensure consistent engagement strategies. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'post-/automation/sequences/2026-09/serviceaccounts/enrollments',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PublicSequenceEnrollmentLiteResponseSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicSequenceEnrollmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    describeRoute({
      tags: ['Basic'],
      summary: 'List sequences',
      description:
        'Retrieve a list of sequences available in the service account. This endpoint supports pagination and allows filtering by sequence name. It is useful for obtaining an overview of sequences for management or reporting purposes. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'get-/automation/sequences/2026-09/serviceaccounts/sequences',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CollectionResponseWithTotalPublicSequenceLiteResponseSchema,
                ),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/sequences/2026-09/serviceaccounts/sequences',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create sequence',
      description:
        "Create a new sequence in your HubSpot account using the specified settings and steps. This endpoint allows you to define the sequence's properties, such as its name, settings, steps, and dependencies, to automate processes effectively. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'post-/automation/sequences/2026-09/serviceaccounts/sequences',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCreateSequenceResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicSequenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve sequence',
      description:
        "Retrieve details of a specific sequence in your HubSpot account using the sequence ID. This endpoint provides comprehensive information about the sequence, including its settings, steps, and dependencies. It is useful for obtaining sequence configurations and understanding the sequence's structure and components. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'get-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update sequence',
      description:
        'Update an existing sequence in your HubSpot account using its unique identifier. This endpoint allows you to modify the sequence settings, steps, and dependencies. Ensure that the sequenceId provided in the path is valid and corresponds to the sequence you wish to update. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'put-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSequenceResponseV2Schema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSequenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete sequence',
      description:
        'Delete a specific sequence in your HubSpot account using its unique identifier. This operation will remove the sequence and can optionally override active enrollments if specified. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.',
      operationId: 'delete-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overrideActiveEnrollment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/serviceaccounts/sequences/:sequenceId/performance',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve performance',
      description:
        "Retrieve the performance metrics of a specific sequence in your HubSpot account. This endpoint provides detailed insights into the sequence's effectiveness, including metrics such as opened, clicked, and replied rates. It is useful for analyzing the success of your sequences over time. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId:
        'get-/automation/sequences/2026-09/serviceaccounts/sequences/{sequenceId}/performance',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSequencePerformanceResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timelineInterval: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('WEEK')),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/sequences/2026-09/:sequenceId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve sequence',
      description:
        "Retrieve details of a specific sequence in your HubSpot account using its unique identifier. This endpoint requires specifying the sequence ID and the user ID associated with the sequence. It is useful for accessing detailed information about a sequence's configuration and status. Please note: the scopes for this endpoint requires user-level access and will not work for existing apps with portal-level access.",
      operationId: 'get-/automation/sequences/2026-09/{sequenceId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSequenceResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sequenceId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
