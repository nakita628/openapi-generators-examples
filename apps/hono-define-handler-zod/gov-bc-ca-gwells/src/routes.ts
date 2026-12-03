import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationStatusCodeSchema = z.object({
  code: z.string().meta({ readOnly: true }).exactOptional(),
  description: z.string().max(100),
})

export type ApplicationStatusCode = z.infer<typeof ApplicationStatusCodeSchema>

export const QualificationSchema = z.object({
  description: z.string().meta({ readOnly: true }).exactOptional(),
  well_class: z.string(),
})

export type Qualification = z.infer<typeof QualificationSchema>

export const SubactivitySchema = z.object({
  description: z.string().max(100),
  qualification_set: z.array(QualificationSchema).meta({ readOnly: true }).exactOptional(),
  registries_subactivity_code: z.string().meta({ readOnly: true }).exactOptional(),
})

export type Subactivity = z.infer<typeof SubactivitySchema>

export const ApplicationListSchema = z.object({
  cert_authority: z.string().meta({ readOnly: true }).exactOptional(),
  certificate: z.string().meta({ readOnly: true }).exactOptional(),
  current_status: ApplicationStatusCodeSchema.exactOptional(),
  display_status: z.string().meta({ readOnly: true }).exactOptional(),
  qualifications: z.array(QualificationSchema).meta({ readOnly: true }).exactOptional(),
  removal_date: z.iso.date().exactOptional(),
  subactivity: SubactivitySchema,
})

export type ApplicationList = z.infer<typeof ApplicationListSchema>

export const AquiferSchema = z.object({
  aquifer_id: z.int().meta({ readOnly: true }).exactOptional(),
  aquifer_name: z.string().max(100).exactOptional(),
  area: z.string().exactOptional(),
  demand: z.string().exactOptional(),
  demand_description: z.string().meta({ readOnly: true }).exactOptional(),
  known_water_use: z.string().exactOptional(),
  known_water_use_description: z.string().meta({ readOnly: true }).exactOptional(),
  litho_stratographic_unit: z.string().max(100).exactOptional(),
  location_description: z.string().max(100).exactOptional(),
  mapping_year: z
    .int()
    .min(1990)
    .max(2019)
    .meta({ description: 'Use the following format: ' })
    .exactOptional(),
  material: z.string().exactOptional(),
  material_description: z.string().meta({ readOnly: true }).exactOptional(),
  notes: z.string().max(2000).exactOptional(),
  productivity: z.string().exactOptional(),
  productivity_description: z.string().meta({ readOnly: true }).exactOptional(),
  quality_concern: z.string().exactOptional(),
  quality_concern_description: z.string().meta({ readOnly: true }).exactOptional(),
  subtype: z.string().exactOptional(),
  subtype_description: z.string().meta({ readOnly: true }).exactOptional(),
  vulnerability: z.string().exactOptional(),
  vulnerability_description: z.string().meta({ readOnly: true }).exactOptional(),
})

export type Aquifer = z.infer<typeof AquiferSchema>

export const AquiferDemandSchema = z.object({
  code: z.string().max(1),
  description: z.string().max(100),
})

export type AquiferDemand = z.infer<typeof AquiferDemandSchema>

export const AquiferMaterialSchema = z.object({
  code: z.string().max(10),
  description: z.string().max(100),
})

export type AquiferMaterial = z.infer<typeof AquiferMaterialSchema>

export const AquiferProductivitySchema = z.object({
  code: z.string().max(1),
  description: z.string().max(100),
})

export type AquiferProductivity = z.infer<typeof AquiferProductivitySchema>

export const AquiferSerializerBasicSchema = z.object({
  aquifer_id: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
})

export type AquiferSerializerBasic = z.infer<typeof AquiferSerializerBasicSchema>

export const AquiferSubtypeSchema = z.object({ code: z.string().max(3), description: z.string() })

export type AquiferSubtype = z.infer<typeof AquiferSubtypeSchema>

export const AquiferVulnerabilitySchema = z.object({
  code: z.string().max(1),
  description: z.string().max(100),
})

export type AquiferVulnerability = z.infer<typeof AquiferVulnerabilitySchema>

export const CasingSchema = z.object({
  casing_code: z.string().exactOptional(),
  casing_material: z.string().exactOptional(),
  diameter: z.string(),
  drive_shoe: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  end: z.string(),
  start: z.string(),
  wall_thickness: z.string().exactOptional(),
})

