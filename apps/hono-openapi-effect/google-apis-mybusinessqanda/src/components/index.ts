import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AuthorSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the user' }),
  ),
  profilePhotoUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The profile photo URI of the user.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'AUTHOR_TYPE_UNSPECIFIED',
      'REGULAR_USER',
      'LOCAL_GUIDE',
      'MERCHANT',
    ]).annotate({ description: 'The type of user the author is.' }),
  ),
})
  .annotate({ description: 'Represents the author of a question or answer' })
  .annotate({ identifier: 'Author' })

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const AnswerSchema = Schema.Struct({
  author: Schema.optionalKey(
    AuthorSchema.annotate({
      description:
        'Output only. The author of the answer. Will only be set during list operations.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique name for the answer locations/*/questions/*/answers/*',
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the answer was last modified.',
      readOnly: true,
    }),
  ),
  upvoteCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of upvotes for the answer.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents an answer to a question' })
  .annotate({ identifier: 'Answer' })

export type Answer = Schema.Schema.Type<typeof AnswerSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ListAnswersResponseSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(AnswerSchema).annotate({ description: 'The requested answers.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of answers posted for this question across all pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for QuestionsAndAnswers.ListAnswers' })
  .annotate({ identifier: 'ListAnswersResponse' })

export type ListAnswersResponse = Schema.Schema.Type<typeof ListAnswersResponseSchema>

export const QuestionSchema = Schema.Struct({
  author: Schema.optionalKey(
    AuthorSchema.annotate({
      description: 'Output only. The author of the question.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the question was written.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
    }),
  ),
  topAnswers: Schema.optionalKey(
    Schema.Array(AnswerSchema).annotate({
      description:
        'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
      readOnly: true,
    }),
  ),
  totalAnswerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The total number of answers posted for this question.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp for when the question was last modified.',
      readOnly: true,
    }),
  ),
  upvoteCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of upvotes for the question.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Represents a single question and some of its answers.' })
  .annotate({ identifier: 'Question' })

export type Question = Schema.Schema.Type<typeof QuestionSchema>

export const ListQuestionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
    }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(QuestionSchema).annotate({ description: 'The requested questions,' }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of questions posted for this location across all pages.',
    }),
  ),
})
  .annotate({ description: 'Response message for QuestionsAndAnswers.ListQuestions' })
  .annotate({ identifier: 'ListQuestionsResponse' })

export type ListQuestionsResponse = Schema.Schema.Type<typeof ListQuestionsResponseSchema>

export const UpsertAnswerRequestSchema = Schema.Struct({
  answer: Schema.optionalKey(AnswerSchema.annotate({ description: 'Required. The new answer.' })),
})
  .annotate({ description: 'Request message for QuestionsAndAnswers.UpsertAnswer' })
  .annotate({ identifier: 'UpsertAnswerRequest' })

export type UpsertAnswerRequest = Schema.Schema.Type<typeof UpsertAnswerRequestSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
