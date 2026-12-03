import { t } from 'elysia'

export const ArcSchema = t.Object(
  {
    dir: t.String({ title: 'Dir' }),
    end: t.Integer({ maximum: 9007199254740991, title: 'End' }),
    label: t.String({ title: 'Label' }),
    start: t.Integer({ maximum: 9007199254740991, title: 'Start' }),
    text: t.String({ title: 'Text' }),
  },
  { title: 'Arc' },
)

export const WordSchema = t.Object(
  { tag: t.String({ title: 'Tag' }), text: t.String({ title: 'Text' }) },
  { title: 'Word' },
)

export const DependenciesOutSchema = t.Object(
  { arcs: t.Array(ArcSchema, { title: 'Arcs' }), words: t.Array(WordSchema, { title: 'Words' }) },
  { title: 'DependenciesOut' },
)

export const EntityOutSchema = t.Object(
  {
    end: t.Integer({ maximum: 9007199254740991, title: 'End' }),
    start: t.Integer({ maximum: 9007199254740991, title: 'Start' }),
    text: t.String({ title: 'Text' }),
    type: t.String({ title: 'Type' }),
  },
  { title: 'EntityOut' },
)

export const EntitiesOutSchema = t.Object(
  { entities: t.Array(EntityOutSchema, { title: 'Entities' }) },
  { title: 'EntitiesOut' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const SentenceDependencyOutSchema = t.Object(
  { dependencies: DependenciesOutSchema, sentence: t.String({ title: 'Sentence' }) },
  { title: 'SentenceDependencyOut' },
)

export const SentenceDependenciesOutSchema = t.Object(
  {
    sentence_dependencies: t.Array(SentenceDependencyOutSchema, { title: 'Sentence Dependencies' }),
  },
  { title: 'SentenceDependenciesOut' },
)

export const UserRequestInSchema = t.Object(
  { text: t.String({ title: 'Text' }) },
  { title: 'UserRequestIn' },
)

export const VersionOutSchema = t.Object(
  { spacy: t.String({ title: 'Spacy' }) },
  { title: 'VersionOut' },
)
