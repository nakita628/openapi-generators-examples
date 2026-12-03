import * as z from 'zod'

export const AltLabelModeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ ref: 'AltLabelMode' })

export type AltLabelMode = z.infer<typeof AltLabelModeSchema>

export const AltLabelSchema = z
  .strictObject({
    langIdent: z.string().nullable().exactOptional(),
    mode: AltLabelModeSchema.exactOptional(),
    text: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AltLabel' })

export type AltLabel = z.infer<typeof AltLabelSchema>

export const ParentRefSchema = z
  .strictObject({
    parentValueIdent: z.string().nullable().exactOptional(),
    parentVariableIdent: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ParentRef' })

export type ParentRef = z.infer<typeof ParentRefSchema>

export const DataItemSchema = z
  .strictObject({
    ident: z.string().nullable().exactOptional(),
    parentIdent: ParentRefSchema.nullable().exactOptional(),
    values: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'DataItem' })

export type DataItem = z.infer<typeof DataItemSchema>

export const LevelSchema = z
  .strictObject({ ident: z.string().nullable().exactOptional() })
  .meta({ ref: 'Level' })

export type Level = z.infer<typeof LevelSchema>

type HierarchicalInterviewType = {
  dataItems?: z.infer<typeof DataItemSchema>[] | null
  hierarchicalInterviews?: HierarchicalInterviewType[] | null
  ident?: string | null
  level?: z.infer<typeof LevelSchema>
}

export const HierarchicalInterviewSchema: z.ZodType<HierarchicalInterviewType> = z
  .strictObject({
    dataItems: z.array(DataItemSchema).nullable().exactOptional(),
    hierarchicalInterviews: z
      .array(z.lazy(() => HierarchicalInterviewSchema))
      .nullable()
      .exactOptional(),
    ident: z.string().nullable().exactOptional(),
    level: LevelSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'HierarchicalInterview' })

export type HierarchicalInterview = z.infer<typeof HierarchicalInterviewSchema>

type LanguageType = {
  ident?: string | null
  name?: string | null
  subLanguages?: LanguageType[] | null
}

export const LanguageSchema: z.ZodType<LanguageType> = z
  .strictObject({
    ident: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    subLanguages: z
      .array(z.lazy(() => LanguageSchema))
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const LabelSchema = z
  .strictObject({
    altLabels: z.array(AltLabelSchema).nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const ParentTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({ ref: 'ParentType' })

export type ParentType = z.infer<typeof ParentTypeSchema>

export const VariableTypeSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
  ])
  .meta({ ref: 'VariableType' })

export type VariableType = z.infer<typeof VariableTypeSchema>

export const UseTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ ref: 'UseType' })

export type UseType = z.infer<typeof UseTypeSchema>

export const ValueRangeSchema = z
  .strictObject({
    from: z.string().nullable().exactOptional(),
    to: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ValueRange' })

export type ValueRange = z.infer<typeof ValueRangeSchema>

export const ValueSchema = z
  .strictObject({
    code: z.string().nullable().exactOptional(),
    ident: z.string().nullable().exactOptional(),
    label: LabelSchema.nullable().exactOptional(),
    score: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const VariableValuesSchema = z
  .strictObject({
    range: ValueRangeSchema.nullable().exactOptional(),
    values: z.array(ValueSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'VariableValues' })

export type VariableValues = z.infer<typeof VariableValuesSchema>

type VariableType2 = {
  ident?: string | null
  label?: z.infer<typeof LabelSchema>
  maxResponses?: number
  name?: string | null
  parentType?: z.infer<typeof ParentTypeSchema>
  questions?: VariableType2[] | null
  type?: z.infer<typeof VariableTypeSchema>
  use?: z.infer<typeof UseTypeSchema>
  variableValues?: z.infer<typeof VariableValuesSchema>
}

export const VariableSchema: z.ZodType<VariableType2> = z
  .strictObject({
    ident: z.string().nullable().exactOptional(),
    label: LabelSchema.nullable().exactOptional(),
    maxResponses: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
    parentType: ParentTypeSchema.exactOptional(),
    questions: z
      .array(z.lazy(() => VariableSchema))
      .nullable()
      .exactOptional(),
    type: VariableTypeSchema.exactOptional(),
    use: UseTypeSchema.exactOptional(),
    variableValues: VariableValuesSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'Variable' })

export type Variable = z.infer<typeof VariableSchema>

export const SurveyMetadataBaseSchema = z
  .strictObject({
    interviewCount: z.int32().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    variables: z.array(VariableSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SurveyMetadataBase' })

export type SurveyMetadataBase = z.infer<typeof SurveyMetadataBaseSchema>

export const ParentDetailsSchema = z
  .strictObject({
    level: z.string().nullable().exactOptional(),
    linkVar: z.string().nullable().exactOptional(),
    ordered: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ParentDetails' })

export type ParentDetails = z.infer<typeof ParentDetailsSchema>

export const HierarchySchema = z
  .strictObject({
    ident: z.string().nullable().exactOptional(),
    metadata: SurveyMetadataBaseSchema.nullable().exactOptional(),
    parent: ParentDetailsSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'Hierarchy' })

export type Hierarchy = z.infer<typeof HierarchySchema>

export const InterviewSchema = z
  .strictObject({
    dataItems: z.array(DataItemSchema).nullable().exactOptional(),
    hierarchicalInterviews: z.array(HierarchicalInterviewSchema).nullable().exactOptional(),
    ident: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Interview' })

export type Interview = z.infer<typeof InterviewSchema>

export const SurveyDetailSchema = z
  .strictObject({
    id: z.uuid().exactOptional(),
    name: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SurveyDetail' })

export type SurveyDetail = z.infer<typeof SurveyDetailSchema>

export const SurveyMetadataSchema = z
  .strictObject({
    hierarchies: z.array(HierarchySchema).nullable().exactOptional(),
    interviewCount: z.int32().exactOptional(),
    languages: z.array(LanguageSchema).nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    variables: z.array(VariableSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SurveyMetadata' })

export type SurveyMetadata = z.infer<typeof SurveyMetadataSchema>

export const BasicSecurityScheme = {
  description: 'Basic Authorization header using the Bearer scheme.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
