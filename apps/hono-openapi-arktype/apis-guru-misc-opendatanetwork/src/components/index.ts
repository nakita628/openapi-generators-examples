import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DataAvailabilitySchema = type('unknown').configure({ ref: 'Data_Availability' })

export type DataAvailability = typeof DataAvailabilitySchema.infer

export const DataConstraintsSchema = type('unknown').configure({ ref: 'Data_Constraints' })

export type DataConstraints = typeof DataConstraintsSchema.infer

export const DataValuesSchema = type('unknown').configure({ ref: 'Data_Values' })

export type DataValues = typeof DataValuesSchema.infer

export const EntityLookupSchema = type('unknown').configure({ ref: 'Entity_Lookup' })

export type EntityLookup = typeof EntityLookupSchema.infer

export const EntityRelationshipsSchema = type('unknown').configure({ ref: 'Entity_Relationships' })

export type EntityRelationships = typeof EntityRelationshipsSchema.infer

export const MapCreationSchema = type('unknown').configure({ ref: 'Map_Creation' })

export type MapCreation = typeof MapCreationSchema.infer

export const SearchDatasetsSchema = type('unknown').configure({ ref: 'Search_Datasets' })

export type SearchDatasets = typeof SearchDatasetsSchema.infer

export const SearchQuestionsSchema = type('unknown').configure({ ref: 'Search_Questions' })

export type SearchQuestions = typeof SearchQuestionsSchema.infer

export const SuggestionsSchema = type('unknown').configure({ ref: 'Suggestions' })

export type Suggestions = typeof SuggestionsSchema.infer
