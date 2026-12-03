import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnsweredSchema = z.enum(['Any', 'Answered', 'Unanswered'])

export type Answered = z.infer<typeof AnsweredSchema>

export const AttachmentViewModelSchema = z.strictObject({
  fileSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  fileType: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type AttachmentViewModel = z.infer<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = z.enum(['Bicameral', 'Commons', 'Lords'])

export type HouseEnum = z.infer<typeof HouseEnumSchema>

export const DailyReportViewModelSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  fileSizeBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  house: HouseEnumSchema.exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type DailyReportViewModel = z.infer<typeof DailyReportViewModelSchema>

export const LinkSchema = z.strictObject({
  href: z.string().nullable().exactOptional(),
  method: z.string().nullable().exactOptional(),
  rel: z.string().nullable().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const DailyReportViewModelItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: DailyReportViewModelSchema.exactOptional(),
})

export type DailyReportViewModelItem = z.infer<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = z.strictObject({
  results: z.array(DailyReportViewModelItemSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type DailyReportViewModelSearchResult = z.infer<
  typeof DailyReportViewModelSearchResultSchema
>

export const GroupedQuestionViewModelSchema = z.strictObject({
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  questionUin: z.string().nullable().exactOptional(),
})

export type GroupedQuestionViewModel = z.infer<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = z.enum([
  'CorrectedStatement',
  'CorrectedAnswer',
  'JointStatement',
])

export type StatementLinkTypeEnum = z.infer<typeof StatementLinkTypeEnumSchema>

export const LinkedStatementsSchema = z.strictObject({
  linkDate: z.iso.datetime({ offset: true }).exactOptional(),
  linkType: StatementLinkTypeEnumSchema.exactOptional(),
  linkedStatementId: z.int32().exactOptional(),
})

export type LinkedStatements = z.infer<typeof LinkedStatementsSchema>

export const MemberViewModelSchema = z.strictObject({
  id: z.int32().exactOptional(),
  listAs: z.string().nullable().exactOptional(),
  memberFrom: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  party: z.string().nullable().exactOptional(),
  partyAbbreviation: z.string().nullable().exactOptional(),
  partyColour: z.string().nullable().exactOptional(),
  thumbnailUrl: z.string().nullable().exactOptional(),
})

export type MemberViewModel = z.infer<typeof MemberViewModelSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.strictObject({}).safeParse(value).success,
    ),
  )

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = z.enum(['NotAnswered', 'AnsweredOnly', 'AllQuestions'])

export type QuestionStatusEnum = z.infer<typeof QuestionStatusEnumSchema>

export const QuestionsViewModelSchema = z.strictObject({
  answerIsCorrection: z.boolean().nullable().exactOptional(),
  answerIsHolding: z.boolean().nullable().exactOptional(),
  answerText: z.string().nullable().exactOptional(),
  answeringBodyId: z.int32().exactOptional(),
  answeringBodyName: z.string().nullable().exactOptional(),
  answeringMember: MemberViewModelSchema.exactOptional(),
  answeringMemberId: z.int32().nullable().exactOptional(),
  askingMember: MemberViewModelSchema.exactOptional(),
  askingMemberId: z.int32().exactOptional(),
  attachmentCount: z.int32().exactOptional(),
  attachments: z.array(AttachmentViewModelSchema).nullable().exactOptional(),
  comparableAnswerText: z.string().nullable().exactOptional(),
  correctingMember: MemberViewModelSchema.exactOptional(),
  correctingMemberId: z.int32().nullable().exactOptional(),
  dateAnswerCorrected: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dateAnswered: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dateForAnswer: z.iso.datetime({ offset: true }).exactOptional(),
  dateHoldingAnswer: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
  groupedQuestions: z.array(z.string()).nullable().exactOptional(),
  groupedQuestionsDates: z.array(GroupedQuestionViewModelSchema).nullable().exactOptional(),
  heading: z.string().nullable().exactOptional(),
  house: HouseEnumSchema.exactOptional(),
  id: z.int32().exactOptional(),
  isNamedDay: z.boolean().exactOptional(),
  isWithdrawn: z.boolean().exactOptional(),
  memberHasInterest: z.boolean().exactOptional(),
  originalAnswerText: z.string().nullable().exactOptional(),
  questionText: z.string().nullable().exactOptional(),
  uin: z.string().nullable().exactOptional(),
})

export type QuestionsViewModel = z.infer<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: QuestionsViewModelSchema.exactOptional(),
})

export type QuestionsViewModelItem = z.infer<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = z.strictObject({
  results: z.array(QuestionsViewModelItemSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type QuestionsViewModelSearchResult = z.infer<typeof QuestionsViewModelSearchResultSchema>

export const StatementsViewModelSchema = z.strictObject({
  answeringBodyId: z.int32().exactOptional(),
  answeringBodyName: z.string().nullable().exactOptional(),
  attachments: z.array(AttachmentViewModelSchema).nullable().exactOptional(),
  dateMade: z.iso.datetime({ offset: true }).exactOptional(),
  hasAttachments: z.boolean().exactOptional(),
  hasLinkedStatements: z.boolean().exactOptional(),
  house: HouseEnumSchema.exactOptional(),
  id: z.int32().exactOptional(),
  linkedStatements: z.array(LinkedStatementsSchema).nullable().exactOptional(),
  member: MemberViewModelSchema.exactOptional(),
  memberId: z.int32().exactOptional(),
  memberRole: z.string().nullable().exactOptional(),
  noticeNumber: z.int32().exactOptional(),
  text: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  uin: z.string().nullable().exactOptional(),
})

export type StatementsViewModel = z.infer<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = z.strictObject({
  links: z.array(LinkSchema).nullable().exactOptional(),
  value: StatementsViewModelSchema.exactOptional(),
})

export type StatementsViewModelItem = z.infer<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = z.strictObject({
  results: z.array(StatementsViewModelItemSchema).nullable().exactOptional(),
  totalResults: z.int32().exactOptional(),
})

export type StatementsViewModelSearchResult = z.infer<typeof StatementsViewModelSearchResultSchema>

export const getApiDailyreportsDailyreportsHandler = defineHandler({
  query: z.object({
    dateFrom: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    dateTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    house: HouseEnumSchema.exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to skip, default is 0' }),
      )
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to take, default is 20' }),
      )
      .exactOptional(),
  }),
  response: DailyReportViewModelSearchResultSchema,
})

export const getApiWrittenquestionsQuestionsHandler = defineHandler({
  query: z.object({
    askingMemberId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Written questions asked by member with member ID specified' }),
      )
      .exactOptional(),
    answeringMemberId: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Written questions answered by member with member ID specified' }),
      )
      .exactOptional(),
    tabledWhenFrom: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    tabledWhenTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    answered: AnsweredSchema.exactOptional(),
    answeredWhenFrom: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    answeredWhenTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    questionStatus: QuestionStatusEnumSchema.exactOptional(),
    includeWithdrawn: z
      .stringbool()
      .meta({ description: 'Include written questions that have been withdrawn' })
      .exactOptional(),
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the results' })
      .exactOptional(),
    correctedWhenFrom: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    correctedWhenTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({
        description:
          'Written questions / statements containing the search term specified, searches item content',
      })
      .exactOptional(),
    uIN: z
      .string()
      .nullable()
      .meta({ description: 'Written questions / statements with the uin specified' })
      .exactOptional(),
    answeringBodies: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Written questions / statements relating to the answering bodies with the IDs specified',
          }),
      )
      .exactOptional(),
    members: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Written questions / statements relating to the members with the IDs specified',
          }),
      )
      .exactOptional(),
    house: HouseEnumSchema.exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to skip, default is 0' }),
      )
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to take, default is 20' }),
      )
      .exactOptional(),
  }),
  response: QuestionsViewModelSearchResultSchema,
})

