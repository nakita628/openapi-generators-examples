import * as v from 'valibot'

export const DataAvailabilitySchema = v.any()

export type DataAvailability = v.InferOutput<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = v.any()

export type DataConstraints = v.InferOutput<typeof DataConstraintsSchema>

export const DataValuesSchema = v.any()

export type DataValues = v.InferOutput<typeof DataValuesSchema>

export const EntityLookupSchema = v.any()

export type EntityLookup = v.InferOutput<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = v.any()

export type EntityRelationships = v.InferOutput<typeof EntityRelationshipsSchema>

export const MapCreationSchema = v.any()

export type MapCreation = v.InferOutput<typeof MapCreationSchema>

export const SearchDatasetsSchema = v.any()

export type SearchDatasets = v.InferOutput<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = v.any()

export type SearchQuestions = v.InferOutput<typeof SearchQuestionsSchema>

export const SuggestionsSchema = v.any()

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>
