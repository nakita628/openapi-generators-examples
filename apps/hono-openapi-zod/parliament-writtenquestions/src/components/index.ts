import * as z from 'zod'

export const AnsweredSchema = z.enum(['Any', 'Answered', 'Unanswered']).meta({ ref: 'Answered' })

export type Answered = z.infer<typeof AnsweredSchema>

export const AttachmentViewModelSchema = z
  .strictObject({
    fileSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    fileType: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AttachmentViewModel' })

export type AttachmentViewModel = z.infer<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = z.enum(['Bicameral', 'Commons', 'Lords']).meta({ ref: 'HouseEnum' })

export type HouseEnum = z.infer<typeof HouseEnumSchema>

export const DailyReportViewModelSchema = z
  .strictObject({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    fileSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    house: HouseEnumSchema.exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DailyReportViewModel' })

export type DailyReportViewModel = z.infer<typeof DailyReportViewModelSchema>

export const LinkSchema = z
  .strictObject({
    href: z.string().nullable().exactOptional(),
    method: z.string().nullable().exactOptional(),
    rel: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const DailyReportViewModelItemSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: DailyReportViewModelSchema.exactOptional(),
  })
  .meta({ ref: 'DailyReportViewModelItem' })

export type DailyReportViewModelItem = z.infer<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = z
  .strictObject({
    results: z.array(DailyReportViewModelItemSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'DailyReportViewModelSearchResult' })

export type DailyReportViewModelSearchResult = z.infer<
  typeof DailyReportViewModelSearchResultSchema
>

export const GroupedQuestionViewModelSchema = z
  .strictObject({
    dateTabled: z.iso.datetime({ offset: true }).exactOptional(),
    questionUin: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'GroupedQuestionViewModel' })

export type GroupedQuestionViewModel = z.infer<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = z
  .enum(['CorrectedStatement', 'CorrectedAnswer', 'JointStatement'])
  .meta({ ref: 'StatementLinkTypeEnum' })

export type StatementLinkTypeEnum = z.infer<typeof StatementLinkTypeEnumSchema>

export const LinkedStatementsSchema = z
  .strictObject({
    linkDate: z.iso.datetime({ offset: true }).exactOptional(),
    linkType: StatementLinkTypeEnumSchema.exactOptional(),
    linkedStatementId: z.int32().exactOptional(),
  })
  .meta({ ref: 'LinkedStatements' })

export type LinkedStatements = z.infer<typeof LinkedStatementsSchema>

export const MemberViewModelSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    listAs: z.string().nullable().exactOptional(),
    memberFrom: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    party: z.string().nullable().exactOptional(),
    partyAbbreviation: z.string().nullable().exactOptional(),
    partyColour: z.string().nullable().exactOptional(),
    thumbnailUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MemberViewModel' })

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
  .meta({ ref: 'ProblemDetails' })

export type ProblemDetails = z.infer<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = z
  .enum(['NotAnswered', 'AnsweredOnly', 'AllQuestions'])
  .meta({ ref: 'QuestionStatusEnum' })

export type QuestionStatusEnum = z.infer<typeof QuestionStatusEnumSchema>

export const QuestionsViewModelSchema = z
  .strictObject({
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
  .meta({ ref: 'QuestionsViewModel' })

export type QuestionsViewModel = z.infer<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: QuestionsViewModelSchema.exactOptional(),
  })
  .meta({ ref: 'QuestionsViewModelItem' })

export type QuestionsViewModelItem = z.infer<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = z
  .strictObject({
    results: z.array(QuestionsViewModelItemSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'QuestionsViewModelSearchResult' })

export type QuestionsViewModelSearchResult = z.infer<typeof QuestionsViewModelSearchResultSchema>

export const StatementsViewModelSchema = z
  .strictObject({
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
  .meta({ ref: 'StatementsViewModel' })

export type StatementsViewModel = z.infer<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = z
  .strictObject({
    links: z.array(LinkSchema).nullable().exactOptional(),
    value: StatementsViewModelSchema.exactOptional(),
  })
  .meta({ ref: 'StatementsViewModelItem' })

export type StatementsViewModelItem = z.infer<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = z
  .strictObject({
    results: z.array(StatementsViewModelItemSchema).nullable().exactOptional(),
    totalResults: z.int32().exactOptional(),
  })
  .meta({ ref: 'StatementsViewModelSearchResult' })

export type StatementsViewModelSearchResult = z.infer<typeof StatementsViewModelSearchResultSchema>
