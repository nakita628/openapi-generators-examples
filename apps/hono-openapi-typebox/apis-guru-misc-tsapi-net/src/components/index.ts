import { Type, type Static } from 'typebox'

export const AltLabelModeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'AltLabelMode',
})

export type AltLabelMode = Static<typeof AltLabelModeSchema>

export const AltLabelSchema = Type.Object(
  {
    langIdent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mode: Type.Optional(AltLabelModeSchema),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AltLabel', additionalProperties: false },
)

export type AltLabel = Static<typeof AltLabelSchema>

export const ParentRefSchema = Type.Object(
  {
    parentValueIdent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parentVariableIdent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ParentRef', additionalProperties: false },
)

export type ParentRef = Static<typeof ParentRefSchema>

export const DataItemSchema = Type.Object(
  {
    ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parentIdent: Type.Optional(Type.Union([ParentRefSchema, Type.Null()])),
    values: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'DataItem', additionalProperties: false },
)

export type DataItem = Static<typeof DataItemSchema>

export const LevelSchema = Type.Object(
  { ident: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'Level', additionalProperties: false },
)

export type Level = Static<typeof LevelSchema>

export const HierarchicalInterviewSchema = Type.Cyclic(
  {
    HierarchicalInterviewSchema: Type.Object(
      {
        dataItems: Type.Optional(Type.Union([Type.Array(DataItemSchema), Type.Null()])),
        hierarchicalInterviews: Type.Optional(
          Type.Union([Type.Array(Type.Ref('HierarchicalInterviewSchema')), Type.Null()]),
        ),
        ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        level: Type.Optional(Type.Union([LevelSchema, Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'HierarchicalInterviewSchema',
  { ref: 'HierarchicalInterview' },
)

export type HierarchicalInterview = Static<typeof HierarchicalInterviewSchema>

export const LanguageSchema = Type.Cyclic(
  {
    LanguageSchema: Type.Object(
      {
        ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        subLanguages: Type.Optional(
          Type.Union([Type.Array(Type.Ref('LanguageSchema')), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'LanguageSchema',
  { ref: 'Language' },
)

export type Language = Static<typeof LanguageSchema>

export const LabelSchema = Type.Object(
  {
    altLabels: Type.Optional(Type.Union([Type.Array(AltLabelSchema), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Label', additionalProperties: false },
)

export type Label = Static<typeof LabelSchema>

export const ParentTypeSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'ParentType',
})

export type ParentType = Static<typeof ParentTypeSchema>

export const VariableTypeSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
  ],
  { ref: 'VariableType' },
)

export type VariableType = Static<typeof VariableTypeSchema>

export const UseTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'UseType' },
)

export type UseType = Static<typeof UseTypeSchema>

export const ValueRangeSchema = Type.Object(
  {
    from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ValueRange', additionalProperties: false },
)

export type ValueRange = Static<typeof ValueRangeSchema>

export const ValueSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([LabelSchema, Type.Null()])),
    score: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Value', additionalProperties: false },
)

export type Value = Static<typeof ValueSchema>

export const VariableValuesSchema = Type.Object(
  {
    range: Type.Optional(Type.Union([ValueRangeSchema, Type.Null()])),
    values: Type.Optional(Type.Union([Type.Array(ValueSchema), Type.Null()])),
  },
  { ref: 'VariableValues', additionalProperties: false },
)

export type VariableValues = Static<typeof VariableValuesSchema>

export const VariableSchema = Type.Cyclic(
  {
    VariableSchema: Type.Object(
      {
        ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        label: Type.Optional(Type.Union([LabelSchema, Type.Null()])),
        maxResponses: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        parentType: Type.Optional(ParentTypeSchema),
        questions: Type.Optional(Type.Union([Type.Array(Type.Ref('VariableSchema')), Type.Null()])),
        type: Type.Optional(VariableTypeSchema),
        use: Type.Optional(UseTypeSchema),
        variableValues: Type.Optional(Type.Union([VariableValuesSchema, Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'VariableSchema',
  { ref: 'Variable' },
)

export type Variable = Static<typeof VariableSchema>

export const SurveyMetadataBaseSchema = Type.Object(
  {
    interviewCount: Type.Optional(Type.Integer()),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    variables: Type.Optional(Type.Union([Type.Array(VariableSchema), Type.Null()])),
  },
  { ref: 'SurveyMetadataBase', additionalProperties: false },
)

export type SurveyMetadataBase = Static<typeof SurveyMetadataBaseSchema>

export const ParentDetailsSchema = Type.Object(
  {
    level: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    linkVar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ordered: Type.Optional(Type.Boolean()),
  },
  { ref: 'ParentDetails', additionalProperties: false },
)

export type ParentDetails = Static<typeof ParentDetailsSchema>

export const HierarchySchema = Type.Object(
  {
    ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(Type.Union([SurveyMetadataBaseSchema, Type.Null()])),
    parent: Type.Optional(Type.Union([ParentDetailsSchema, Type.Null()])),
  },
  { ref: 'Hierarchy', additionalProperties: false },
)

export type Hierarchy = Static<typeof HierarchySchema>

export const InterviewSchema = Type.Object(
  {
    dataItems: Type.Optional(Type.Union([Type.Array(DataItemSchema), Type.Null()])),
    hierarchicalInterviews: Type.Optional(
      Type.Union([Type.Array(HierarchicalInterviewSchema), Type.Null()]),
    ),
    ident: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Interview', additionalProperties: false },
)

export type Interview = Static<typeof InterviewSchema>

export const SurveyDetailSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SurveyDetail', additionalProperties: false },
)

export type SurveyDetail = Static<typeof SurveyDetailSchema>

export const SurveyMetadataSchema = Type.Object(
  {
    hierarchies: Type.Optional(Type.Union([Type.Array(HierarchySchema), Type.Null()])),
    interviewCount: Type.Optional(Type.Integer()),
    languages: Type.Optional(Type.Union([Type.Array(LanguageSchema), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    variables: Type.Optional(Type.Union([Type.Array(VariableSchema), Type.Null()])),
  },
  { ref: 'SurveyMetadata', additionalProperties: false },
)

export type SurveyMetadata = Static<typeof SurveyMetadataSchema>

export const BasicSecurityScheme = {
  description: 'Basic Authorization header using the Bearer scheme.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
