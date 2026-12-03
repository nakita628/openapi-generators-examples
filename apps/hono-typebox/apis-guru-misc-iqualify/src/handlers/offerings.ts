import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AssessmentSchema,
  AssessmentGroupRequiredSchema,
  ChannelSchema,
  ChannelRequiredSchema,
  OfferingSchema,
  OfferingRequiredSchema,
  OfferingUserSchema,
} from '../components'

export const offeringsHandler = new Hono()
  .get('/offerings', (c) => { throw new Error('Not implemented') })
  .post('/offerings', tbValidator('json', OfferingRequiredSchema), (c) => { throw new Error('Not implemented') })
  .get('/offerings/current', (c) => { throw new Error('Not implemented') })
  .get('/offerings/future', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/info/:textPattern',
    tbValidator('param', Type.Object({ textPattern: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/past', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/summary',
    tbValidator(
      'query',
      Type.Object({
        $top: Type.Optional(Type.String({ default: '50' })),
        $orderby: Type.Optional(Type.String()),
        $filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator('json', OfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pulseType: Type.Optional(
          Type.Union([
            Type.Literal('submit_text'),
            Type.Literal('MCQ'),
            Type.Literal('spatial_triangular'),
            Type.Literal('spatial_planar'),
            Type.Literal('spatial_linear'),
          ]),
        ),
        responseTime: Type.Optional(
          Type.Union([Type.String({ minLength: 1 }), Type.Array(Type.String())]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    tbValidator('param', Type.Object({ offeringId: Type.String(), pulseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    tbValidator('param', Type.Object({ offeringId: Type.String(), assessmentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        userEmail: Type.String({ format: 'email' }),
        assessmentId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    tbValidator('param', Type.Object({ offeringId: Type.String(), assessmentId: Type.String() })),
    tbValidator('json', AssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        assessmentId: Type.String(),
        documentId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        assessmentId: Type.String(),
        userEmail: Type.String({ format: 'email' }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { dueDate: Type.Optional(Type.String({ format: 'date-time' })) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/badges',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator('json', ChannelRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    tbValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ email: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    tbValidator('param', Type.Object({ offeringId: Type.String(), channelId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ email: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator('json', AssessmentGroupRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        groupId: Type.String({ pattern: '^[0-9a-fA-F]{24}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        groupId: Type.String({ pattern: '^[0-9a-fA-F]{24}$' }),
      }),
    ),
    tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        groupId: Type.String({ pattern: '^[0-9a-fA-F]{24}$' }),
        userEmail: Type.String({ format: 'email' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator('query', Type.Object({ days: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ category: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ level: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { tags: Type.Optional(Type.Array(Type.String())) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ topic: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        facilitators: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'true' }),
        ),
        learners: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'true' }),
        ),
        markers: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'true' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users',
    tbValidator('param', Type.Object({ offeringId: Type.String() })),
    tbValidator('json', Type.Array(OfferingUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    tbValidator('param', Type.Object({ offeringId: Type.String(), markerEmail: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    tbValidator('param', Type.Object({ offeringId: Type.String(), markerEmail: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    tbValidator('param', Type.Object({ offeringId: Type.String(), markerEmail: Type.String() })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    tbValidator(
      'param',
      Type.Object({ offeringId: Type.String(), userEmail: Type.String({ format: 'email' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    tbValidator(
      'param',
      Type.Object({
        offeringId: Type.String(),
        userEmail: Type.String({ format: 'email' }),
        assessmentId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    tbValidator(
      'param',
      Type.Object({ offeringId: Type.String(), userEmail: Type.String({ format: 'email' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    tbValidator(
      'param',
      Type.Object({ offeringId: Type.String(), userEmail: Type.String({ format: 'email' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
