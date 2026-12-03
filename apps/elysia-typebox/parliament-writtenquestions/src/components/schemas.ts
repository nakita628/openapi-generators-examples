import { t } from 'elysia'

export const AnsweredSchema = t.UnionEnum(['Any', 'Answered', 'Unanswered'], { default: undefined })

export const AttachmentViewModelSchema = t.Object(
  {
    fileSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fileType: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HouseEnumSchema = t.UnionEnum(['Bicameral', 'Commons', 'Lords'], {
  default: undefined,
})

export const DailyReportViewModelSchema = t.Object(
  {
    date: t.Optional(t.Date()),
    fileSizeBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    house: t.Optional(HouseEnumSchema),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LinkSchema = t.Object(
  {
    href: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
    rel: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DailyReportViewModelItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(DailyReportViewModelSchema),
  },
  { additionalProperties: false },
)

export const DailyReportViewModelSearchResultSchema = t.Object(
  {
    results: t.Optional(t.Union([t.Array(DailyReportViewModelItemSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const GroupedQuestionViewModelSchema = t.Object(
  { dateTabled: t.Optional(t.Date()), questionUin: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const StatementLinkTypeEnumSchema = t.UnionEnum(
  ['CorrectedStatement', 'CorrectedAnswer', 'JointStatement'],
  { default: undefined },
)

export const LinkedStatementsSchema = t.Object(
  {
    linkDate: t.Optional(t.Date()),
    linkType: t.Optional(StatementLinkTypeEnumSchema),
    linkedStatementId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const MemberViewModelSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    listAs: t.Optional(t.Union([t.String(), t.Null()])),
    memberFrom: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    party: t.Optional(t.Union([t.String(), t.Null()])),
    partyAbbreviation: t.Optional(t.Union([t.String(), t.Null()])),
    partyColour: t.Optional(t.Union([t.String(), t.Null()])),
    thumbnailUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Object({}, { additionalProperties: false }) },
)

export const QuestionStatusEnumSchema = t.UnionEnum(
  ['NotAnswered', 'AnsweredOnly', 'AllQuestions'],
  { default: undefined },
)

export const QuestionsViewModelSchema = t.Object(
  {
    answerIsCorrection: t.Optional(t.Union([t.Boolean(), t.Null()])),
    answerIsHolding: t.Optional(t.Union([t.Boolean(), t.Null()])),
    answerText: t.Optional(t.Union([t.String(), t.Null()])),
    answeringBodyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    answeringBodyName: t.Optional(t.Union([t.String(), t.Null()])),
    answeringMember: t.Optional(MemberViewModelSchema),
    answeringMemberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    askingMember: t.Optional(MemberViewModelSchema),
    askingMemberId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    attachmentCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    attachments: t.Optional(t.Union([t.Array(AttachmentViewModelSchema), t.Null()])),
    comparableAnswerText: t.Optional(t.Union([t.String(), t.Null()])),
    correctingMember: t.Optional(MemberViewModelSchema),
    correctingMemberId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    dateAnswerCorrected: t.Optional(t.Union([t.Date(), t.Null()])),
    dateAnswered: t.Optional(t.Union([t.Date(), t.Null()])),
    dateForAnswer: t.Optional(t.Date()),
    dateHoldingAnswer: t.Optional(t.Union([t.Date(), t.Null()])),
    dateTabled: t.Optional(t.Date()),
    groupedQuestions: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    groupedQuestionsDates: t.Optional(t.Union([t.Array(GroupedQuestionViewModelSchema), t.Null()])),
    heading: t.Optional(t.Union([t.String(), t.Null()])),
    house: t.Optional(HouseEnumSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isNamedDay: t.Optional(t.Boolean()),
    isWithdrawn: t.Optional(t.Boolean()),
    memberHasInterest: t.Optional(t.Boolean()),
    originalAnswerText: t.Optional(t.Union([t.String(), t.Null()])),
    questionText: t.Optional(t.Union([t.String(), t.Null()])),
    uin: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const QuestionsViewModelItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(QuestionsViewModelSchema),
  },
  { additionalProperties: false },
)

export const QuestionsViewModelSearchResultSchema = t.Object(
  {
    results: t.Optional(t.Union([t.Array(QuestionsViewModelItemSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const StatementsViewModelSchema = t.Object(
  {
    answeringBodyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    answeringBodyName: t.Optional(t.Union([t.String(), t.Null()])),
    attachments: t.Optional(t.Union([t.Array(AttachmentViewModelSchema), t.Null()])),
    dateMade: t.Optional(t.Date()),
    hasAttachments: t.Optional(t.Boolean()),
    hasLinkedStatements: t.Optional(t.Boolean()),
    house: t.Optional(HouseEnumSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    linkedStatements: t.Optional(t.Union([t.Array(LinkedStatementsSchema), t.Null()])),
    member: t.Optional(MemberViewModelSchema),
    memberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    memberRole: t.Optional(t.Union([t.String(), t.Null()])),
    noticeNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    uin: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const StatementsViewModelItemSchema = t.Object(
  {
    links: t.Optional(t.Union([t.Array(LinkSchema), t.Null()])),
    value: t.Optional(StatementsViewModelSchema),
  },
  { additionalProperties: false },
)

export const StatementsViewModelSearchResultSchema = t.Object(
  {
    results: t.Optional(t.Union([t.Array(StatementsViewModelItemSchema), t.Null()])),
    totalResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)
