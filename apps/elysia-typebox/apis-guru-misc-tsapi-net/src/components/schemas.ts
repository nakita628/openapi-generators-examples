import { t } from 'elysia'

export const AltLabelModeSchema = t.UnionEnum([1, 2], { default: undefined })

export const AltLabelSchema = t.Object(
  {
    langIdent: t.Optional(t.Union([t.String(), t.Null()])),
    mode: t.Optional(AltLabelModeSchema),
    text: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParentRefSchema = t.Object(
  {
    parentValueIdent: t.Optional(t.Union([t.String(), t.Null()])),
    parentVariableIdent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DataItemSchema = t.Object(
  {
    ident: t.Optional(t.Union([t.String(), t.Null()])),
    parentIdent: t.Optional(t.Union([ParentRefSchema, t.Null()])),
    values: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const LevelSchema = t.Object(
  { ident: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const HierarchicalInterviewSchema = t.Recursive((Self) =>
  t.Object(
    {
      dataItems: t.Optional(t.Union([t.Array(DataItemSchema), t.Null()])),
      hierarchicalInterviews: t.Optional(t.Union([t.Array(Self), t.Null()])),
      ident: t.Optional(t.Union([t.String(), t.Null()])),
      level: t.Optional(t.Union([LevelSchema, t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const LanguageSchema = t.Recursive((Self) =>
  t.Object(
    {
      ident: t.Optional(t.Union([t.String(), t.Null()])),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      subLanguages: t.Optional(t.Union([t.Array(Self), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const LabelSchema = t.Object(
  {
    altLabels: t.Optional(t.Union([t.Array(AltLabelSchema), t.Null()])),
    text: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParentTypeSchema = t.UnionEnum([1, 2, 3], { default: undefined })

export const VariableTypeSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8], { default: undefined })

export const UseTypeSchema = t.UnionEnum([1, 2, 3, 4], { default: undefined })

export const ValueRangeSchema = t.Object(
  {
    from: t.Optional(t.Union([t.String(), t.Null()])),
    to: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ValueSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    ident: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([LabelSchema, t.Null()])),
    score: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const VariableValuesSchema = t.Object(
  {
    range: t.Optional(t.Union([ValueRangeSchema, t.Null()])),
    values: t.Optional(t.Union([t.Array(ValueSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const VariableSchema = t.Recursive((Self) =>
  t.Object(
    {
      ident: t.Optional(t.Union([t.String(), t.Null()])),
      label: t.Optional(t.Union([LabelSchema, t.Null()])),
      maxResponses: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      parentType: t.Optional(ParentTypeSchema),
      questions: t.Optional(t.Union([t.Array(Self), t.Null()])),
      type: t.Optional(VariableTypeSchema),
      use: t.Optional(UseTypeSchema),
      variableValues: t.Optional(t.Union([VariableValuesSchema, t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const SurveyMetadataBaseSchema = t.Object(
  {
    interviewCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    variables: t.Optional(t.Union([t.Array(VariableSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParentDetailsSchema = t.Object(
  {
    level: t.Optional(t.Union([t.String(), t.Null()])),
    linkVar: t.Optional(t.Union([t.String(), t.Null()])),
    ordered: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const HierarchySchema = t.Object(
  {
    ident: t.Optional(t.Union([t.String(), t.Null()])),
    metadata: t.Optional(t.Union([SurveyMetadataBaseSchema, t.Null()])),
    parent: t.Optional(t.Union([ParentDetailsSchema, t.Null()])),
  },
  { additionalProperties: false },
)

export const InterviewSchema = t.Object(
  {
    dataItems: t.Optional(t.Union([t.Array(DataItemSchema), t.Null()])),
    hierarchicalInterviews: t.Optional(t.Union([t.Array(HierarchicalInterviewSchema), t.Null()])),
    ident: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SurveyDetailSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SurveyMetadataSchema = t.Object(
  {
    hierarchies: t.Optional(t.Union([t.Array(HierarchySchema), t.Null()])),
    interviewCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    languages: t.Optional(t.Union([t.Array(LanguageSchema), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    variables: t.Optional(t.Union([t.Array(VariableSchema), t.Null()])),
  },
  { additionalProperties: false },
)