export type Casing = z.infer<typeof CasingSchema>

export const OrganizationSchema = z.object({
  city: z.string().max(50).exactOptional(),
  email: z.email().max(254).exactOptional(),
  fax_tel: z.string().max(15).exactOptional(),
  main_tel: z.string().max(15).exactOptional(),
  name: z.string().max(200),
  org_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  org_verbose_name: z.string().meta({ readOnly: true }).exactOptional(),
  postal_code: z.string().max(10).exactOptional(),
  province_state: z.string(),
  street_address: z.string().max(100).exactOptional(),
  website_url: z.url().max(200).exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const CityListSchema = z.object({ organization: OrganizationSchema })

export type CityList = z.infer<typeof CityListSchema>

export const DecommissionDescriptionSchema = z.object({
  end: z.string(),
  material: z.string(),
  observations: z.string().max(255).exactOptional(),
  start: z.string(),
})

export type DecommissionDescription = z.infer<typeof DecommissionDescriptionSchema>

export const LinerPerforationSchema = z.object({ end: z.string(), start: z.string() })

export type LinerPerforation = z.infer<typeof LinerPerforationSchema>

export const LithologyDescriptionSchema = z.object({
  lithology_colour: z.string().exactOptional(),
  lithology_from: z.string().exactOptional(),
  lithology_hardness: z.string().exactOptional(),
  lithology_moisture: z.string().exactOptional(),
  lithology_raw_data: z.string().max(250).exactOptional(),
  lithology_to: z.string().exactOptional(),
  water_bearing_estimated_flow: z.string().exactOptional(),
})

export type LithologyDescription = z.infer<typeof LithologyDescriptionSchema>

export const OrganizationListSchema = z.object({
  city: z.string().max(50).exactOptional(),
  email: z.email().max(254).exactOptional(),
  fax_tel: z.string().max(15).exactOptional(),
  main_tel: z.string().max(15).exactOptional(),
  name: z.string().max(200),
  org_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  org_verbose_name: z.string().meta({ readOnly: true }).exactOptional(),
  postal_code: z.string().max(10).exactOptional(),
  province_state: z.string(),
  street_address: z.string().max(100).exactOptional(),
  website_url: z.url().max(200).exactOptional(),
})

export type OrganizationList = z.infer<typeof OrganizationListSchema>

export const OrganizationNameListSchema = z.object({
  name: z.string().max(200),
  org_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  org_verbose_name: z.string().meta({ readOnly: true }).exactOptional(),
})

export type OrganizationNameList = z.infer<typeof OrganizationNameListSchema>

export const PersonBasicSchema = z.object({
  name: z.string().meta({ readOnly: true }).exactOptional(),
  person_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
})

export type PersonBasic = z.infer<typeof PersonBasicSchema>

export const RegistrationsListSchema = z.object({
  activity: z.string().meta({ readOnly: true }).exactOptional(),
  activity_description: z.string().meta({ readOnly: true }).exactOptional(),
  applications: z.array(ApplicationListSchema).meta({ readOnly: true }).exactOptional(),
  organization: OrganizationListSchema,
  registration_no: z.string().max(15).exactOptional(),
})

export type RegistrationsList = z.infer<typeof RegistrationsListSchema>

export const PersonListSchema = z.object({
  contact_cell: z.string().max(15).exactOptional(),
  contact_email: z.email().max(254).exactOptional(),
  contact_tel: z.string().max(15).exactOptional(),
  first_name: z.string().max(100),
  person_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  registrations: z.array(RegistrationsListSchema).meta({ readOnly: true }).exactOptional(),
  surname: z.string().max(100),
})

export type PersonList = z.infer<typeof PersonListSchema>

export const RegistrationsNumberSchema = z.object({
  registration_no: z.string().max(15).exactOptional(),
  registries_activity: z.string(),
})

export type RegistrationsNumber = z.infer<typeof RegistrationsNumberSchema>

export const PersonNameSchema = z.object({
  name: z.string().meta({ readOnly: true }).exactOptional(),
  person_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  registrations: z.array(RegistrationsNumberSchema).meta({ readOnly: true }).exactOptional(),
})

export type PersonName = z.infer<typeof PersonNameSchema>

export const QualityConcernSchema = z.object({
  code: z.string().max(2),
  description: z.string().max(100),
})

export type QualityConcern = z.infer<typeof QualityConcernSchema>

export const ScreenSchema = z.object({
  assembly_type: z.string(),
  end: z.string(),
  internal_diameter: z.string().exactOptional(),
  slot_size: z.string().exactOptional(),
  start: z.string(),
})

export type Screen = z.infer<typeof ScreenSchema>

export const SurveySchema = z.object({
  survey_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  survey_introduction_text: z.string().max(250).exactOptional(),
  survey_link: z.string().max(100).exactOptional(),
  survey_page: z.enum(['w', 'r', 's', 'a']).exactOptional(),
})

export type Survey = z.infer<typeof SurveySchema>

export const WaterUseSchema = z.object({
  code: z.string().max(2),
  description: z.string().max(100),
})

export type WaterUse = z.infer<typeof WaterUseSchema>

export const WellDetailSchema = z.object({
  alteration_end_date: z.iso.date().exactOptional(),
  alternative_specs_submitted: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  analytic_solution_type: z.string().exactOptional(),
  aquifer: z.int().exactOptional(),
  aquifer_vulnerability_index: z.string().exactOptional(),
  artesian_flow: z.string().exactOptional(),
  artesian_pressure: z.string().exactOptional(),
  backfill_depth: z.string().exactOptional(),
  backfill_material: z.string().max(100).exactOptional(),
  backfill_type: z.string().max(250).exactOptional(),
  bcgs_id: z.int().exactOptional(),
  bedrock_depth: z.string().exactOptional(),
  boundary_effect: z.string().exactOptional(),
  casing_set: z.array(CasingSchema),
  city: z.string().max(50).exactOptional(),
  comments: z.string().max(3000).exactOptional(),
  company_of_person_responsible: OrganizationNameListSchema,
  construction_end_date: z.iso.date().exactOptional(),
  construction_start_date: z.iso.date().exactOptional(),
  coordinate_acquisition_code: z.string().exactOptional(),
  decommission_description_set: z.array(DecommissionDescriptionSchema),
  decommission_details: z.string().max(250).exactOptional(),
  decommission_end_date: z.iso.date().exactOptional(),
  decommission_method: z.string().exactOptional(),
  decommission_reason: z.string().max(250).exactOptional(),
  decommission_start_date: z.iso.date().exactOptional(),
  development_hours: z.string().exactOptional(),
  development_method: z.string().exactOptional(),
  development_notes: z.string().max(255).exactOptional(),
  diameter: z.string().max(9).exactOptional(),
  drawdown: z.string().exactOptional(),
  drilling_company: z.uuid().exactOptional(),
  drilling_method: z.string().exactOptional(),
  ems: z.string().max(10).exactOptional(),
  filter_pack_from: z.string().exactOptional(),
  filter_pack_material: z.string().exactOptional(),
  filter_pack_material_size: z.string().exactOptional(),
  filter_pack_thickness: z.string().exactOptional(),
  filter_pack_to: z.string().exactOptional(),
  final_casing_stick_up: z.string().exactOptional(),
  finished_well_depth: z.string().exactOptional(),
  ground_elevation: z.string().exactOptional(),
  ground_elevation_method: z.string().exactOptional(),
  hydraulic_conductivity: z.string().max(100).exactOptional(),
  hydro_fracturing_performed: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  hydro_fracturing_yield_increase: z.string().exactOptional(),
  id_plate_attached_by: z.string().max(100).exactOptional(),
  identification_plate_number: z.int().min(0).max(2147483647).exactOptional(),
  intended_water_use: z.string().exactOptional(),
  land_district: z.string().exactOptional(),
  latitude: z.string().exactOptional(),
  legal_block: z.string().max(10).exactOptional(),
  legal_district_lot: z.string().max(20).exactOptional(),
  legal_lot: z.string().max(10).exactOptional(),
  legal_pid: z.int().min(0).max(2147483647).exactOptional(),
  legal_plan: z.string().max(20).exactOptional(),
  legal_range: z.string().max(10).exactOptional(),
  legal_section: z.string().max(10).exactOptional(),
  legal_township: z.string().max(20).exactOptional(),
  licenced_status: z.string().exactOptional(),
  liner_diameter: z.string().exactOptional(),
  liner_from: z.string().exactOptional(),
  liner_material: z.string().exactOptional(),
  liner_thickness: z.string().exactOptional(),
  liner_to: z.string().exactOptional(),
  linerperforation_set: z.array(LinerPerforationSchema),
  lithologydescription_set: z.array(LithologyDescriptionSchema),
  longitude: z.string().exactOptional(),
  observation_well_number: z.string().max(30).exactOptional(),
  observation_well_status: z.string().exactOptional(),
  other_drilling_method: z.string().max(50).exactOptional(),
  other_screen_bottom: z.string().max(50).exactOptional(),
  other_screen_material: z.string().max(50).exactOptional(),
  owner_full_name: z.string().max(200),
  person_responsible: PersonBasicSchema,
  recommended_pump_depth: z.string().exactOptional(),
  recommended_pump_rate: z.string().exactOptional(),
  screen_bottom: z.string().exactOptional(),
  screen_information: z.string().max(300).exactOptional(),
  screen_intake_method: z.string().exactOptional(),
  screen_material: z.string().exactOptional(),
  screen_opening: z.string().exactOptional(),
  screen_set: z.array(ScreenSchema),
  screen_type: z.string().exactOptional(),
  sealant_material: z.string().max(100).exactOptional(),
  specific_storage: z.string().max(100).exactOptional(),
  specific_yield: z.string().exactOptional(),
  static_level_before_test: z.string().exactOptional(),
  static_water_level: z.string().exactOptional(),
  storativity: z.string().exactOptional(),
  street_address: z.string().max(100).exactOptional(),
  surface_seal_depth: z.string().exactOptional(),
  surface_seal_length: z.string().exactOptional(),
  surface_seal_material: z.string().exactOptional(),
  surface_seal_method: z.string().exactOptional(),
  surface_seal_thickness: z.string().exactOptional(),
  testing_duration: z.int().min(0).max(2147483647).exactOptional(),
  testing_method: z.string().max(100).exactOptional(),
  total_depth_drilled: z.string().exactOptional(),
  transmissivity: z.string().exactOptional(),
  utm_easting: z.int().min(-2147483648).max(2147483647).exactOptional(),
  utm_northing: z.int().min(-2147483648).max(2147483647).exactOptional(),
  utm_zone_code: z.string().max(10).exactOptional(),
  water_quality_characteristics: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  water_quality_colour: z.string().max(60).exactOptional(),
  water_quality_odour: z.string().max(60).exactOptional(),
  water_supply_system_name: z.string().max(80).exactOptional(),
  water_supply_system_well_name: z.string().max(80).exactOptional(),
  well: z.int(),
  well_cap_type: z.string().max(40).exactOptional(),
  well_class: z.string().exactOptional(),
  well_disinfected: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  well_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  well_identification_plate_attached: z.string().max(500).exactOptional(),
  well_location_description: z.string().max(500).exactOptional(),
  well_orientation: z.union([z.literal(true), z.literal(false)]).exactOptional(),
  well_status: z.string().exactOptional(),
  well_subclass: z.uuid().exactOptional(),
  well_tag_number: z.int().meta({ readOnly: true }).exactOptional(),
  well_yield: z.string().exactOptional(),
  well_yield_unit: z.string().exactOptional(),
  yield_estimation_duration: z.string().exactOptional(),
  yield_estimation_method: z.string().exactOptional(),
  yield_estimation_rate: z.string().exactOptional(),
})

export type WellDetail = z.infer<typeof WellDetailSchema>

export const WellListSchema = z.object({
  alteration_end_date: z.iso.date().exactOptional(),
  alternative_specs_submitted: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  analytic_solution_type: z.string().exactOptional(),
  aquifer: z.int().exactOptional(),
  aquifer_vulnerability_index: z.string().exactOptional(),
  artesian_flow: z.string().exactOptional(),
  artesian_pressure: z.string().exactOptional(),
  backfill_depth: z.string().exactOptional(),
  backfill_material: z.string().max(100).exactOptional(),
  backfill_type: z.string().max(250).exactOptional(),
  bcgs_id: z.int().exactOptional(),
  bedrock_depth: z.string().exactOptional(),
  boundary_effect: z.string().exactOptional(),
  city: z.string().max(50).exactOptional(),
  comments: z.string().max(3000).exactOptional(),
  construction_end_date: z.iso.date().exactOptional(),
  construction_start_date: z.iso.date().exactOptional(),
  coordinate_acquisition_code: z.string().exactOptional(),
  decommission_details: z.string().max(250).exactOptional(),
  decommission_end_date: z.iso.date().exactOptional(),
  decommission_method: z.string().exactOptional(),
  decommission_reason: z.string().max(250).exactOptional(),
  decommission_start_date: z.iso.date().exactOptional(),
  development_hours: z.string().exactOptional(),
  development_method: z.string().exactOptional(),
  development_notes: z.string().max(255).exactOptional(),
  diameter: z.string().max(9).exactOptional(),
  drawdown: z.string().exactOptional(),
  drilling_company: z.uuid().exactOptional(),
  drilling_method: z.string().exactOptional(),
  ems: z.string().max(10).exactOptional(),
  filter_pack_from: z.string().exactOptional(),
  filter_pack_material: z.string().exactOptional(),
  filter_pack_material_size: z.string().exactOptional(),
  filter_pack_thickness: z.string().exactOptional(),
  filter_pack_to: z.string().exactOptional(),
  final_casing_stick_up: z.string().exactOptional(),
  finished_well_depth: z.string().exactOptional(),
  ground_elevation: z.string().exactOptional(),
  ground_elevation_method: z.string().exactOptional(),
  hydraulic_conductivity: z.string().max(100).exactOptional(),
  hydro_fracturing_performed: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  hydro_fracturing_yield_increase: z.string().exactOptional(),
  id_plate_attached_by: z.string().max(100).exactOptional(),
  identification_plate_number: z.int().min(0).max(2147483647).exactOptional(),
  intended_water_use: z.string().exactOptional(),
  land_district: z.string().exactOptional(),
  latitude: z.string().exactOptional(),
  legal_block: z.string().max(10).exactOptional(),
  legal_district_lot: z.string().max(20).exactOptional(),
  legal_lot: z.string().max(10).exactOptional(),
  legal_pid: z.int().min(0).max(2147483647).exactOptional(),
  legal_plan: z.string().max(20).exactOptional(),
  legal_range: z.string().max(10).exactOptional(),
  legal_section: z.string().max(10).exactOptional(),
  legal_township: z.string().max(20).exactOptional(),
  licenced_status: z.string().exactOptional(),
  liner_diameter: z.string().exactOptional(),
  liner_from: z.string().exactOptional(),
  liner_material: z.string().exactOptional(),
  liner_thickness: z.string().exactOptional(),
  liner_to: z.string().exactOptional(),
  longitude: z.string().exactOptional(),
  observation_well_number: z.string().max(30).exactOptional(),
  observation_well_status: z.string().exactOptional(),
  other_drilling_method: z.string().max(50).exactOptional(),
  other_screen_bottom: z.string().max(50).exactOptional(),
  other_screen_material: z.string().max(50).exactOptional(),
  owner_full_name: z.string().max(200),
  recommended_pump_depth: z.string().exactOptional(),
  recommended_pump_rate: z.string().exactOptional(),
  screen_bottom: z.string().exactOptional(),
  screen_information: z.string().max(300).exactOptional(),
  screen_intake_method: z.string().exactOptional(),
  screen_material: z.string().exactOptional(),
  screen_opening: z.string().exactOptional(),
  screen_type: z.string().exactOptional(),
  sealant_material: z.string().max(100).exactOptional(),
  specific_storage: z.string().max(100).exactOptional(),
  specific_yield: z.string().exactOptional(),
  static_level_before_test: z.string().exactOptional(),
  static_water_level: z.string().exactOptional(),
  storativity: z.string().exactOptional(),
  street_address: z.string().max(100).exactOptional(),
  surface_seal_depth: z.string().exactOptional(),
  surface_seal_length: z.string().exactOptional(),
  surface_seal_material: z.string().exactOptional(),
  surface_seal_method: z.string().exactOptional(),
  surface_seal_thickness: z.string().exactOptional(),
  testing_duration: z.int().min(0).max(2147483647).exactOptional(),
  testing_method: z.string().max(100).exactOptional(),
  total_depth_drilled: z.string().exactOptional(),
  transmissivity: z.string().exactOptional(),
  utm_easting: z.int().min(-2147483648).max(2147483647).exactOptional(),
  utm_northing: z.int().min(-2147483648).max(2147483647).exactOptional(),
  utm_zone_code: z.string().max(10).exactOptional(),
  water_quality_characteristics: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  water_quality_colour: z.string().max(60).exactOptional(),
  water_quality_odour: z.string().max(60).exactOptional(),
  water_supply_system_name: z.string().max(80).exactOptional(),
  water_supply_system_well_name: z.string().max(80).exactOptional(),
  well_cap_type: z.string().max(40).exactOptional(),
  well_class: z.string().exactOptional(),
  well_disinfected: z.union([z.literal(false), z.literal(true)]).exactOptional(),
  well_guid: z.uuid().meta({ readOnly: true }).exactOptional(),
  well_identification_plate_attached: z.string().max(500).exactOptional(),
  well_location_description: z.string().max(500).exactOptional(),
  well_orientation: z.union([z.literal(true), z.literal(false)]).exactOptional(),
  well_status: z.string().exactOptional(),
  well_subclass: z.uuid().exactOptional(),
  well_tag_number: z.int().meta({ readOnly: true }).exactOptional(),
  well_yield: z.string().exactOptional(),
  well_yield_unit: z.string().exactOptional(),
  yield_estimation_duration: z.string().exactOptional(),
  yield_estimation_method: z.string().exactOptional(),
  yield_estimation_rate: z.string().exactOptional(),
})

export type WellList = z.infer<typeof WellListSchema>

export const WellTagSearchSchema = z.object({
  owner_full_name: z.string().max(200),
  well_tag_number: z.int().meta({ readOnly: true }).exactOptional(),
})

export type WellTagSearch = z.infer<typeof WellTagSearchSchema>

export const BearerSecurityScheme = { in: 'header', name: 'JWT', type: 'apiKey' }

export const getAquiferCodesDemandIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferDemandSchema),
  }),
})

export const getAquiferCodesMaterialsIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferMaterialSchema),
  }),
})

export const getAquiferCodesProductivityIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferProductivitySchema),
  }),
})

export const getAquiferCodesQualityConcernsIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(QualityConcernSchema),
  }),
})

export const getAquiferCodesSubtypesIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferSubtypeSchema),
  }),
})

export const getAquiferCodesVulnerabilityIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferVulnerabilitySchema),
  }),
})

export const getAquiferCodesWaterUseIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(WaterUseSchema),
  }),
})

export const getAquifersIndexHandler = defineHandler({
  query: z.object({
    aquifer_id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    ordering: z.string().exactOptional(),
    search: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(AquiferSchema),
  }),
})

export const getAquifersNamesIndexHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(AquiferSerializerBasicSchema),
})

export const getAquifersAquiferIdIndexHandler = defineHandler({
  param: z.object({
    aquifer_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AquiferSchema,
})

export const getAquifersAquiferIdFilesHandler = defineHandler({
  param: z.object({ aquifer_id: z.string() }),
  response: z.object({
    private: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
    public: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const getCitiesDrillersIndexHandler = defineHandler({ response: z.array(CityListSchema) })

export const getCitiesInstallersIndexHandler = defineHandler({ response: z.array(CityListSchema) })

export const getConfigHandler = defineHandler({})

export const getDrillersIndexHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    ordering: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PersonListSchema),
})

export const getDrillersNamesIndexHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(PersonNameSchema),
})

export const getDrillersPersonGuidFilesIndexHandler = defineHandler({
  param: z.object({ person_guid: z.string() }),
  response: z.object({
    private: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
    public: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const getKeycloakHandler = defineHandler({})

export const getSubmissionsOptionsIndexHandler = defineHandler({})

export const getSurveysIndexHandler = defineHandler({ response: z.array(SurveySchema) })

export const getWellsIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    count: z.int(),
    next: z.url().exactOptional(),
    previous: z.url().exactOptional(),
    results: z.array(WellListSchema),
  }),
})

export const getWellsTagsIndexHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), ordering: z.string().exactOptional() }),
  response: z.array(WellTagSearchSchema),
})

export const getWellsTagFilesHandler = defineHandler({
  param: z.object({ tag: z.string() }),
  response: z.object({
    private: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
    public: z
      .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const getWellsWellTagNumberHandler = defineHandler({
  param: z.object({
    well_tag_number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WellDetailSchema,
})
