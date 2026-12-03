import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AltLabelModeSchema = Schema.Literals([1, 2])

export type AltLabelMode = Schema.Schema.Type<typeof AltLabelModeSchema>

export const AltLabelSchema = Schema.StructWithRest(
  Schema.Struct({
    langIdent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mode: Schema.optionalKey(AltLabelModeSchema),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['langIdent', 'mode', 'text'].includes(key)),
  ),
)

export type AltLabel = Schema.Schema.Type<typeof AltLabelSchema>

export const ParentRefSchema = Schema.StructWithRest(
  Schema.Struct({
    parentValueIdent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentVariableIdent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['parentValueIdent', 'parentVariableIdent'].includes(key)),
  ),
)

export type ParentRef = Schema.Schema.Type<typeof ParentRefSchema>

export const DataItemSchema = Schema.StructWithRest(
  Schema.Struct({
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentIdent: Schema.optionalKey(Schema.NullOr(ParentRefSchema)),
    values: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ident', 'parentIdent', 'values'].includes(key)),
  ),
)

export type DataItem = Schema.Schema.Type<typeof DataItemSchema>

export const LevelSchema = Schema.StructWithRest(
  Schema.Struct({ ident: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ident'].includes(key))))

export type Level = Schema.Schema.Type<typeof LevelSchema>

type HierarchicalInterviewType = {
  dataItems?: readonly Schema.Schema.Type<typeof DataItemSchema>[] | null
  hierarchicalInterviews?: readonly HierarchicalInterviewType[] | null
  ident?: string | null
  level?: Schema.Schema.Type<typeof LevelSchema>
}

export const HierarchicalInterviewSchema: Schema.Codec<HierarchicalInterviewType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      dataItems: Schema.optionalKey(Schema.NullOr(Schema.Array(DataItemSchema))),
      hierarchicalInterviews: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => HierarchicalInterviewSchema))),
      ),
      ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
      level: Schema.optionalKey(Schema.NullOr(LevelSchema)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['dataItems', 'hierarchicalInterviews', 'ident', 'level'].includes(key),
      ),
    ),
  )

export type HierarchicalInterview = Schema.Schema.Type<typeof HierarchicalInterviewSchema>

type LanguageType = {
  ident?: string | null
  name?: string | null
  subLanguages?: readonly LanguageType[] | null
}

export const LanguageSchema: Schema.Codec<LanguageType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subLanguages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => LanguageSchema))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ident', 'name', 'subLanguages'].includes(key)),
  ),
)

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LabelSchema = Schema.StructWithRest(
  Schema.Struct({
    altLabels: Schema.optionalKey(Schema.NullOr(Schema.Array(AltLabelSchema))),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['altLabels', 'text'].includes(key)),
  ),
)

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const ParentTypeSchema = Schema.Literals([1, 2, 3])

export type ParentType = Schema.Schema.Type<typeof ParentTypeSchema>

export const VariableTypeSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8])

export type VariableType = Schema.Schema.Type<typeof VariableTypeSchema>

export const UseTypeSchema = Schema.Literals([1, 2, 3, 4])

export type UseType = Schema.Schema.Type<typeof UseTypeSchema>

export const ValueRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.optionalKey(Schema.NullOr(Schema.String)),
    to: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['from', 'to'].includes(key))),
)

export type ValueRange = Schema.Schema.Type<typeof ValueRangeSchema>

export const ValueSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(LabelSchema)),
    score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'ident', 'label', 'score'].includes(key)),
  ),
)

export type Value = Schema.Schema.Type<typeof ValueSchema>

