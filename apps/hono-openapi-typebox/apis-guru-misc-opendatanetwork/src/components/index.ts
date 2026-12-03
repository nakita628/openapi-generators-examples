import { Type, type Static } from 'typebox'

export const DataAvailabilitySchema = Type.Any({ ref: 'Data_Availability' })

export type DataAvailability = Static<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = Type.Any({ ref: 'Data_Constraints' })

export type DataConstraints = Static<typeof DataConstraintsSchema>

export const DataValuesSchema = Type.Any({ ref: 'Data_Values' })

export type DataValues = Static<typeof DataValuesSchema>

export const EntityLookupSchema = Type.Any({ ref: 'Entity_Lookup' })

export type EntityLookup = Static<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = Type.Any({ ref: 'Entity_Relationships' })

export type EntityRelationships = Static<typeof EntityRelationshipsSchema>

export const MapCreationSchema = Type.Any({ ref: 'Map_Creation' })

export type MapCreation = Static<typeof MapCreationSchema>

export const SearchDatasetsSchema = Type.Any({ ref: 'Search_Datasets' })

export type SearchDatasets = Static<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = Type.Any({ ref: 'Search_Questions' })

export type SearchQuestions = Static<typeof SearchQuestionsSchema>

export const SuggestionsSchema = Type.Any({ ref: 'Suggestions' })

export type Suggestions = Static<typeof SuggestionsSchema>
