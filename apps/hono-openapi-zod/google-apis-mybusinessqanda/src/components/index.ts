import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AuthorSchema = z
  .object({
    displayName: z.string().meta({ description: 'The display name of the user' }).exactOptional(),
    profilePhotoUri: z
      .string()
      .meta({ description: 'The profile photo URI of the user.' })
      .exactOptional(),
    type: z
      .enum(['AUTHOR_TYPE_UNSPECIFIED', 'REGULAR_USER', 'LOCAL_GUIDE', 'MERCHANT'])
      .meta({ description: 'The type of user the author is.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the author of a question or answer' })
  .meta({ ref: 'Author' })

export type Author = z.infer<typeof AuthorSchema>

export const AnswerSchema = z
  .object({
    author: AuthorSchema.meta({
      description:
        'Output only. The author of the answer. Will only be set during list operations.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp for when the answer was written. Only retrieved during ListResponse fetching.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The unique name for the answer locations/*/questions/*/answers/*',
        readOnly: true,
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Required. The text of the answer. It should contain at least one non-whitespace character. The maximum length is 4096 characters.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp for when the answer was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    upvoteCount: z
      .int32()
      .meta({ description: 'Output only. The number of upvotes for the answer.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents an answer to a question' })
  .meta({ ref: 'Answer' })

export type Answer = z.infer<typeof AnswerSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'Empty' })

export type Empty = z.infer<typeof EmptySchema>

export const ListAnswersResponseSchema = z
  .object({
    answers: z.array(AnswerSchema).meta({ description: 'The requested answers.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of answers exceeds the requested max page size, this field is populated with a token to fetch the next page of answers on a subsequent call. If there are no more answers, this field is not present in the response.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description: 'The total number of answers posted for this question across all pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for QuestionsAndAnswers.ListAnswers' })
  .meta({ ref: 'ListAnswersResponse' })

export type ListAnswersResponse = z.infer<typeof ListAnswersResponseSchema>

export const QuestionSchema = z
  .object({
    author: AuthorSchema.meta({
      description: 'Output only. The author of the question.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp for when the question was written.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The unique name for the question. locations/*/questions/* This field will be ignored if set during question creation.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Required. The text of the question. It should contain at least three words and the total length should be greater than or equal to 10 characters. The maximum length is 4096 characters.',
      })
      .exactOptional(),
    topAnswers: z
      .array(AnswerSchema)
      .meta({
        description:
          'Output only. A list of answers to the question, sorted by upvotes. This may not be a complete list of answers depending on the request parameters (answers_per_question)',
        readOnly: true,
      })
      .exactOptional(),
    totalAnswerCount: z
      .int32()
      .meta({
        description: 'Output only. The total number of answers posted for this question.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp for when the question was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    upvoteCount: z
      .int32()
      .meta({ description: 'Output only. The number of upvotes for the question.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single question and some of its answers.' })
  .meta({ ref: 'Question' })

export type Question = z.infer<typeof QuestionSchema>

export const ListQuestionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the number of questions exceeds the requested max page size, this field is populated with a token to fetch the next page of questions on a subsequent call. If there are no more questions, this field is not present in the response.',
      })
      .exactOptional(),
    questions: z
      .array(QuestionSchema)
      .meta({ description: 'The requested questions,' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description: 'The total number of questions posted for this location across all pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for QuestionsAndAnswers.ListQuestions' })
  .meta({ ref: 'ListQuestionsResponse' })

export type ListQuestionsResponse = z.infer<typeof ListQuestionsResponseSchema>

export const UpsertAnswerRequestSchema = z
  .object({
    answer: AnswerSchema.meta({ description: 'Required. The new answer.' }).exactOptional(),
  })
  .meta({ description: 'Request message for QuestionsAndAnswers.UpsertAnswer' })
  .meta({ ref: 'UpsertAnswerRequest' })

export type UpsertAnswerRequest = z.infer<typeof UpsertAnswerRequestSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