export const VariableValuesSchema = Schema.StructWithRest(
  Schema.Struct({
    range: Schema.optionalKey(Schema.NullOr(ValueRangeSchema)),
    values: Schema.optionalKey(Schema.NullOr(Schema.Array(ValueSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['range', 'values'].includes(key)),
  ),
)

export type VariableValues = Schema.Schema.Type<typeof VariableValuesSchema>

type VariableType2 = {
  ident?: string | null
  label?: Schema.Schema.Type<typeof LabelSchema>
  maxResponses?: number
  name?: string | null
  parentType?: Schema.Schema.Type<typeof ParentTypeSchema>
  questions?: readonly VariableType2[] | null
  type?: Schema.Schema.Type<typeof VariableTypeSchema>
  use?: Schema.Schema.Type<typeof UseTypeSchema>
  variableValues?: Schema.Schema.Type<typeof VariableValuesSchema>
}

export const VariableSchema: Schema.Codec<VariableType2, unknown> = Schema.StructWithRest(
  Schema.Struct({
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(LabelSchema)),
    maxResponses: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parentType: Schema.optionalKey(ParentTypeSchema),
    questions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => VariableSchema))),
    ),
    type: Schema.optionalKey(VariableTypeSchema),
    use: Schema.optionalKey(UseTypeSchema),
    variableValues: Schema.optionalKey(Schema.NullOr(VariableValuesSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ident',
        'label',
        'maxResponses',
        'name',
        'parentType',
        'questions',
        'type',
        'use',
        'variableValues',
      ].includes(key),
    ),
  ),
)

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const SurveyMetadataBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    interviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    variables: Schema.optionalKey(Schema.NullOr(Schema.Array(VariableSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['interviewCount', 'languages', 'name', 'title', 'variables'].includes(key),
    ),
  ),
)

export type SurveyMetadataBase = Schema.Schema.Type<typeof SurveyMetadataBaseSchema>

export const ParentDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    level: Schema.optionalKey(Schema.NullOr(Schema.String)),
    linkVar: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ordered: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['level', 'linkVar', 'ordered'].includes(key)),
  ),
)

export type ParentDetails = Schema.Schema.Type<typeof ParentDetailsSchema>

export const HierarchySchema = Schema.StructWithRest(
  Schema.Struct({
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
    metadata: Schema.optionalKey(Schema.NullOr(SurveyMetadataBaseSchema)),
    parent: Schema.optionalKey(Schema.NullOr(ParentDetailsSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ident', 'metadata', 'parent'].includes(key)),
  ),
)

export type Hierarchy = Schema.Schema.Type<typeof HierarchySchema>

export const InterviewSchema = Schema.StructWithRest(
  Schema.Struct({
    dataItems: Schema.optionalKey(Schema.NullOr(Schema.Array(DataItemSchema))),
    hierarchicalInterviews: Schema.optionalKey(
      Schema.NullOr(Schema.Array(HierarchicalInterviewSchema)),
    ),
    ident: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dataItems', 'hierarchicalInterviews', 'ident'].includes(key),
    ),
  ),
)

export type Interview = Schema.Schema.Type<typeof InterviewSchema>

export const SurveyDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'title'].includes(key)),
  ),
)

export type SurveyDetail = Schema.Schema.Type<typeof SurveyDetailSchema>

export const SurveyMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    hierarchies: Schema.optionalKey(Schema.NullOr(Schema.Array(HierarchySchema))),
    interviewCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    languages: Schema.optionalKey(Schema.NullOr(Schema.Array(LanguageSchema))),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    variables: Schema.optionalKey(Schema.NullOr(Schema.Array(VariableSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hierarchies', 'interviewCount', 'languages', 'name', 'title', 'variables'].includes(key),
    ),
  ),
)

export type SurveyMetadata = Schema.Schema.Type<typeof SurveyMetadataSchema>

export const BasicSecurityScheme = {
  description: 'Basic Authorization header using the Bearer scheme.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getSurveysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SurveyDetailSchema)),
})

export const getSurveysSurveyIdInterviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ surveyId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
      maxLength: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InterviewSchema)),
})

export const getSurveysSurveyIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ surveyId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SurveyMetadataSchema),
})
