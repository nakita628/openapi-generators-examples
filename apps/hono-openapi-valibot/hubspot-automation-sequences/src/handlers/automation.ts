import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(CollectionResponseWithTotalPublicSequenceLiteResponseSchema),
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
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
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
              schema: resolver(PublicSequenceEnrollmentLiteResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('query', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    validator('json', PublicSequenceEnrollmentRequestSchema),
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
              schema: resolver(PublicSequenceEnrollmentResponseSchema),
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
      v.object({ contactId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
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
              schema: resolver(PublicSequenceEnrollmentLiteResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', PublicSequenceEnrollmentRequestSchema),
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
              schema: resolver(CollectionResponseWithTotalPublicSequenceLiteResponseSchema),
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
              schema: resolver(PublicCreateSequenceResponseSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator('json', PublicSequenceRequestSchema),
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
            'application/json': { schema: resolver(PublicSequenceResponseV2Schema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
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
            'application/json': { schema: resolver(PublicSequenceResponseV2Schema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('json', PublicSequenceRequestSchema),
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
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          overrideActiveEnrollment: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean', examples: [null] }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.metadata({ examples: [null] }),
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
              schema: resolver(PublicSequencePerformanceResponseSchema),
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
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator(
      'query',
      v.object({
        timelineInterval: v.pipe(v.optional(v.string(), 'WEEK'), v.metadata({ examples: [null] })),
      }),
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
            'application/json': { schema: resolver(PublicSequenceResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [],
    }),
    validator(
      'param',
      v.object({ sequenceId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    validator('query', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
