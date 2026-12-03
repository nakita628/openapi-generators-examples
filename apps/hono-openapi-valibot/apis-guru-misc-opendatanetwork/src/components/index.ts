import * as v from 'valibot'

export const DataAvailabilitySchema = v.pipe(v.any(), v.metadata({ ref: 'Data_Availability' }))

export type DataAvailability = v.InferOutput<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = v.pipe(v.any(), v.metadata({ ref: 'Data_Constraints' }))

export type DataConstraints = v.InferOutput<typeof DataConstraintsSchema>

export const DataValuesSchema = v.pipe(v.any(), v.metadata({ ref: 'Data_Values' }))

export type DataValues = v.InferOutput<typeof DataValuesSchema>

export const EntityLookupSchema = v.pipe(v.any(), v.metadata({ ref: 'Entity_Lookup' }))

export type EntityLookup = v.InferOutput<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Entity_Relationships' }),
)

export type EntityRelationships = v.InferOutput<typeof EntityRelationshipsSchema>

export const MapCreationSchema = v.pipe(v.any(), v.metadata({ ref: 'Map_Creation' }))

export type MapCreation = v.InferOutput<typeof MapCreationSchema>

export const SearchDatasetsSchema = v.pipe(v.any(), v.metadata({ ref: 'Search_Datasets' }))

export type SearchDatasets = v.InferOutput<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = v.pipe(v.any(), v.metadata({ ref: 'Search_Questions' }))

export type SearchQuestions = v.InferOutput<typeof SearchQuestionsSchema>

export const SuggestionsSchema = v.pipe(v.any(), v.metadata({ ref: 'Suggestions' }))

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>
