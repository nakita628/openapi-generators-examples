import * as v from 'valibot'

export const AnsweredSchema = v.pipe(
  v.picklist(['Any', 'Answered', 'Unanswered']),
  v.metadata({ ref: 'Answered' }),
)

export type Answered = v.InferOutput<typeof AnsweredSchema>

export const AttachmentViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      fileSizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      fileType: v.nullable(v.string()),
      title: v.nullable(v.string()),
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AttachmentViewModel' }),
)

export type AttachmentViewModel = v.InferOutput<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = v.pipe(
  v.picklist(['Bicameral', 'Commons', 'Lords']),
  v.metadata({ ref: 'HouseEnum' }),
)

export type HouseEnum = v.InferOutput<typeof HouseEnumSchema>

export const DailyReportViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      fileSizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      house: HouseEnumSchema,
      url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DailyReportViewModel' }),
)

export type DailyReportViewModel = v.InferOutput<typeof DailyReportViewModelSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.strictObject({
      href: v.nullable(v.string()),
      method: v.nullable(v.string()),
      rel: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const DailyReportViewModelItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: DailyReportViewModelSchema }),
  ),
  v.metadata({ ref: 'DailyReportViewModelItem' }),
)

export type DailyReportViewModelItem = v.InferOutput<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      results: v.nullable(v.array(DailyReportViewModelItemSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'DailyReportViewModelSearchResult' }),
)

export type DailyReportViewModelSearchResult = v.InferOutput<
  typeof DailyReportViewModelSearchResultSchema
>

export const GroupedQuestionViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      dateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      questionUin: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'GroupedQuestionViewModel' }),
)

export type GroupedQuestionViewModel = v.InferOutput<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = v.pipe(
  v.picklist(['CorrectedStatement', 'CorrectedAnswer', 'JointStatement']),
  v.metadata({ ref: 'StatementLinkTypeEnum' }),
)

export type StatementLinkTypeEnum = v.InferOutput<typeof StatementLinkTypeEnumSchema>

export const LinkedStatementsSchema = v.pipe(
  v.partial(
    v.strictObject({
      linkDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      linkType: StatementLinkTypeEnumSchema,
      linkedStatementId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'LinkedStatements' }),
)

export type LinkedStatements = v.InferOutput<typeof LinkedStatementsSchema>

export const MemberViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      listAs: v.nullable(v.string()),
      memberFrom: v.nullable(v.string()),
      name: v.nullable(v.string()),
      party: v.nullable(v.string()),
      partyAbbreviation: v.nullable(v.string()),
      partyColour: v.nullable(v.string()),
      thumbnailUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MemberViewModel' }),
)

export type MemberViewModel = v.InferOutput<typeof MemberViewModelSchema>

export const ProblemDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        detail: v.nullable(v.string()),
        instance: v.nullable(v.string()),
        status: v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        title: v.nullable(v.string()),
        type: v.nullable(v.string()),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          v.safeParse(v.partial(v.strictObject({})), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'ProblemDetails' }),
)

export type ProblemDetails = v.InferOutput<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = v.pipe(
  v.picklist(['NotAnswered', 'AnsweredOnly', 'AllQuestions']),
  v.metadata({ ref: 'QuestionStatusEnum' }),
)

export type QuestionStatusEnum = v.InferOutput<typeof QuestionStatusEnumSchema>

export const QuestionsViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      answerIsCorrection: v.nullable(v.boolean()),
      answerIsHolding: v.nullable(v.boolean()),
      answerText: v.nullable(v.string()),
      answeringBodyId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      answeringBodyName: v.nullable(v.string()),
      answeringMember: MemberViewModelSchema,
      answeringMemberId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      askingMember: MemberViewModelSchema,
      askingMemberId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attachmentCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attachments: v.nullable(v.array(AttachmentViewModelSchema)),
      comparableAnswerText: v.nullable(v.string()),
      correctingMember: MemberViewModelSchema,
      correctingMemberId: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      dateAnswerCorrected: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateAnswered: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateForAnswer: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dateHoldingAnswer: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      dateTabled: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      groupedQuestions: v.nullable(v.array(v.string())),
      groupedQuestionsDates: v.nullable(v.array(GroupedQuestionViewModelSchema)),
      heading: v.nullable(v.string()),
      house: HouseEnumSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isNamedDay: v.boolean(),
      isWithdrawn: v.boolean(),
      memberHasInterest: v.boolean(),
      originalAnswerText: v.nullable(v.string()),
      questionText: v.nullable(v.string()),
      uin: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'QuestionsViewModel' }),
)

export type QuestionsViewModel = v.InferOutput<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: QuestionsViewModelSchema }),
  ),
  v.metadata({ ref: 'QuestionsViewModelItem' }),
)

export type QuestionsViewModelItem = v.InferOutput<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      results: v.nullable(v.array(QuestionsViewModelItemSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'QuestionsViewModelSearchResult' }),
)

export type QuestionsViewModelSearchResult = v.InferOutput<
  typeof QuestionsViewModelSearchResultSchema
>

export const StatementsViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      answeringBodyId: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      answeringBodyName: v.nullable(v.string()),
      attachments: v.nullable(v.array(AttachmentViewModelSchema)),
      dateMade: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      hasAttachments: v.boolean(),
      hasLinkedStatements: v.boolean(),
      house: HouseEnumSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      linkedStatements: v.nullable(v.array(LinkedStatementsSchema)),
      member: MemberViewModelSchema,
      memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      memberRole: v.nullable(v.string()),
      noticeNumber: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      text: v.nullable(v.string()),
      title: v.nullable(v.string()),
      uin: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'StatementsViewModel' }),
)

export type StatementsViewModel = v.InferOutput<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = v.pipe(
  v.partial(
    v.strictObject({ links: v.nullable(v.array(LinkSchema)), value: StatementsViewModelSchema }),
  ),
  v.metadata({ ref: 'StatementsViewModelItem' }),
)

export type StatementsViewModelItem = v.InferOutput<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      results: v.nullable(v.array(StatementsViewModelItemSchema)),
      totalResults: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'StatementsViewModelSearchResult' }),
)

export type StatementsViewModelSearchResult = v.InferOutput<
  typeof StatementsViewModelSearchResultSchema
>
