import { Schema, SchemaTransformation } from 'effect'

export const AnsweredSchema = Schema.Literals(['Any', 'Answered', 'Unanswered']).annotate({
  identifier: 'Answered',
})

export type Answered = Schema.Schema.Type<typeof AnsweredSchema>

export const AttachmentViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    fileSizeBytes: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    fileType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fileSizeBytes', 'fileType', 'title', 'url'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AttachmentViewModel' })

export type AttachmentViewModel = Schema.Schema.Type<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = Schema.Literals(['Bicameral', 'Commons', 'Lords']).annotate({
  identifier: 'HouseEnum',
})

export type HouseEnum = Schema.Schema.Type<typeof HouseEnumSchema>

export const DailyReportViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileSizeBytes: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    house: Schema.optionalKey(HouseEnumSchema),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'fileSizeBytes', 'house', 'url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DailyReportViewModel' })

export type DailyReportViewModel = Schema.Schema.Type<typeof DailyReportViewModelSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['href', 'method', 'rel'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const DailyReportViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(DailyReportViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DailyReportViewModelItem' })

export type DailyReportViewModelItem = Schema.Schema.Type<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(DailyReportViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DailyReportViewModelSearchResult' })

export type DailyReportViewModelSearchResult = Schema.Schema.Type<
  typeof DailyReportViewModelSearchResultSchema
>

export const GroupedQuestionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    dateTabled: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    questionUin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dateTabled', 'questionUin'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GroupedQuestionViewModel' })

export type GroupedQuestionViewModel = Schema.Schema.Type<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = Schema.Literals([
  'CorrectedStatement',
  'CorrectedAnswer',
  'JointStatement',
]).annotate({ identifier: 'StatementLinkTypeEnum' })

export type StatementLinkTypeEnum = Schema.Schema.Type<typeof StatementLinkTypeEnumSchema>

export const LinkedStatementsSchema = Schema.StructWithRest(
  Schema.Struct({
    linkDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    linkType: Schema.optionalKey(StatementLinkTypeEnumSchema),
    linkedStatementId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['linkDate', 'linkType', 'linkedStatementId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LinkedStatements' })

export type LinkedStatements = Schema.Schema.Type<typeof LinkedStatementsSchema>

export const MemberViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    listAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyAbbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumbnailUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'listAs',
          'memberFrom',
          'name',
          'party',
          'partyAbbreviation',
          'partyColour',
          'thumbnailUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MemberViewModel' })

export type MemberViewModel = Schema.Schema.Type<typeof MemberViewModelSchema>

export const ProblemDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instance: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
          Schema.is(
            Schema.toEncoded(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ),
          )(value),
      ),
    ),
  )
  .annotate({ identifier: 'ProblemDetails' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = Schema.Literals([
  'NotAnswered',
  'AnsweredOnly',
  'AllQuestions',
]).annotate({ identifier: 'QuestionStatusEnum' })

export type QuestionStatusEnum = Schema.Schema.Type<typeof QuestionStatusEnumSchema>

export const QuestionsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    answerIsCorrection: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    answerIsHolding: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    answerText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    answeringBodyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    answeringBodyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    answeringMember: Schema.optionalKey(MemberViewModelSchema),
    answeringMemberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    askingMember: Schema.optionalKey(MemberViewModelSchema),
    askingMemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    attachmentCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(AttachmentViewModelSchema))),
    comparableAnswerText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    correctingMember: Schema.optionalKey(MemberViewModelSchema),
    correctingMemberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    dateAnswerCorrected: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    dateAnswered: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    dateForAnswer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateHoldingAnswer: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    dateTabled: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    groupedQuestions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    groupedQuestionsDates: Schema.optionalKey(
      Schema.NullOr(Schema.Array(GroupedQuestionViewModelSchema)),
    ),
    heading: Schema.optionalKey(Schema.NullOr(Schema.String)),
    house: Schema.optionalKey(HouseEnumSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isNamedDay: Schema.optionalKey(Schema.Boolean),
    isWithdrawn: Schema.optionalKey(Schema.Boolean),
    memberHasInterest: Schema.optionalKey(Schema.Boolean),
    originalAnswerText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    questionText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'answerIsCorrection',
          'answerIsHolding',
          'answerText',
          'answeringBodyId',
          'answeringBodyName',
          'answeringMember',
          'answeringMemberId',
          'askingMember',
          'askingMemberId',
          'attachmentCount',
          'attachments',
          'comparableAnswerText',
          'correctingMember',
          'correctingMemberId',
          'dateAnswerCorrected',
          'dateAnswered',
          'dateForAnswer',
          'dateHoldingAnswer',
          'dateTabled',
          'groupedQuestions',
          'groupedQuestionsDates',
          'heading',
          'house',
          'id',
          'isNamedDay',
          'isWithdrawn',
          'memberHasInterest',
          'originalAnswerText',
          'questionText',
          'uin',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QuestionsViewModel' })

export type QuestionsViewModel = Schema.Schema.Type<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(QuestionsViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QuestionsViewModelItem' })

export type QuestionsViewModelItem = Schema.Schema.Type<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(QuestionsViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QuestionsViewModelSearchResult' })

export type QuestionsViewModelSearchResult = Schema.Schema.Type<
  typeof QuestionsViewModelSearchResultSchema
>

export const StatementsViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    answeringBodyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    answeringBodyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    attachments: Schema.optionalKey(Schema.NullOr(Schema.Array(AttachmentViewModelSchema))),
    dateMade: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasAttachments: Schema.optionalKey(Schema.Boolean),
    hasLinkedStatements: Schema.optionalKey(Schema.Boolean),
    house: Schema.optionalKey(HouseEnumSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    linkedStatements: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkedStatementsSchema))),
    member: Schema.optionalKey(MemberViewModelSchema),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberRole: Schema.optionalKey(Schema.NullOr(Schema.String)),
    noticeNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uin: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'answeringBodyId',
          'answeringBodyName',
          'attachments',
          'dateMade',
          'hasAttachments',
          'hasLinkedStatements',
          'house',
          'id',
          'linkedStatements',
          'member',
          'memberId',
          'memberRole',
          'noticeNumber',
          'text',
          'title',
          'uin',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'StatementsViewModel' })

export type StatementsViewModel = Schema.Schema.Type<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(StatementsViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['links', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StatementsViewModelItem' })

export type StatementsViewModelItem = Schema.Schema.Type<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(StatementsViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
    ),
  )
  .annotate({ identifier: 'StatementsViewModelSearchResult' })

export type StatementsViewModelSearchResult = Schema.Schema.Type<
  typeof StatementsViewModelSearchResultSchema
>
