import { Type, type Static } from 'typebox'

export const DataAvailabilitySchema = Type.Any()

export type DataAvailability = Static<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = Type.Any()

export type DataConstraints = Static<typeof DataConstraintsSchema>

export const DataValuesSchema = Type.Any()

export type DataValues = Static<typeof DataValuesSchema>

export const EntityLookupSchema = Type.Any()

export type EntityLookup = Static<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = Type.Any()

export type EntityRelationships = Static<typeof EntityRelationshipsSchema>

export const MapCreationSchema = Type.Any()

export type MapCreation = Static<typeof MapCreationSchema>

export const SearchDatasetsSchema = Type.Any()

export type SearchDatasets = Static<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = Type.Any()

export type SearchQuestions = Static<typeof SearchQuestionsSchema>

export const SuggestionsSchema = Type.Any()

export type Suggestions = Static<typeof SuggestionsSchema>
