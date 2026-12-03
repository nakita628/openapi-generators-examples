import * as z from 'zod'

export const DataAvailabilitySchema = z.any()

export type DataAvailability = z.infer<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = z.any()

export type DataConstraints = z.infer<typeof DataConstraintsSchema>

export const DataValuesSchema = z.any()

export type DataValues = z.infer<typeof DataValuesSchema>

export const EntityLookupSchema = z.any()

export type EntityLookup = z.infer<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = z.any()

export type EntityRelationships = z.infer<typeof EntityRelationshipsSchema>

export const MapCreationSchema = z.any()

export type MapCreation = z.infer<typeof MapCreationSchema>

export const SearchDatasetsSchema = z.any()

export type SearchDatasets = z.infer<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = z.any()

export type SearchQuestions = z.infer<typeof SearchQuestionsSchema>

export const SuggestionsSchema = z.any()

export type Suggestions = z.infer<typeof SuggestionsSchema>
