import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/offerings', sValidator('json', OfferingRequiredSchema), (c) => { throw new Error('Not implemented') })
  .get('/offerings/current', (c) => { throw new Error('Not implemented') })
  .get('/offerings/future', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/info/:textPattern',
    sValidator('param', z.object({ textPattern: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/past', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/summary',
    sValidator(
      'query',
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', OfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator(
      'query',
      z.object({
        pulseType: z
          .enum(['submit_text', 'MCQ', 'spatial_triangular', 'spatial_planar', 'spatial_linear'])
          .exactOptional(),
        responseTime: z
          .union([
            z.string().min(1),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    sValidator('param', z.object({ offeringId: z.string(), pulseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    sValidator('param', z.object({ offeringId: z.string(), assessmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    sValidator('param', z.object({ offeringId: z.string(), assessmentId: z.string() })),
    sValidator('json', AssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), assessmentId: z.string(), documentId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), assessmentId: z.string(), userEmail: z.email() }),
    ),
    sValidator(
      'json',
      z.strictObject({ dueDate: z.iso.datetime({ offset: true }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/badges',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', ChannelRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    sValidator('json', z.strictObject({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', z.object({ offeringId: z.string(), channelId: z.string() })),
    sValidator('json', z.strictObject({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups',
    sValidator('param', z.object({ offeringId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', AssessmentGroupRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }),
    ),
    sValidator('json', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    sValidator(
      'param',
      z.object({
        offeringId: z.string(),
        groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
        userEmail: z.email(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('query', z.object({ days: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', z.strictObject({ category: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', z.strictObject({ level: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', z.strictObject({ tags: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', z.strictObject({ topic: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator(
      'query',
      z.object({
        facilitators: z.enum(['true', 'false']).default('true').exactOptional(),
        learners: z.enum(['true', 'false']).default('true').exactOptional(),
        markers: z.enum(['true', 'false']).default('true').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users',
    sValidator('param', z.object({ offeringId: z.string() })),
    sValidator('json', z.array(OfferingUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', z.object({ offeringId: z.string(), markerEmail: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', z.object({ offeringId: z.string(), markerEmail: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', z.object({ offeringId: z.string(), markerEmail: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    sValidator('param', z.object({ offeringId: z.string(), userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    sValidator(
      'param',
      z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    sValidator('param', z.object({ offeringId: z.string(), userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    sValidator('param', z.object({ offeringId: z.string(), userEmail: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
