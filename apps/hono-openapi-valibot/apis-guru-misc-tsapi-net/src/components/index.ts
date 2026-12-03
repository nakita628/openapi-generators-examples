import * as v from 'valibot'

export const AltLabelModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.metadata({ ref: 'AltLabelMode' }),
)

export type AltLabelMode = v.InferOutput<typeof AltLabelModeSchema>

export const AltLabelSchema = v.pipe(
  v.partial(
    v.strictObject({
      langIdent: v.nullable(v.string()),
      mode: AltLabelModeSchema,
      text: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AltLabel' }),
)

export type AltLabel = v.InferOutput<typeof AltLabelSchema>

export const ParentRefSchema = v.pipe(
  v.partial(
    v.strictObject({
      parentValueIdent: v.nullable(v.string()),
      parentVariableIdent: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ParentRef' }),
)

export type ParentRef = v.InferOutput<typeof ParentRefSchema>

export const DataItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      ident: v.nullable(v.string()),
      parentIdent: v.nullable(ParentRefSchema),
      values: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'DataItem' }),
)

export type DataItem = v.InferOutput<typeof DataItemSchema>

export const LevelSchema = v.pipe(
  v.partial(v.strictObject({ ident: v.nullable(v.string()) })),
  v.metadata({ ref: 'Level' }),
)

export type Level = v.InferOutput<typeof LevelSchema>

type HierarchicalInterviewType = {
  dataItems?: (v.InferOutput<typeof DataItemSchema>[] | null) | undefined
  hierarchicalInterviews?: (HierarchicalInterviewType[] | null) | undefined
  ident?: (string | null) | undefined
  level?: v.InferOutput<typeof LevelSchema> | undefined
}

export const HierarchicalInterviewSchema: v.GenericSchema<HierarchicalInterviewType> = v.pipe(
  v.partial(
    v.strictObject({
      dataItems: v.nullable(v.array(DataItemSchema)),
      hierarchicalInterviews: v.nullable(v.array(v.lazy(() => HierarchicalInterviewSchema))),
      ident: v.nullable(v.string()),
      level: v.nullable(LevelSchema),
    }),
  ),
  v.metadata({ ref: 'HierarchicalInterview' }),
)

export type HierarchicalInterview = v.InferOutput<typeof HierarchicalInterviewSchema>

type LanguageType = {
  ident?: (string | null) | undefined
  name?: (string | null) | undefined
  subLanguages?: (LanguageType[] | null) | undefined
}

export const LanguageSchema: v.GenericSchema<LanguageType> = v.pipe(
  v.partial(
    v.strictObject({
      ident: v.nullable(v.string()),
      name: v.nullable(v.string()),
      subLanguages: v.nullable(v.array(v.lazy(() => LanguageSchema))),
    }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.strictObject({
      altLabels: v.nullable(v.array(AltLabelSchema)),
      text: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const ParentTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.metadata({ ref: 'ParentType' }),
)

export type ParentType = v.InferOutput<typeof ParentTypeSchema>

export const VariableTypeSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
  ]),
  v.metadata({ ref: 'VariableType' }),
)

export type VariableType = v.InferOutput<typeof VariableTypeSchema>

export const UseTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.metadata({ ref: 'UseType' }),
)

export type UseType = v.InferOutput<typeof UseTypeSchema>

export const ValueRangeSchema = v.pipe(
  v.partial(v.strictObject({ from: v.nullable(v.string()), to: v.nullable(v.string()) })),
  v.metadata({ ref: 'ValueRange' }),
)

export type ValueRange = v.InferOutput<typeof ValueRangeSchema>

export const ValueSchema = v.pipe(
  v.partial(
    v.strictObject({
      code: v.nullable(v.string()),
      ident: v.nullable(v.string()),
      label: v.nullable(LabelSchema),
      score: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const VariableValuesSchema = v.pipe(
  v.partial(
    v.strictObject({
      range: v.nullable(ValueRangeSchema),
      values: v.nullable(v.array(ValueSchema)),
    }),
  ),
  v.metadata({ ref: 'VariableValues' }),
)

export type VariableValues = v.InferOutput<typeof VariableValuesSchema>

type VariableType2 = {
  ident?: (string | null) | undefined
  label?: v.InferOutput<typeof LabelSchema> | undefined
  maxResponses?: number | undefined
  name?: (string | null) | undefined
  parentType?: v.InferOutput<typeof ParentTypeSchema> | undefined
  questions?: (VariableType2[] | null) | undefined
  type?: v.InferOutput<typeof VariableTypeSchema> | undefined
  use?: v.InferOutput<typeof UseTypeSchema> | undefined
  variableValues?: v.InferOutput<typeof VariableValuesSchema> | undefined
}

export const VariableSchema: v.GenericSchema<VariableType2> = v.pipe(
  v.partial(
    v.strictObject({
      ident: v.nullable(v.string()),
      label: v.nullable(LabelSchema),
      maxResponses: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.nullable(v.string()),
      parentType: ParentTypeSchema,
      questions: v.nullable(v.array(v.lazy(() => VariableSchema))),
      type: VariableTypeSchema,
      use: UseTypeSchema,
      variableValues: v.nullable(VariableValuesSchema),
    }),
  ),
  v.metadata({ ref: 'Variable' }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const SurveyMetadataBaseSchema = v.pipe(
  v.partial(
    v.strictObject({
      interviewCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      languages: v.nullable(v.array(LanguageSchema)),
      name: v.nullable(v.string()),
      title: v.nullable(v.string()),
      variables: v.nullable(v.array(VariableSchema)),
    }),
  ),
  v.metadata({ ref: 'SurveyMetadataBase' }),
)

export type SurveyMetadataBase = v.InferOutput<typeof SurveyMetadataBaseSchema>

export const ParentDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      level: v.nullable(v.string()),
      linkVar: v.nullable(v.string()),
      ordered: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ParentDetails' }),
)

export type ParentDetails = v.InferOutput<typeof ParentDetailsSchema>

export const HierarchySchema = v.pipe(
  v.partial(
    v.strictObject({
      ident: v.nullable(v.string()),
      metadata: v.nullable(SurveyMetadataBaseSchema),
      parent: v.nullable(ParentDetailsSchema),
    }),
  ),
  v.metadata({ ref: 'Hierarchy' }),
)

export type Hierarchy = v.InferOutput<typeof HierarchySchema>

export const InterviewSchema = v.pipe(
  v.partial(
    v.strictObject({
      dataItems: v.nullable(v.array(DataItemSchema)),
      hierarchicalInterviews: v.nullable(v.array(HierarchicalInterviewSchema)),
      ident: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Interview' }),
)

export type Interview = v.InferOutput<typeof InterviewSchema>

export const SurveyDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SurveyDetail' }),
)

export type SurveyDetail = v.InferOutput<typeof SurveyDetailSchema>

export const SurveyMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      hierarchies: v.nullable(v.array(HierarchySchema)),
      interviewCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      languages: v.nullable(v.array(LanguageSchema)),
      name: v.nullable(v.string()),
      title: v.nullable(v.string()),
      variables: v.nullable(v.array(VariableSchema)),
    }),
  ),
  v.metadata({ ref: 'SurveyMetadata' }),
)

export type SurveyMetadata = v.InferOutput<typeof SurveyMetadataSchema>

export const BasicSecurityScheme = {
  description: 'Basic Authorization header using the Bearer scheme.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
