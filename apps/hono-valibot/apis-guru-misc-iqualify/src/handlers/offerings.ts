import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ textPattern: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/past', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/summary',
    sValidator(
      'query',
      v.object({
        $top: v.optional(v.string(), '50'),
        $orderby: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', OfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pulseType: v.picklist([
            'submit_text',
            'MCQ',
            'spatial_triangular',
            'spatial_planar',
            'spatial_linear',
          ]),
          responseTime: v.union([
            v.pipe(v.string(), v.minCodePoints(1)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    sValidator('param', v.object({ offeringId: v.string(), pulseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    sValidator('param', v.object({ offeringId: v.string(), assessmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        userEmail: v.pipe(v.string(), v.email()),
        assessmentId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    sValidator('param', v.object({ offeringId: v.string(), assessmentId: v.string() })),
    sValidator('json', AssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    sValidator(
      'param',
      v.object({ offeringId: v.string(), assessmentId: v.string(), documentId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        assessmentId: v.string(),
        userEmail: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          dueDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/badges',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', ChannelRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', v.object({ offeringId: v.string(), channelId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups',
    sValidator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', AssessmentGroupRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
      }),
    ),
    sValidator('json', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
        userEmail: v.pipe(v.string(), v.email()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('query', v.partial(v.object({ days: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ category: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ level: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ tags: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ topic: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator(
      'query',
      v.object({
        facilitators: v.optional(v.picklist(['true', 'false']), 'true'),
        learners: v.optional(v.picklist(['true', 'false']), 'true'),
        markers: v.optional(v.picklist(['true', 'false']), 'true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users',
    sValidator('param', v.object({ offeringId: v.string() })),
    sValidator('json', v.array(OfferingUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', v.object({ offeringId: v.string(), markerEmail: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', v.object({ offeringId: v.string(), markerEmail: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', v.object({ offeringId: v.string(), markerEmail: v.string() })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    sValidator(
      'param',
      v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    sValidator(
      'param',
      v.object({
        offeringId: v.string(),
        userEmail: v.pipe(v.string(), v.email()),
        assessmentId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    sValidator(
      'param',
      v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    sValidator(
      'param',
      v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
