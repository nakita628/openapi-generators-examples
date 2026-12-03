import { Schema } from 'effect'

export const DataAvailabilitySchema = Schema.Unknown

export type DataAvailability = Schema.Schema.Type<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = Schema.Unknown

export type DataConstraints = Schema.Schema.Type<typeof DataConstraintsSchema>

export const DataValuesSchema = Schema.Unknown

export type DataValues = Schema.Schema.Type<typeof DataValuesSchema>

export const EntityLookupSchema = Schema.Unknown

export type EntityLookup = Schema.Schema.Type<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = Schema.Unknown

export type EntityRelationships = Schema.Schema.Type<typeof EntityRelationshipsSchema>

export const MapCreationSchema = Schema.Unknown

export type MapCreation = Schema.Schema.Type<typeof MapCreationSchema>

export const SearchDatasetsSchema = Schema.Unknown

export type SearchDatasets = Schema.Schema.Type<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = Schema.Unknown

export type SearchQuestions = Schema.Schema.Type<typeof SearchQuestionsSchema>

export const SuggestionsSchema = Schema.Unknown

export type Suggestions = Schema.Schema.Type<typeof SuggestionsSchema>
