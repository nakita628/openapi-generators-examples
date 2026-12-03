import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AltLabelModeSchema = type('1 | 2').configure({ ref: 'AltLabelMode' })

export type AltLabelMode = typeof AltLabelModeSchema.infer

export const AltLabelSchema = type({
  'langIdent?': 'string | null',
  'mode?': AltLabelModeSchema,
  'text?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'AltLabel' })

export type AltLabel = typeof AltLabelSchema.infer

export const ParentRefSchema = type({
  'parentValueIdent?': 'string | null',
  'parentVariableIdent?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ParentRef' })

export type ParentRef = typeof ParentRefSchema.infer

export const DataItemSchema = type({
  'ident?': 'string | null',
  'parentIdent?': type(ParentRefSchema).or('null'),
  'values?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'DataItem' })

export type DataItem = typeof DataItemSchema.infer

export const LevelSchema = type({ 'ident?': 'string | null', '+': 'reject' }).configure({
  ref: 'Level',
})

export type Level = typeof LevelSchema.infer

export const HierarchicalInterviewSchema = scope({
  DataItemSchema: DataItemSchema,
  LevelSchema: LevelSchema,
  HierarchicalInterviewSchema: {
    'dataItems?': 'DataItemSchema[] | null',
    'hierarchicalInterviews?': 'HierarchicalInterviewSchema[] | null',
    'ident?': 'string | null',
    'level?': 'LevelSchema | null',
    '+': 'reject',
  },
})
  .export()
  .HierarchicalInterviewSchema.configure({ ref: 'HierarchicalInterview' })

export type HierarchicalInterview = typeof HierarchicalInterviewSchema.infer

export const LanguageSchema = scope({
  LanguageSchema: {
    'ident?': 'string | null',
    'name?': 'string | null',
    'subLanguages?': 'LanguageSchema[] | null',
    '+': 'reject',
  },
})
  .export()
  .LanguageSchema.configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const LabelSchema = type({
  'altLabels?': type(type(AltLabelSchema).array()).or('null'),
  'text?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const ParentTypeSchema = type('1 | 2 | 3').configure({ ref: 'ParentType' })

export type ParentType = typeof ParentTypeSchema.infer

export const VariableTypeSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8').configure({
  ref: 'VariableType',
})

export type VariableType = typeof VariableTypeSchema.infer

export const UseTypeSchema = type('1 | 2 | 3 | 4').configure({ ref: 'UseType' })

export type UseType = typeof UseTypeSchema.infer

export const ValueRangeSchema = type({
  'from?': 'string | null',
  'to?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ValueRange' })

export type ValueRange = typeof ValueRangeSchema.infer

export const ValueSchema = type({
  'code?': 'string | null',
  'ident?': 'string | null',
  'label?': type(LabelSchema).or('null'),
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'Value' })

export type Value = typeof ValueSchema.infer

export const VariableValuesSchema = type({
  'range?': type(ValueRangeSchema).or('null'),
  'values?': type(type(ValueSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'VariableValues' })

export type VariableValues = typeof VariableValuesSchema.infer

export const VariableSchema = scope({
  LabelSchema: LabelSchema,
  ParentTypeSchema: ParentTypeSchema,
  VariableTypeSchema: VariableTypeSchema,
  UseTypeSchema: UseTypeSchema,
  VariableValuesSchema: VariableValuesSchema,
  VariableSchema: {
    'ident?': 'string | null',
    'label?': 'LabelSchema | null',
    'maxResponses?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'parentType?': 'ParentTypeSchema',
    'questions?': 'VariableSchema[] | null',
    'type?': 'VariableTypeSchema',
    'use?': 'UseTypeSchema',
    'variableValues?': 'VariableValuesSchema | null',
    '+': 'reject',
  },
})
  .export()
  .VariableSchema.configure({ ref: 'Variable' })

export type Variable = typeof VariableSchema.infer

export const SurveyMetadataBaseSchema = type({
  'interviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'name?': 'string | null',
  'title?': 'string | null',
  'variables?': type(type(VariableSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SurveyMetadataBase' })

export type SurveyMetadataBase = typeof SurveyMetadataBaseSchema.infer

export const ParentDetailsSchema = type({
  'level?': 'string | null',
  'linkVar?': 'string | null',
  'ordered?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ParentDetails' })

export type ParentDetails = typeof ParentDetailsSchema.infer

export const HierarchySchema = type({
  'ident?': 'string | null',
  'metadata?': type(SurveyMetadataBaseSchema).or('null'),
  'parent?': type(ParentDetailsSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'Hierarchy' })

export type Hierarchy = typeof HierarchySchema.infer

export const InterviewSchema = type({
  'dataItems?': type(type(DataItemSchema).array()).or('null'),
  'hierarchicalInterviews?': type(type(HierarchicalInterviewSchema).array()).or('null'),
  'ident?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Interview' })

export type Interview = typeof InterviewSchema.infer

export const SurveyDetailSchema = type({
  'id?': 'string.uuid',
  'name?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SurveyDetail' })

export type SurveyDetail = typeof SurveyDetailSchema.infer

export const SurveyMetadataSchema = type({
  'hierarchies?': type(type(HierarchySchema).array()).or('null'),
  'interviewCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'languages?': type(type(LanguageSchema).array()).or('null'),
  'name?': 'string | null',
  'title?': 'string | null',
  'variables?': type(type(VariableSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'SurveyMetadata' })

export type SurveyMetadata = typeof SurveyMetadataSchema.infer

export const BasicSecurityScheme = {
  description: 'Basic Authorization header using the Bearer scheme.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
