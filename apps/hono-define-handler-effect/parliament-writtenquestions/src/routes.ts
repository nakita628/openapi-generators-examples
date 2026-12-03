import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AnsweredSchema = Schema.Literals(['Any', 'Answered', 'Unanswered'])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fileSizeBytes', 'fileType', 'title', 'url'].includes(key)),
  ),
)

export type AttachmentViewModel = Schema.Schema.Type<typeof AttachmentViewModelSchema>

export const HouseEnumSchema = Schema.Literals(['Bicameral', 'Commons', 'Lords'])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'fileSizeBytes', 'house', 'url'].includes(key)),
  ),
)

export type DailyReportViewModel = Schema.Schema.Type<typeof DailyReportViewModelSchema>

export const LinkSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'method', 'rel'].includes(key)),
  ),
)

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const DailyReportViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(DailyReportViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type DailyReportViewModelItem = Schema.Schema.Type<typeof DailyReportViewModelItemSchema>

export const DailyReportViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(DailyReportViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dateTabled', 'questionUin'].includes(key)),
  ),
)

export type GroupedQuestionViewModel = Schema.Schema.Type<typeof GroupedQuestionViewModelSchema>

export const StatementLinkTypeEnumSchema = Schema.Literals([
  'CorrectedStatement',
  'CorrectedAnswer',
  'JointStatement',
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['linkDate', 'linkType', 'linkedStatementId'].includes(key)),
  ),
)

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
).check(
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
).check(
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

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const QuestionStatusEnumSchema = Schema.Literals([
  'NotAnswered',
  'AnsweredOnly',
  'AllQuestions',
])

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
).check(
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

export type QuestionsViewModel = Schema.Schema.Type<typeof QuestionsViewModelSchema>

export const QuestionsViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(QuestionsViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type QuestionsViewModelItem = Schema.Schema.Type<typeof QuestionsViewModelItemSchema>

export const QuestionsViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(QuestionsViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
  ),
)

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
).check(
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

export type StatementsViewModel = Schema.Schema.Type<typeof StatementsViewModelSchema>

export const StatementsViewModelItemSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinkSchema))),
    value: Schema.optionalKey(StatementsViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['links', 'value'].includes(key))),
)

export type StatementsViewModelItem = Schema.Schema.Type<typeof StatementsViewModelItemSchema>

export const StatementsViewModelSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(Schema.NullOr(Schema.Array(StatementsViewModelItemSchema))),
    totalResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['results', 'totalResults'].includes(key)),
  ),
)

export type StatementsViewModelSearchResult = Schema.Schema.Type<
  typeof StatementsViewModelSearchResultSchema
>

export const getApiDailyreportsDailyreportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dateFrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Daily report with report date on or after the date specified. Date format yyyy-mm-dd',
        }),
      ),
      dateTo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Daily report with report date on or before the date specified. Date format yyyy-mm-dd',
        }),
      ),
      house: Schema.optionalKey(HouseEnumSchema),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to skip, default is 0' }),
      ),
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to take, default is 20' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DailyReportViewModelSearchResultSchema),
})

export const getApiWrittenquestionsQuestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      askingMemberId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Written questions asked by member with member ID specified' }),
      ),
      answeringMemberId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({
          description: 'Written questions answered by member with member ID specified',
        }),
      ),
      tabledWhenFrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions tabled on or after the date specified. Date format yyyy-mm-dd',
        }),
      ),
      tabledWhenTo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions tabled on or before the date specified. Date format yyyy-mm-dd',
        }),
      ),
      answered: Schema.optionalKey(AnsweredSchema),
      answeredWhenFrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions answered on or after the date specified. Date format yyyy-mm-dd',
        }),
      ),
      answeredWhenTo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions answered on or before the date specified. Date format yyyy-mm-dd',
        }),
      ),
      questionStatus: Schema.optionalKey(QuestionStatusEnumSchema),
      includeWithdrawn: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Include written questions that have been withdrawn' }),
      ),
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the results' }),
      ),
      correctedWhenFrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions corrected on or after the date specified. Date format yyyy-mm-dd',
        }),
      ),
      correctedWhenTo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written questions corrected on or before the date specified. Date format yyyy-mm-dd',
        }),
      ),
      searchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Written questions / statements containing the search term specified, searches item content',
        }),
      ),
      uIN: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Written questions / statements with the uin specified',
        }),
      ),
      answeringBodies: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Written questions / statements relating to the answering bodies with the IDs specified',
        }),
      ),
      members: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Written questions / statements relating to the members with the IDs specified',
        }),
      ),
      house: Schema.optionalKey(HouseEnumSchema),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to skip, default is 0' }),
      ),
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to take, default is 20' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuestionsViewModelSearchResultSchema),
})

export const getApiWrittenquestionsQuestionsDateUinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Written question on date specified' }),
      uin: Schema.NullOr(Schema.String).annotate({
        description: 'Written question with uid specified',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the results' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuestionsViewModelItemSchema),
})

export const getApiWrittenquestionsQuestionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'written question with ID specified' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the result' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuestionsViewModelItemSchema),
})

export const getApiWrittenstatementsStatementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      madeWhenFrom: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written statements made on or after the date specified. Date format yyyy-mm-dd',
        }),
      ),
      madeWhenTo: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Written statements made on or before the date specified. Date format yyyy-mm-dd',
        }),
      ),
      searchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Written questions / statements containing the search term specified, searches item content',
        }),
      ),
      uIN: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Written questions / statements with the uin specified',
        }),
      ),
      answeringBodies: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Written questions / statements relating to the answering bodies with the IDs specified',
        }),
      ),
      members: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Written questions / statements relating to the members with the IDs specified',
        }),
      ),
      house: Schema.optionalKey(HouseEnumSchema),
      skip: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to skip, default is 0' }),
      ),
      take: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
            ),
          ),
        ).annotate({ description: 'Number of records to take, default is 20' }),
      ),
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the results' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatementsViewModelSearchResultSchema),
})

export const getApiWrittenstatementsStatementsDateUinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Written statement on date specified' }),
      uin: Schema.NullOr(Schema.String).annotate({
        description: 'Written statement with uid specified',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the results' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatementsViewModelItemSchema),
})

export const getApiWrittenstatementsStatementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Written statement with ID specified' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expandMember: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ description: 'Expand the details of Members in the results' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StatementsViewModelSearchResultSchema),
})