export const getApiWrittenquestionsQuestionsDateUinHandler = defineHandler({
  param: z.object({
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Written question on date specified' }),
    uin: z.string().nullable().meta({ description: 'Written question with uid specified' }),
  }),
  query: z.object({
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the results' })
      .exactOptional(),
  }),
  response: QuestionsViewModelItemSchema,
})

export const getApiWrittenquestionsQuestionsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'written question with ID specified' }),
  }),
  query: z.object({
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the result' })
      .exactOptional(),
  }),
  response: QuestionsViewModelItemSchema,
})

export const getApiWrittenstatementsStatementsHandler = defineHandler({
  query: z.object({
    madeWhenFrom: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written statements made on or after the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    madeWhenTo: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Written statements made on or before the date specified. Date format yyyy-mm-dd',
      })
      .exactOptional(),
    searchTerm: z
      .string()
      .nullable()
      .meta({
        description:
          'Written questions / statements containing the search term specified, searches item content',
      })
      .exactOptional(),
    uIN: z
      .string()
      .nullable()
      .meta({ description: 'Written questions / statements with the uin specified' })
      .exactOptional(),
    answeringBodies: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Written questions / statements relating to the answering bodies with the IDs specified',
          }),
      )
      .exactOptional(),
    members: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Written questions / statements relating to the members with the IDs specified',
          }),
      )
      .exactOptional(),
    house: HouseEnumSchema.exactOptional(),
    skip: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to skip, default is 0' }),
      )
      .exactOptional(),
    take: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .nullable()
          .meta({ description: 'Number of records to take, default is 20' }),
      )
      .exactOptional(),
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the results' })
      .exactOptional(),
  }),
  response: StatementsViewModelSearchResultSchema,
})

export const getApiWrittenstatementsStatementsDateUinHandler = defineHandler({
  param: z.object({
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Written statement on date specified' }),
    uin: z.string().nullable().meta({ description: 'Written statement with uid specified' }),
  }),
  query: z.object({
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the results' })
      .exactOptional(),
  }),
  response: StatementsViewModelItemSchema,
})

export const getApiWrittenstatementsStatementsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Written statement with ID specified' }),
  }),
  query: z.object({
    expandMember: z
      .stringbool()
      .meta({ description: 'Expand the details of Members in the results' })
      .exactOptional(),
  }),
  response: StatementsViewModelSearchResultSchema,
})
