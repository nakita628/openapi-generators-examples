import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ textPattern: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/past', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/summary',
    sValidator('query', type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/:offeringId', sValidator('param', type({ offeringId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/offerings/:offeringId',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', OfferingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator(
      'query',
      type({
        'pulseType?':
          "'submit_text' | 'MCQ' | 'spatial_triangular' | 'spatial_planar' | 'spatial_linear'",
        'responseTime?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/:pulseId/responses',
    sValidator('param', type({ offeringId: 'string', pulseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    sValidator('param', type({ offeringId: 'string', assessmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    sValidator(
      'param',
      type({ offeringId: 'string', userEmail: 'string.email', assessmentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/unit-reactions',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    sValidator('param', type({ offeringId: 'string', assessmentId: 'string' })),
    sValidator('json', AssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    sValidator(
      'param',
      type({ offeringId: 'string', assessmentId: 'string', documentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId/:userEmail',
    sValidator(
      'param',
      type({ offeringId: 'string', assessmentId: 'string', userEmail: 'string.email' }),
    ),
    sValidator(
      'json',
      type({
        'dueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/badges',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', ChannelRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    sValidator('json', ChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    sValidator('json', type({ 'email?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator('param', type({ offeringId: 'string', channelId: 'string' })),
    sValidator('json', type({ 'email?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups',
    sValidator('param', type({ offeringId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', AssessmentGroupRequiredSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      type({ offeringId: 'string', groupId: type('string').and(/^[0-9a-fA-F]{24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
      'param',
      type({ offeringId: 'string', groupId: type('string').and(/^[0-9a-fA-F]{24}$/) }),
    ),
    sValidator('json', type({ 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    sValidator(
      'param',
      type({
        offeringId: 'string',
        groupId: type('string').and(/^[0-9a-fA-F]{24}$/),
        userEmail: 'string.email',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/learners/pending-submission',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('query', type({ 'days?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', type({ 'category?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/level',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', type({ 'level?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/tags',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', type({ 'tags?': 'string[]', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/topic',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', type({ 'topic?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator(
      'query',
      type({
        'facilitators?': "'true' | 'false'",
        'learners?': "'true' | 'false'",
        'markers?': "'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users',
    sValidator('param', type({ offeringId: 'string' })),
    sValidator('json', type(OfferingUserSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', type({ offeringId: 'string', markerEmail: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', type({ offeringId: 'string', markerEmail: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator('param', type({ offeringId: 'string', markerEmail: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    sValidator('param', type({ offeringId: 'string', userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail/assessments/:assessmentId',
    sValidator(
      'param',
      type({ offeringId: 'string', userEmail: 'string.email', assessmentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:userEmail/badges/award',
    sValidator('param', type({ offeringId: 'string', userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:userEmail/submissions/open-response',
    sValidator('param', type({ offeringId: 'string', userEmail: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
