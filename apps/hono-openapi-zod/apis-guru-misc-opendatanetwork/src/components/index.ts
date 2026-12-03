import * as z from 'zod'

export const DataAvailabilitySchema = z.any().meta({ ref: 'Data_Availability' })

export type DataAvailability = z.infer<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = z.any().meta({ ref: 'Data_Constraints' })

export type DataConstraints = z.infer<typeof DataConstraintsSchema>

export const DataValuesSchema = z.any().meta({ ref: 'Data_Values' })

export type DataValues = z.infer<typeof DataValuesSchema>

export const EntityLookupSchema = z.any().meta({ ref: 'Entity_Lookup' })

export type EntityLookup = z.infer<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = z.any().meta({ ref: 'Entity_Relationships' })

export type EntityRelationships = z.infer<typeof EntityRelationshipsSchema>

export const MapCreationSchema = z.any().meta({ ref: 'Map_Creation' })

export type MapCreation = z.infer<typeof MapCreationSchema>

export const SearchDatasetsSchema = z.any().meta({ ref: 'Search_Datasets' })

export type SearchDatasets = z.infer<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = z.any().meta({ ref: 'Search_Questions' })

export type SearchQuestions = z.infer<typeof SearchQuestionsSchema>

export const SuggestionsSchema = z.any().meta({ ref: 'Suggestions' })

export type Suggestions = z.infer<typeof SuggestionsSchema>
