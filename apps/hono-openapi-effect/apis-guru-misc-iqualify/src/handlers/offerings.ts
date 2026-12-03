import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActivityAttemptOpenResponseSchema,
  AssessmentSchema,
  AssessmentGroupRequiredSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  AwardedResponseSchema,
  BadgeSchema,
  ChannelSchema,
  ChannelRequiredSchema,
  ChannelResponseSchema,
  CommentSchema,
  ErrorSchema,
  LearnerProgressResponseSchema,
  OfferingSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserResponseSchema,
  HttpPostSchema,
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

export const offeringsHandler = new Hono()
  .get(
    '/offerings',
    describeRoute({
      description: 'Responds with all offerings for your organisation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: 'all offerings (current, past and future ones)',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find current, past and future offerings',
      tags: ['Offerings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings',
    describeRoute({
      description: 'Creates a new offering.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                IncompatibleParametersError: {
                  $ref: '#/components/examples/IncompatibleParametersError',
                },
                InvalidContentError: { $ref: '#/components/examples/InvalidContentError' },
                MissingInfoError: { $ref: '#/components/examples/MissingInfoError' },
                OfferingIncompatibleDatesError: {
                  $ref: '#/components/examples/OfferingIncompatibleDatesError',
                },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Create offering',
      tags: ['Offerings'],
    }),
    validator('json', Schema.toStandardSchemaV1(OfferingRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/current',
    describeRoute({
      description: 'Responds with active offerings for your organisation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: 'current offerings',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find active offerings',
      tags: ['Offerings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/future',
    describeRoute({
      description:
        "Responds with scheduled offerings for your organisation. Scheduled offerings have a start date after today's date (inclusive).",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: 'future offerings',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find scheduled offerings',
      tags: ['Offerings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/info/:textPattern',
    describeRoute({
      description: 'Find offerings where info field matches the specified text pattern.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema))),
            },
          },
          description: 'Offerings',
        },
        '400': {
          content: {
            'application/json': {
              examples: { TextPatternError: { $ref: '#/components/examples/TextPatternError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find offerings where info field matches the specified textPattern',
      tags: ['Offerings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ textPattern: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/past',
    describeRoute({
      description: 'Responds with past offerings for your organisation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingMetadataResponseSchema)),
              ),
            },
          },
          description: 'past offerings',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find past offerings',
      tags: ['Offerings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/summary',
    describeRoute({
      description: 'Responds with a summary of all offerings for your organisation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioActivationsSchema))),
            },
          },
          description: 'all offerings.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
                SchemaQueryError: { $ref: '#/components/examples/SchemaQueryError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Offerings summary',
      tags: ['Offerings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          $orderby: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId',
    describeRoute({
      description: 'Responds with an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find offering by ID',
      tags: ['Offerings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId',
    describeRoute({
      description: 'Updates the offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                IncompatibleParametersError: {
                  $ref: '#/components/examples/IncompatibleParametersError',
                },
                MissingInfoError: { $ref: '#/components/examples/MissingInfoError' },
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                OfferingIncompatibleDatesError: {
                  $ref: '#/components/examples/OfferingIncompatibleDatesError',
                },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update offering',
      tags: ['Offerings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OfferingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    describeRoute({
      description: 'Responds with the activities in a specific offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingActivitiesResponseSchema)),
              ),
            },
          },
          description: "offering's learners",
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find offering's activities",
      tags: ['Assessment management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    describeRoute({
      description:
        'Responds with all learner activity attempts for open response activities in an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ActivityAttemptOpenResponseSchema)),
              ),
            },
          },
          description: 'Offering activity attempt open responses',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find open response activity attempts',
      tags: ['Assessment data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    describeRoute({
      description:
        'Responds with a list of comments made in any posts in a specified channel, within an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CommentSchema))),
            },
          },
          description: 'Successful response',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find comments',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    describeRoute({
      description: 'Responds with a list of posts made in a specified channel, within an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(HttpPostSchema))),
            },
          },
          description: 'Successful response',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find posts',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    describeRoute({
      description:
        'Responds with a list of replies to comments in any posts in a specified channel, within an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CommentSchema))),
            },
          },
          description: 'Successful response',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find replies',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    describeRoute({
      description: 'Responds with all learner progress in the offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LearnerProgressResponseSchema)),
              ),
            },
          },
          description: 'Learners progress',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find learner progress in a specified offering',
      tags: ['Learner activity'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    describeRoute({
      description:
        'Responds with all learner assessment marks in an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)),
              ),
            },
          },
          description: 'Assignments marks',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find assessment marks',
      tags: ['Assessment data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    describeRoute({
      description: 'Responds with all learner quiz marks in an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(QuizMarkResponseSchema))),
            },
          },
          description: 'Quizzes marks',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find quiz marks',
      tags: ['Assessment data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    describeRoute({
      description:
        'Responds with the IDs of all pulses that learners have responded to in a specified offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: "Pulses' ids",
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find all pulse IDs in the specified offering',
      tags: ['Pulses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    describeRoute({
      description: "Responds with pulse's responses in an offering matching the offeringId.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema))),
            },
          },
          description: "All pulses' responses",
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find pulses by offeringId',
      tags: ['Pulses'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pulseType: Schema.optionalKey(
            Schema.Literals([
              'submit_text',
              'MCQ',
              'spatial_triangular',
              'spatial_planar',
              'spatial_linear',
            ]),
          ),
          responseTime: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    describeRoute({
      description:
        "Responds with pulse's responses, matching the pulseId, in an offering matching the offeringId.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PulseResponseSchema))),
            },
          },
          description: 'Pulse data matching pulseId',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find pulses by offeringId and pulseId',
      tags: ['Pulses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, pulseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    describeRoute({
      description: 'Responds with all shared social notes in a specified offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SocialNotesResponseSchema))),
            },
          },
          description: 'Offering social notes',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find shared social notes in an offering',
      tags: ['Learner activity'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    describeRoute({
      description:
        'Responds with all learner assessment submissions and marks, if any, in an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssignmentMarkResponseSchema)),
              ),
            },
          },
          description: 'Assignments submissions',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find submissions to assessments, including marks if any',
      tags: ['Assessment data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    describeRoute({
      description:
        'Responds with all learner assessment submissions and marks, if any, in a specified open response assessment.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)),
              ),
            },
          },
          description: 'Responds with assignment submissions for the specified assignment.',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find submissions to a specified open response assessment, including marks if any',
      tags: ['Assessment data'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    describeRoute({
      description:
        "Responds with the learner's assessment submission and any marks for the submission.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubmissionMarkResponseSchema)),
              ),
            },
          },
          description:
            "Responds with the learner's assessment submission and any marks for the submission.",
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find a learner's submission to a specified assessment, including marks if any",
      tags: ['Assessment data'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          assessmentId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    describeRoute({
      description: 'Responds with user reactions to units in a specified offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UnitReactionsAnalyticsResponseSchema)),
              ),
            },
          },
          description: 'Unit Reactions',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find unit reactions',
      tags: ['Learner activity'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    describeRoute({
      description: 'Responds with all assessments in an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssessmentResponseSchema))),
            },
          },
          description: "offering's assessments",
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find offering's assessments",
      tags: ['Assessment management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    describeRoute({
      description: 'Updates the assessment details for a specified assessment in an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssessmentResponseSchema)),
            },
          },
          description: 'assessment successfully updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update assessment details',
      tags: ['Assessment management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssessmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    describeRoute({
      description:
        'Removes the assessment document file for a specified assessment in an offering.',
      responses: {
        '204': { description: 'assessment document successfully removed' },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Remove assessment document',
      tags: ['Assessment management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          assessmentId: Schema.String,
          documentId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    describeRoute({
      description:
        "Updates the due dates for a learner's quiz attempt specified by the assessmentId.",
      responses: {
        '204': { description: 'Successfully updated assessment due date.' },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidParameterError: { $ref: '#/components/examples/InvalidParameterError' },
                ObjectInvalidPropertyError: {
                  $ref: '#/components/examples/ObjectInvalidPropertyError',
                },
                SchemaFormatError: { $ref: '#/components/examples/SchemaFormatError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Update the due dates for a learner's quiz attempt",
      tags: ['Assessment management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          assessmentId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            dueDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['dueDate'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/badges',
    describeRoute({
      description: 'Responds with the badge for an offering matching the offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadgeSchema)) },
          },
          description: 'badges',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find offering badges',
      tags: ['Badges'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    describeRoute({
      description: 'Responds with a list of channels in an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelResponseSchema))),
            },
          },
          description: 'Succesful response',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find channels',
      tags: ['Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    describeRoute({
      description: 'Adds new channel to the specified offering.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelResponseSchema)),
            },
          },
          description: 'channel successfully added',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add channel',
      tags: ['Channels'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ChannelRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    describeRoute({
      description: 'Updates a channel in an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelResponseSchema)),
            },
          },
          description: 'channel successfully updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    describeRoute({
      description: 'Finds all learners in a specified group channel.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelResponseSchema)),
            },
          },
          description: 'channel data',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidGroupChannelError: {
                  $ref: '#/components/examples/InvalidGroupChannelError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find learners in a group channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    describeRoute({
      description: 'Adds a learner to a specified group channel.',
      responses: {
        '204': { description: 'Learner successfully added to the channel.' },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidGroupChannelError: {
                  $ref: '#/components/examples/InvalidGroupChannelError',
                },
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
                UserNotInOfferingError: { $ref: '#/components/examples/UserNotInOfferingError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add learners to a group channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ email: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    describeRoute({
      description: 'Removes a learner from the specified group channel.',
      responses: {
        '204': { description: 'Learner successfully removed from the channel.' },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidGroupChannelError: {
                  $ref: '#/components/examples/InvalidGroupChannelError',
                },
                UserNotInOfferingError: { $ref: '#/components/examples/UserNotInOfferingError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Remove learners from a group channel',
      tags: ['Channels'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ email: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups',
    describeRoute({
      description: 'Responds with a list of assessment groups in an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssessmentGroupResponseSchema)),
              ),
            },
          },
          description: 'Succesful response',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find assessment groups',
      tags: ['Assessment groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    describeRoute({
      description: 'Creates a new assessment group in an offering.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssessmentGroupResponseSchema)),
            },
          },
          description: 'assessment group successfully added',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add an assessment group',
      tags: ['Assessment groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AssessmentGroupRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    describeRoute({
      description: 'Responds with a list of learners in a specified assessment group.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserResponseSchema))),
            },
          },
          description: 'Succesful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaMinLengthError: { $ref: '#/components/examples/SchemaMinLengthError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find learners in an assessment group',
      tags: ['Assessment groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    describeRoute({
      description: 'Adds a learner into the specified assessment group.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'Succesful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add a learner to an assessment group',
      tags: ['Assessment groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    describeRoute({
      description: 'Removes a learner from the specified assessment group.',
      responses: {
        '204': { description: 'user successfully removed from the assessment group' },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Remove a learner from an assessment group',
      tags: ['Assessment groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    describeRoute({
      description:
        'Responds with learners who have one or more assessments due x days before the due date, with each assessment that is due, where x = the number of days specified in the request. The default is 3 days.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AssessmentPendingSubmissionSchema)),
              ),
            },
          },
          description: "offering's learners",
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary:
        'Find learners with assessments pending x days before due date within the specified offeringId',
      tags: ['Assessment management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ days: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    describeRoute({
      description: 'Updates the offering category metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update offering category metadata',
      tags: ['Offering metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['category'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    describeRoute({
      description: 'Updates the offering level metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update offering level metadata',
      tags: ['Offering metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ level: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['level'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    describeRoute({
      description: 'Updates the offering tags metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update offering tags metadata',
      tags: ['Offering metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    describeRoute({
      description: 'Updates the offering topic metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OfferingMetadataResponseSchema)),
            },
          },
          description: 'offering updated',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Update offering topic metadata',
      tags: ['Offering metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ topic: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['topic'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users',
    describeRoute({
      description:
        'Responds with a list of users in the offering (facilitators, learners and markers.).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OfferingUserResponseSchema))),
            },
          },
          description: "offering's users",
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                SchemaAllowedValuesError: {
                  $ref: '#/components/examples/SchemaAllowedValuesError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find offering's users",
      tags: ['Offering learners'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facilitators: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
          learners: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
          markers: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users',
    describeRoute({
      description: 'Adds one or more users to the offering.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OfferingUserAddResponseSchema)),
              ),
            },
          },
          description: 'user successfully added to the offering',
        },
        '207': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.Union([OfferingUserAddResponseSchema, ErrorSchema])),
                ),
              ),
            },
          },
          description: 'Partially successful response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
                ObjectExistsError: { $ref: '#/components/examples/ObjectExistsError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaRequiredError: { $ref: '#/components/examples/SchemaRequiredError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Adds user to the offering',
      tags: ['Offering learners'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    describeRoute({
      description: 'Responds with all learners marked by the specified coach.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema))),
            },
          },
          description: 'learners marked by the marker',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find Learners marked by a coach',
      tags: ['Offering learners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    describeRoute({
      description: 'Adds an array of learners to be marked by the specified coach.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema))),
            },
          },
          description: 'learners marked by the marker',
        },
        '400': {
          content: {
            'application/json': {
              examples: { ObjectIsNotError: { $ref: '#/components/examples/ObjectIsNotError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add learners to be marked by a coach',
      tags: ['Offering learners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    describeRoute({
      description: "Removes an array of learners from coach's marking list.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema))),
            },
          },
          description: 'learners marked by the marker',
        },
        '400': {
          content: {
            'application/json': {
              examples: { ObjectIsNotError: { $ref: '#/components/examples/ObjectIsNotError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Remove learners from coach's marking list",
      tags: ['Offering learners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    describeRoute({
      description: 'Removes a user from the offering.',
      responses: {
        '204': { description: 'user successfully removed from the offering' },
        '400': {
          content: {
            'application/json': {
              examples: {
                ApiValidationError: { $ref: '#/components/examples/ApiValidationError' },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
                SchemaTypeError: { $ref: '#/components/examples/SchemaTypeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Removes user from the offering',
      tags: ['Offering learners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    describeRoute({
      description: "Resets the user's submitted assessment to a draft state.",
      responses: {
        '204': { description: "User's assessment successfully moved to draft state." },
        '400': {
          content: {
            'application/json': {
              examples: {
                AssessmentNotSubmittedError: {
                  $ref: '#/components/examples/AssessmentNotSubmittedError',
                },
                ObjectInvalidPropertyError: {
                  $ref: '#/components/examples/ObjectInvalidPropertyError',
                },
                SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Reset user's assessment to draft state",
      tags: ['Assessment management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          assessmentId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    describeRoute({
      description: 'Awards a badge to a user in the offering.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AwardedResponseSchema)),
            },
          },
          description: 'Awarded badge response',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                MissingInfoError: { $ref: '#/components/examples/MissingInfoError' },
                UserNotInOfferingError: { $ref: '#/components/examples/UserNotInOfferingError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Award badge',
      tags: ['Badges'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    describeRoute({
      description:
        'Responds with open response assessment submissions by a learner in an offering.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssignmentsSchema))),
            },
          },
          description: 'user open response submission and mark details',
        },
        '400': {
          content: {
            'application/json': {
              examples: { SchemaEmailError: { $ref: '#/components/examples/SchemaEmailError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: "Find learner's open response assessment submissions",
      tags: ['Assessment management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          userEmail: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
