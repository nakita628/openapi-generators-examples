import { t } from 'elysia'

export const AuthorSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the user' })),
    profilePhotoUri: t.Optional(t.String({ description: 'The profile photo URI of the user.' })),
    type: t.Optional(
      t.UnionEnum(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT'], {
        description: 'The type of user the author is.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents the author of a question or answer' },
)

export const AnswerSchema = t.Object(
  {
    author: t.ReadonlyOptional(AuthorSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The unique name for the answer locations/*/questions/*/answers/*',
        readOnly: true,
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp for when the answer was last modified.',
        readOnly: true,
      }),
    ),
    upvoteCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of upvotes for the answer.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents an answer to a question' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListAnswersResponseSchema = t.Object(
  {
    answers: t.Optional(t.Array(AnswerSchema, { description: 'The requested answers.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of answers posted for this question across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListAnswers' },
)

export const QuestionSchema = t.Object(
  {
    author: t.ReadonlyOptional(AuthorSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp for when the question was written.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      }),
    ),
    topAnswers: t.ReadonlyOptional(
      t.Array(AnswerSchema, {
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        readOnly: true,
      }),
    ),
    totalAnswerCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The total number of answers posted for this question.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp for when the question was last modified.',
        readOnly: true,
      }),
    ),
    upvoteCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of upvotes for the question.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents a single question and some of its answers.' },
)

export const ListQuestionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      }),
    ),
    questions: t.Optional(t.Array(QuestionSchema, { description: 'The requested questions,' })),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of questions posted for this location across all pages.',
      }),
    ),
  },
  { description: 'Response message for QuestionsAndAnswers.ListQuestions' },
)

export const UpsertAnswerRequestSchema = t.Object(
  { answer: t.Optional(AnswerSchema) },
  { description: 'Request message for QuestionsAndAnswers.UpsertAnswer' },
)
