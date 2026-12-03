import { Type, Codec, type Static } from 'typebox'

export const AuthorSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the user' })),
    profilePhotoUri: Type.Optional(
      Type.String({ description: 'The profile photo URI of the user.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHOR_TYPE_UNSPECIFIED'),
          Type.Literal('REGULAR_USER'),
          Type.Literal('LOCAL_GUIDE'),
          Type.Literal('MERCHANT'),
        ],
        { description: 'The type of user the author is.' },
      ),
    ),
  },
  { description: 'Represents the author of a question or answer' },
)

export type Author = Static<typeof AuthorSchema>

export const AnswerSchema = Type.Object(
  {
    author: Type.Optional(AuthorSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique name for the answer locations/*/questions/*/answers/*',
        readOnly: true,
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the answer was last modified.',
        readOnly: true,
      }),
    ),
    upvoteCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of upvotes for the answer.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents an answer to a question' },
)

export type Answer = Static<typeof AnswerSchema>

export const EmptySchema = Type.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListAnswersResponseSchema = Type.Object(
  {
    answers: Type.Optional(Type.Array(AnswerSchema, { description: 'The requested answers.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total number of answers posted for this question across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListAnswers' },
)

export type ListAnswersResponse = Static<typeof ListAnswersResponseSchema>

export const QuestionSchema = Type.Object(
  {
    author: Type.Optional(AuthorSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the question was written.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      }),
    ),
    topAnswers: Type.Optional(
      Type.Array(AnswerSchema, {
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        readOnly: true,
      }),
    ),
    totalAnswerCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The total number of answers posted for this question.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp for when the question was last modified.',
        readOnly: true,
      }),
    ),
    upvoteCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of upvotes for the question.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents a single question and some of its answers.' },
)

export type Question = Static<typeof QuestionSchema>

export const ListQuestionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      }),
    ),
    questions: Type.Optional(
      Type.Array(QuestionSchema, { description: 'The requested questions,' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description: 'The total number of questions posted for this location across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListQuestions' },
)

export type ListQuestionsResponse = Static<typeof ListQuestionsResponseSchema>

export const UpsertAnswerRequestSchema = Type.Object(
  { answer: Type.Optional(AnswerSchema) },
  { description: 'Request message for QuestionsAndAnswers.UpsertAnswer' },
)

export type UpsertAnswerRequest = Static<typeof UpsertAnswerRequestSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
