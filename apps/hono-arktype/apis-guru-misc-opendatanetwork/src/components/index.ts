import { type } from 'arktype'

export const DataAvailabilitySchema = type('unknown')

export type DataAvailability = typeof DataAvailabilitySchema.infer

export const DataConstraintsSchema = type('unknown')

export type DataConstraints = typeof DataConstraintsSchema.infer

export const DataValuesSchema = type('unknown')

export type DataValues = typeof DataValuesSchema.infer

export const EntityLookupSchema = type('unknown')

export type EntityLookup = typeof EntityLookupSchema.infer

export const EntityRelationshipsSchema = type('unknown')

export type EntityRelationships = typeof EntityRelationshipsSchema.infer

export const MapCreationSchema = type('unknown')

export type MapCreation = typeof MapCreationSchema.infer

export const SearchDatasetsSchema = type('unknown')

export type SearchDatasets = typeof SearchDatasetsSchema.infer

export const SearchQuestionsSchema = type('unknown')

export type SearchQuestions = typeof SearchQuestionsSchema.infer

export const SuggestionsSchema = type('unknown')

export type Suggestions = typeof SuggestionsSchema.infer
