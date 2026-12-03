import { Type, type Static } from 'typebox'

export const AnsweredSchema = Type.Union(
  [Type.Literal('Any'), Type.Literal('Answered'), Type.Literal('Unanswered')],
  { ref: 'Answered' },
)

export type Answered = Static<typeof AnsweredSchema>

export const AttachmentViewModelSchema = Type.Object(
  {
    fileSizeBytes: Type.Optional(Type.Integer()),
    fileType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AttachmentViewModel', additionalProperties: false },
)

export type AttachmentViewModel = Static<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = Type.Union(
  [Type.Literal('Bicameral'), Type.Literal('Commons'), Type.Literal('Lords')],
  { ref: 'HouseEnum' },
)

export type HouseEnum = Static<typeof HouseEnumSchema>

export const DailyReportViewModelSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    fileSizeBytes: Type.Optional(Type.Integer()),
    house: Type.Optional(HouseEnumSchema),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DailyReportViewModel', additionalProperties: false },
)

export type DailyReportViewModel = Static<typeof DailyReportViewModelSchema>

export const LinkSchema = Type.Object(
  {
    href: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    rel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Link', additionalProperties: false },
)

export type Link = Static<typeof LinkSchema>

export const DailyReportViewModelItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(DailyReportViewModelSchema),
  },
  { ref: 'DailyReportViewModelItem', additionalProperties: false },
)

export type DailyReportViewModelItem = Static<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = Type.Object(
  {
    results: Type.Optional(Type.Union([Type.Array(DailyReportViewModelItemSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'DailyReportViewModelSearchResult', additionalProperties: false },
)

export type DailyReportViewModelSearchResult = Static<typeof DailyReportViewModelSearchResultSchema>

export const GroupedQuestionViewModelSchema = Type.Object(
  {
    dateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    questionUin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'GroupedQuestionViewModel', additionalProperties: false },
)

export type GroupedQuestionViewModel = Static<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = Type.Union(
  [
    Type.Literal('CorrectedStatement'),
    Type.Literal('CorrectedAnswer'),
    Type.Literal('JointStatement'),
  ],
  { ref: 'StatementLinkTypeEnum' },
)

export type StatementLinkTypeEnum = Static<typeof StatementLinkTypeEnumSchema>

export const LinkedStatementsSchema = Type.Object(
  {
    linkDate: Type.Optional(Type.String({ format: 'date-time' })),
    linkType: Type.Optional(StatementLinkTypeEnumSchema),
    linkedStatementId: Type.Optional(Type.Integer()),
  },
  { ref: 'LinkedStatements', additionalProperties: false },
)

export type LinkedStatements = Static<typeof LinkedStatementsSchema>

export const MemberViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    listAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    memberFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyAbbreviation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    partyColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumbnailUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MemberViewModel', additionalProperties: false },
)

export type MemberViewModel = Static<typeof MemberViewModelSchema>

export const ProblemDetailsSchema = Type.Object(
  {
    detail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instance: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ProblemDetails', additionalProperties: Type.Object({}, { additionalProperties: false }) },
)

export type ProblemDetails = Static<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = Type.Union(
  [Type.Literal('NotAnswered'), Type.Literal('AnsweredOnly'), Type.Literal('AllQuestions')],
  { ref: 'QuestionStatusEnum' },
)

export type QuestionStatusEnum = Static<typeof QuestionStatusEnumSchema>

export const QuestionsViewModelSchema = Type.Object(
  {
    answerIsCorrection: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    answerIsHolding: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    answerText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    answeringBodyId: Type.Optional(Type.Integer()),
    answeringBodyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    answeringMember: Type.Optional(MemberViewModelSchema),
    answeringMemberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    askingMember: Type.Optional(MemberViewModelSchema),
    askingMemberId: Type.Optional(Type.Integer()),
    attachmentCount: Type.Optional(Type.Integer()),
    attachments: Type.Optional(Type.Union([Type.Array(AttachmentViewModelSchema), Type.Null()])),
    comparableAnswerText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    correctingMember: Type.Optional(MemberViewModelSchema),
    correctingMemberId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    dateAnswerCorrected: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    dateAnswered: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    dateForAnswer: Type.Optional(Type.String({ format: 'date-time' })),
    dateHoldingAnswer: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    dateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    groupedQuestions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    groupedQuestionsDates: Type.Optional(
      Type.Union([Type.Array(GroupedQuestionViewModelSchema), Type.Null()]),
    ),
    heading: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    house: Type.Optional(HouseEnumSchema),
    id: Type.Optional(Type.Integer()),
    isNamedDay: Type.Optional(Type.Boolean()),
    isWithdrawn: Type.Optional(Type.Boolean()),
    memberHasInterest: Type.Optional(Type.Boolean()),
    originalAnswerText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    questionText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'QuestionsViewModel', additionalProperties: false },
)

export type QuestionsViewModel = Static<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(QuestionsViewModelSchema),
  },
  { ref: 'QuestionsViewModelItem', additionalProperties: false },
)

export type QuestionsViewModelItem = Static<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = Type.Object(
  {
    results: Type.Optional(Type.Union([Type.Array(QuestionsViewModelItemSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'QuestionsViewModelSearchResult', additionalProperties: false },
)

export type QuestionsViewModelSearchResult = Static<typeof QuestionsViewModelSearchResultSchema>

export const StatementsViewModelSchema = Type.Object(
  {
    answeringBodyId: Type.Optional(Type.Integer()),
    answeringBodyName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attachments: Type.Optional(Type.Union([Type.Array(AttachmentViewModelSchema), Type.Null()])),
    dateMade: Type.Optional(Type.String({ format: 'date-time' })),
    hasAttachments: Type.Optional(Type.Boolean()),
    hasLinkedStatements: Type.Optional(Type.Boolean()),
    house: Type.Optional(HouseEnumSchema),
    id: Type.Optional(Type.Integer()),
    linkedStatements: Type.Optional(Type.Union([Type.Array(LinkedStatementsSchema), Type.Null()])),
    member: Type.Optional(MemberViewModelSchema),
    memberId: Type.Optional(Type.Integer()),
    memberRole: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    noticeNumber: Type.Optional(Type.Integer()),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StatementsViewModel', additionalProperties: false },
)

export type StatementsViewModel = Static<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = Type.Object(
  {
    links: Type.Optional(Type.Union([Type.Array(LinkSchema), Type.Null()])),
    value: Type.Optional(StatementsViewModelSchema),
  },
  { ref: 'StatementsViewModelItem', additionalProperties: false },
)

export type StatementsViewModelItem = Static<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = Type.Object(
  {
    results: Type.Optional(Type.Union([Type.Array(StatementsViewModelItemSchema), Type.Null()])),
    totalResults: Type.Optional(Type.Integer()),
  },
  { ref: 'StatementsViewModelSearchResult', additionalProperties: false },
)

export type StatementsViewModelSearchResult = Static<typeof StatementsViewModelSearchResultSchema>
