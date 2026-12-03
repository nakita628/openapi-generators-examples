import { type } from 'arktype'

export const AutocompleteSchema = type({ input: 'string[]' })

export type AutocompleteSchema = typeof AutocompleteSchema.infer

export const CategorySchema = type({
  description: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  label: 'string',
  parent_id: 'string',
})

export type CategorySchema = typeof CategorySchema.infer

export const Properties4Schema = type({ name: 'string' })

export type Properties4Schema = typeof Properties4Schema.infer

export const CrsSchema = type({ properties: Properties4Schema, type: 'string' })

export type CrsSchema = typeof CrsSchema.infer

export const ParametersSchema = type({ category: type(CategorySchema).array() })

export type ParametersSchema = typeof ParametersSchema.infer

export const DataSchema = type({
  description: 'string',
  groups: 'string[]',
  id: 'string',
  name: 'string',
  parameters: ParametersSchema,
  periods: 'string[]',
  slug: 'string',
  version: 'string',
})

export type DataSchema = typeof DataSchema.infer

export const Location1Schema = type({
  areatype: 'string',
  latitude: 'number',
  longitude: 'number',
  radius: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  type: 'string',
  units: 'string',
})

export type Location1Schema = typeof Location1Schema.infer

export const UnitsSchema = type({
  '$100k-125k': 'string',
  '$10k-15k': 'string',
  '$125k-150k': 'string',
  '$150k-175k': 'string',
  '$15k-20k': 'string',
  '$175k-200k': 'string',
  '$200k-250k': 'string',
  '$20k-25k': 'string',
  '$250k-300k': 'string',
  '$25k-30k': 'string',
  '$300k-400k': 'string',
  '$30k-35k': 'string',
  '$35k-40k': 'string',
  '$400k-500k': 'string',
  '$40k-50k': 'string',
  '$500k-750k': 'string',
  '$50k-60k': 'string',
  '$60k-70k': 'string',
  '$70k-80k': 'string',
  '$750k-1M': 'string',
  '$80k-90k': 'string',
  '$90k-100k': 'string',
  'Median Home Value': 'string',
  'Over $1M': 'string',
  'Owner Occupied Households': 'string',
  'Under $10k': 'string',
  'context.households': 'string',
  'context.landarea': 'string',
})

export type UnitsSchema = typeof UnitsSchema.infer

export const MetadataSchema = type({
  datetime: 'string[][]',
  display_groups: 'string[][]',
  units: UnitsSchema,
})

export type MetadataSchema = typeof MetadataSchema.infer

export const Data1Schema = type({
  data: 'string[][]',
  location: Location1Schema,
  location_index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  metadata: MetadataSchema,
})

export type Data1Schema = typeof Data1Schema.infer

export const GeometrySchema = type({ coordinates: 'number[][]', type: 'string' })

export type GeometrySchema = typeof GeometrySchema.infer

export const Properties1Schema = type({
  'AFFGEOID?': 'string',
  ALAND: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AWATER?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'BLKGRPCE?': 'string',
  'CBSAFP?': 'string',
  'CLASSFP?': 'string',
  'COUNTYFP?': 'string',
  'COUNTYNS?': 'string',
  'CSAFP?': 'string',
  'DIVISION?': 'string',
  'FUNCSTAT?': 'string',
  'GEOID?': 'string',
  'INTPTLAT?': 'string',
  'INTPTLON?': 'string',
  'LSAD?': 'string',
  'MEMI?': 'string',
  'METDIVFP?': 'string',
  'MTFCC?': 'string',
  'NAME?': 'string',
  'NAMELSAD?': 'string',
  'PCICBSA?': 'string',
  'PCINECTA?': 'string',
  'PLACEFP?': 'string',
  'PLACENS?': 'string',
  'POPULATION?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'POP_SQMI?': 'number',
  'PO_NAME?': 'string',
  'REGION?': 'string',
  'SQMI?': 'number',
  'STATE?': 'string',
  'STATEFP?': 'string',
  'STATENS?': 'string',
  'STUSPS?': 'string',
  'Shape_Area?': 'number',
  'Shape_Leng?': 'number',
  'TRACTCE?': 'string',
  'ZIP_CODE?': 'string',
})

export type Properties1Schema = typeof Properties1Schema.infer

export const PropertiesSchema = type({
  _properties: Properties1Schema,
  altname: 'string',
  autocomplete: AutocompleteSchema,
  calculated_area_sq_meters: 'number',
  name: 'string',
  region_id: 'string',
  regiontype: 'string',
  state_code: 'string',
  timestamp: 'string',
})

