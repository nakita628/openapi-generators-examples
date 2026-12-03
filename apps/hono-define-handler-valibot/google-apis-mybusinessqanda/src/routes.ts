import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthorSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the user')),
      profilePhotoUri: v.pipe(v.string(), v.description('The profile photo URI of the user.')),
      type: v.pipe(
        v.picklist(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT']),
        v.description('The type of user the author is.'),
      ),
    }),
  ),
  v.description('Represents the author of a question or answer'),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const AnswerSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        AuthorSchema,
        v.description(
          'Output only. The author of the answer. Will only be set during list operations.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The unique name for the answer locations/*/questions/*/answers/*',
        ),
        v.metadata({ readOnly: true }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the answer was last modified.'),
        v.metadata({ readOnly: true }),
      ),
      upvoteCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of upvotes for the answer.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents an answer to a question'),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListAnswersResponseSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(v.array(AnswerSchema), v.description('The requested answers.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of answers posted for this question across all pages.'),
      ),
    }),
  ),
  v.description('Response message for QuestionsAndAnswers.ListAnswers'),
)

export type ListAnswersResponse = v.InferOutput<typeof ListAnswersResponseSchema>

export const QuestionSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        AuthorSchema,
        v.description('Output only. The author of the question.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the question was written.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
        ),
      ),
      topAnswers: v.pipe(
        v.array(AnswerSchema),
        v.description(
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        ),
        v.metadata({ readOnly: true }),
      ),
      totalAnswerCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The total number of answers posted for this question.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp for when the question was last modified.'),
        v.metadata({ readOnly: true }),
      ),
      upvoteCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of upvotes for the question.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a single question and some of its answers.'),
)

export type Question = v.InferOutput<typeof QuestionSchema>

export const ListQuestionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
        ),
      ),
      questions: v.pipe(v.array(QuestionSchema), v.description('The requested questions,')),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of questions posted for this location across all pages.'),
      ),
    }),
  ),
  v.description('Response message for QuestionsAndAnswers.ListQuestions'),
)

export type ListQuestionsResponse = v.InferOutput<typeof ListQuestionsResponseSchema>

export const UpsertAnswerRequestSchema = v.pipe(
  v.partial(v.object({ answer: v.pipe(AnswerSchema, v.description('Required. The new answer.')) })),
  v.description('Request message for QuestionsAndAnswers.UpsertAnswer'),
)

export type UpsertAnswerRequest = v.InferOutput<typeof UpsertAnswerRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: QuestionSchema,
  response: QuestionSchema,
})

export const deleteV1NameAnswersDeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1ParentHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      answersPerQuestion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListQuestionsResponseSchema,
})

export const postV1ParentHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: QuestionSchema,
  response: QuestionSchema,
})

export const getV1ParentAnswersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAnswersResponseSchema,
})

export const postV1ParentAnswersUpsertHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpsertAnswerRequestSchema,
  response: AnswerSchema,
})
