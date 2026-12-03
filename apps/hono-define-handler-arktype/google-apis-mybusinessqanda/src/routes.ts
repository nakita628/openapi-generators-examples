import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthorSchema = type({
  'displayName?': type('string').describe('The display name of the user'),
  'profilePhotoUri?': type('string').describe('The profile photo URI of the user.'),
  'type?': type("'AUTHOR_TYPE_UNSPECIFIED' | 'REGULAR_USER' | 'LOCAL_GUIDE' | 'MERCHANT'").describe(
    'The type of user the author is.',
  ),
}).describe('Represents the author of a question or answer')

export type Author = typeof AuthorSchema.infer

export const AnswerSchema = type({
  'author?': AuthorSchema.describe(
    'Output only. The author of the answer. Will only be set during list operations.',
  ),
  'createTime?': type('string').describe(
    'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
  ),
  'name?': type('string').describe(
    'Output only. The unique name for the answer locations/*/questions/*/answers/*',
  ),
  'text?': type('string').describe(
    'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp for when the answer was last modified.',
  ),
  'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of upvotes for the answer.',
  ),
}).describe('Represents an answer to a question')

export type Answer = typeof AnswerSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ListAnswersResponseSchema = type({
  'answers?': type(AnswerSchema).array().describe('The requested answers.'),
  'nextPageToken?': type('string').describe(
    'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of answers posted for this question across all pages.',
  ),
}).describe('Response message for QuestionsAndAnswers.ListAnswers')

export type ListAnswersResponse = typeof ListAnswersResponseSchema.infer

export const QuestionSchema = type({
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
  'upvoteCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of upvotes for the question.',
  ),
}).describe('Represents a single question and some of its answers.')

export type Question = typeof QuestionSchema.infer

export const ListQuestionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
  ),
  'questions?': type(QuestionSchema).array().describe('The requested questions,'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of questions posted for this location across all pages.',
  ),
}).describe('Response message for QuestionsAndAnswers.ListQuestions')

export type ListQuestionsResponse = typeof ListQuestionsResponseSchema.infer

export const UpsertAnswerRequestSchema = type({
  'answer?': AnswerSchema.describe('Required. The new answer.'),
}).describe('Request message for QuestionsAndAnswers.UpsertAnswer')

export type UpsertAnswerRequest = typeof UpsertAnswerRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': QuestionSchema['~standard'] },
  response: { '~standard': QuestionSchema['~standard'] },
})

export const deleteV1NameAnswersDeleteHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'answersPerQuestion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListQuestionsResponseSchema['~standard'] },
})

export const postV1ParentHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': QuestionSchema['~standard'] },
  response: { '~standard': QuestionSchema['~standard'] },
})

export const getV1ParentAnswersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAnswersResponseSchema['~standard'] },
})

export const postV1ParentAnswersUpsertHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpsertAnswerRequestSchema['~standard'] },
  response: { '~standard': AnswerSchema['~standard'] },
})
