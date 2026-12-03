import { Schema } from 'effect'

export const DataAvailabilitySchema = Schema.Unknown.annotate({ identifier: 'Data_Availability' })

export type DataAvailability = Schema.Schema.Type<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = Schema.Unknown.annotate({ identifier: 'Data_Constraints' })

export type DataConstraints = Schema.Schema.Type<typeof DataConstraintsSchema>

export const DataValuesSchema = Schema.Unknown.annotate({ identifier: 'Data_Values' })

export type DataValues = Schema.Schema.Type<typeof DataValuesSchema>

export const EntityLookupSchema = Schema.Unknown.annotate({ identifier: 'Entity_Lookup' })

export type EntityLookup = Schema.Schema.Type<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = Schema.Unknown.annotate({
  identifier: 'Entity_Relationships',
})

export type EntityRelationships = Schema.Schema.Type<typeof EntityRelationshipsSchema>

export const MapCreationSchema = Schema.Unknown.annotate({ identifier: 'Map_Creation' })

export type MapCreation = Schema.Schema.Type<typeof MapCreationSchema>

export const SearchDatasetsSchema = Schema.Unknown.annotate({ identifier: 'Search_Datasets' })

export type SearchDatasets = Schema.Schema.Type<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = Schema.Unknown.annotate({ identifier: 'Search_Questions' })

export type SearchQuestions = Schema.Schema.Type<typeof SearchQuestionsSchema>

export const SuggestionsSchema = Schema.Unknown.annotate({ identifier: 'Suggestions' })

export type Suggestions = Schema.Schema.Type<typeof SuggestionsSchema>
