import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/offerings',
    sValidator('json', Schema.toStandardSchemaV1(OfferingRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/current', (c) => { throw new Error('Not implemented') })
  .get('/offerings/future', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/info/:textPattern',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ textPattern: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/offerings/past', (c) => { throw new Error('Not implemented') })
  .get(
    '/offerings/summary',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OfferingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/activities/openresponse',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/activities/responses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/posts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/channels/:channelId/replies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/learners-progress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/marks/quizzes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/pulses/responses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, pulseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/social-notes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/assignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/open-response/:assessmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/analytics/submissions/:userEmail/assignments/:assessmentId',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/assessments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/assessments/:assessmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, assessmentId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssessmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/assessments/:assessmentId/documents/:documentId',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChannelRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/offerings/:offeringId/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/channels/:channelId/learners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, channelId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AssessmentGroupRequiredSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/groups/:groupId/learners',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String,
          groupId: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/groups/:groupId/learners/:userEmail',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ days: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/offerings/:offeringId/metadata/category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(OfferingUserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:markerEmail/marks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, markerEmail: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/offerings/:offeringId/users/:userEmail',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
