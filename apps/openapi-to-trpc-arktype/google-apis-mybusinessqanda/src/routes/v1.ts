import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnswerSchema,
  AuthorSchema,
  EmptySchema,
  ListAnswersResponseSchema,
  ListQuestionsResponseSchema,
  QuestionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'author?': AuthorSchema.describe('Output only. The author of the question.'),
        'createTime?': type('string').describe(
          'Output only. The timestamp for when the question was written.',
        ),
        'text?': type('string').describe(
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
        'topAnswers?': type(AnswerSchema)
          .array()
          .describe(
            'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          ),
        'totalAnswerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The total number of answers posted for this question.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp for when the question was last modified.',
        ),
        'upvoteCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of upvotes for the question.'),
      }),
    )
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NameAnswersDelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Parent: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'answersPerQuestion?': 'number.integer',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListQuestionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Parent: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'author?': AuthorSchema.describe('Output only. The author of the question.'),
        'createTime?': type('string').describe(
          'Output only. The timestamp for when the question was written.',
        ),
        'name?': type('string').describe(
          'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
        ),
        'text?': type('string').describe(
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
        'topAnswers?': type(AnswerSchema)
          .array()
          .describe(
            'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
          ),
        'totalAnswerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The total number of answers posted for this question.'),
        'updateTime?': type('string').describe(
          'Output only. The timestamp for when the question was last modified.',
        ),
        'upvoteCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Output only. The number of upvotes for the question.'),
      }),
    )
    .output(QuestionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnswers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAnswersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnswersUpsert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'answer?': AnswerSchema.describe('Required. The new answer.'),
      }),
    )
    .output(AnswerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