export type PropertiesSchema = typeof PropertiesSchema.infer

export const Data2Schema = type({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: 'string',
})

export type Data2Schema = typeof Data2Schema.infer

export const Location3Schema = type({
  areatype: 'string',
  latitude: 'number',
  longitude: 'number',
  radius: 'string',
  type: 'string',
  units: 'string',
})

export type Location3Schema = typeof Location3Schema.infer

export const Properties2Schema = type({
  calculated_area_sq_meters: 'number',
  location: Location3Schema,
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Properties2Schema = typeof Properties2Schema.infer

export const FeatureSchema = type({
  geometry: GeometrySchema,
  properties: Properties2Schema,
  type: 'string',
})

export type FeatureSchema = typeof FeatureSchema.infer

export const Data3Schema = type({ features: type(FeatureSchema).array(), type: 'string' })

export type Data3Schema = typeof Data3Schema.infer

export const Properties3Schema = type({
  bearing: 'string',
  roadname: 'string',
  segment_id: 'string',
  state: 'string',
})

export type Properties3Schema = typeof Properties3Schema.infer

export const Feature1Schema = type({
  geometry: GeometrySchema,
  properties: Properties3Schema,
  type: 'string',
})

export type Feature1Schema = typeof Feature1Schema.infer

export const Data4Schema = type({
  crs: CrsSchema,
  features: type(Feature1Schema).array(),
  type: 'string',
})

export type Data4Schema = typeof Data4Schema.infer

export const Metadata1Schema = type({
  bearing: 'string',
  columns: 'string[]',
  name: 'string',
  rows: 'string[]',
  segment_id: 'string',
  state: 'string',
})

export type Metadata1Schema = typeof Metadata1Schema.infer

export const RoadsegmentSchema = type({ coordinates: 'number[][]', type: 'string' })

export type RoadsegmentSchema = typeof RoadsegmentSchema.infer

export const StatsSchema = type({
  aadt: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type StatsSchema = typeof StatsSchema.infer

export const Data5Schema = type({
  data: type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).array(),
  metadata: Metadata1Schema,
  roadsegment: RoadsegmentSchema,
  stats: StatsSchema,
})

export type Data5Schema = typeof Data5Schema.infer

export const DatumSchema = type({
  description: 'string',
  id: 'string',
  name: 'string',
  version: 'string',
})

export type DatumSchema = typeof DatumSchema.infer

export const DescribeOccupationInsightSchema = type({ data: DataSchema })

export type DescribeOccupationInsightSchema = typeof DescribeOccupationInsightSchema.infer

export const Describetheregionwithin5minutedriveTimeofageographicpointSchema = type({
  data: Data3Schema,
})

export type Describetheregionwithin5minutedriveTimeofageographicpointSchema =
  typeof Describetheregionwithin5minutedriveTimeofageographicpointSchema.infer

export const FetchAdministrativeRegionsusingLatLngSchema = type({ data: type(Data2Schema).array() })

export type FetchAdministrativeRegionsusingLatLngSchema =
  typeof FetchAdministrativeRegionsusingLatLngSchema.infer

export const Homevalueswithin1miRadiusofLocationSchema = type({ data: type(Data1Schema).array() })

export type Homevalueswithin1miRadiusofLocationSchema =
  typeof Homevalueswithin1miRadiusofLocationSchema.infer

export const ListAllLocalInsightsSchema = type({ data: type(DatumSchema).array() })

export type ListAllLocalInsightsSchema = typeof ListAllLocalInsightsSchema.infer

export const SearchRoadSegmentsSchema = type({ data: Data4Schema })

export type SearchRoadSegmentsSchema = typeof SearchRoadSegmentsSchema.infer

export const VehicleTrafficCountsforRoadSegmentSchema = type({ data: type(Data5Schema).array() })

export type VehicleTrafficCountsforRoadSegmentSchema =
  typeof VehicleTrafficCountsforRoadSegmentSchema.infer

export const LocationArraySchema = type({
  areatype: 'string',
  latitude: 'number',
  longitude: 'number',
  radius: 'string',
  type: 'string',
  units: 'string',
})

export type LocationArraySchema = typeof LocationArraySchema.infer

export const LocationArray2Schema = type({
  region_id: 'string',
  regiontype: 'string',
  type: 'string',
})

export type LocationArray2Schema = typeof LocationArray2Schema.infer
