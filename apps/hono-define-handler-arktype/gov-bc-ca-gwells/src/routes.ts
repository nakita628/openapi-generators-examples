import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationStatusCodeSchema = type({
  'code?': 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type ApplicationStatusCode = typeof ApplicationStatusCodeSchema.infer

export const QualificationSchema = type({ 'description?': 'string', well_class: 'string' })

export type Qualification = typeof QualificationSchema.infer

export const SubactivitySchema = type({
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'qualification_set?': type(QualificationSchema).array(),
  'registries_subactivity_code?': 'string',
})

export type Subactivity = typeof SubactivitySchema.infer

export const ApplicationListSchema = type({
  'cert_authority?': 'string',
  'certificate?': 'string',
  'current_status?': ApplicationStatusCodeSchema,
  'display_status?': 'string',
  'qualifications?': type(QualificationSchema).array(),
  'removal_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  subactivity: SubactivitySchema,
})

export type ApplicationList = typeof ApplicationListSchema.infer

export const AquiferSchema = type({
  'aquifer_id?': 'number.integer',
  'aquifer_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'area?': 'string',
  'demand?': 'string',
  'demand_description?': 'string',
  'known_water_use?': 'string',
  'known_water_use_description?': 'string',
  'litho_stratographic_unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'location_description?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'mapping_year?': type('number.integer >= 1990 & number.integer <= 2019').describe(
    'Use the following format: ',
  ),
  'material?': 'string',
  'material_description?': 'string',
  'notes?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'productivity?': 'string',
  'productivity_description?': 'string',
  'quality_concern?': 'string',
  'quality_concern_description?': 'string',
  'subtype?': 'string',
  'subtype_description?': 'string',
  'vulnerability?': 'string',
  'vulnerability_description?': 'string',
})

export type Aquifer = typeof AquiferSchema.infer

export const AquiferDemandSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AquiferDemand = typeof AquiferDemandSchema.infer

export const AquiferMaterialSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AquiferMaterial = typeof AquiferMaterialSchema.infer

export const AquiferProductivitySchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AquiferProductivity = typeof AquiferProductivitySchema.infer

export const AquiferSerializerBasicSchema = type({
  'aquifer_id?': 'number.integer',
  'description?': 'string',
})

export type AquiferSerializerBasic = typeof AquiferSerializerBasicSchema.infer

export const AquiferSubtypeSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
  ),
  description: 'string',
})

export type AquiferSubtype = typeof AquiferSubtypeSchema.infer

export const AquiferVulnerabilitySchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type AquiferVulnerability = typeof AquiferVulnerabilitySchema.infer

export const CasingSchema = type({
  'casing_code?': 'string',
  'casing_material?': 'string',
  diameter: 'string',
  'drive_shoe?': 'false | true',
  end: 'string',
  start: 'string',
  'wall_thickness?': 'string',
})

export type Casing = typeof CasingSchema.infer

export const OrganizationSchema = type({
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'fax_tel?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  'main_tel?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'org_guid?': 'string.uuid',
  'org_verbose_name?': 'string',
  'postal_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  province_state: 'string',
  'street_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'website_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type Organization = typeof OrganizationSchema.infer

export const CityListSchema = type({ organization: OrganizationSchema })

export type CityList = typeof CityListSchema.infer

export const DecommissionDescriptionSchema = type({
  end: 'string',
  material: 'string',
  'observations?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  start: 'string',
})

export type DecommissionDescription = typeof DecommissionDescriptionSchema.infer

export const LinerPerforationSchema = type({ end: 'string', start: 'string' })

export type LinerPerforation = typeof LinerPerforationSchema.infer

export const LithologyDescriptionSchema = type({
  'lithology_colour?': 'string',
  'lithology_from?': 'string',
  'lithology_hardness?': 'string',
  'lithology_moisture?': 'string',
  'lithology_raw_data?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'lithology_to?': 'string',
  'water_bearing_estimated_flow?': 'string',
})

export type LithologyDescription = typeof LithologyDescriptionSchema.infer

export const OrganizationListSchema = type({
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'fax_tel?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  'main_tel?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'org_guid?': 'string.uuid',
  'org_verbose_name?': 'string',
  'postal_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  province_state: 'string',
  'street_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'website_url?': type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
})

export type OrganizationList = typeof OrganizationListSchema.infer

export const OrganizationNameListSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'org_guid?': 'string.uuid',
  'org_verbose_name?': 'string',
})

export type OrganizationNameList = typeof OrganizationNameListSchema.infer

export const PersonBasicSchema = type({ 'name?': 'string', 'person_guid?': 'string.uuid' })

export type PersonBasic = typeof PersonBasicSchema.infer

export const RegistrationsListSchema = type({
  'activity?': 'string',
  'activity_description?': 'string',
  'applications?': type(ApplicationListSchema).array(),
  organization: OrganizationListSchema,
  'registration_no?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
})

export type RegistrationsList = typeof RegistrationsListSchema.infer

export const PersonListSchema = type({
  'contact_cell?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  'contact_email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'contact_tel?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  first_name: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'person_guid?': 'string.uuid',
  'registrations?': type(RegistrationsListSchema).array(),
  surname: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type PersonList = typeof PersonListSchema.infer

export const RegistrationsNumberSchema = type({
  'registration_no?': type('string').narrow(
    (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
  ),
  registries_activity: 'string',
})

export type RegistrationsNumber = typeof RegistrationsNumberSchema.infer

export const PersonNameSchema = type({
  'name?': 'string',
  'person_guid?': 'string.uuid',
  'registrations?': type(RegistrationsNumberSchema).array(),
})

export type PersonName = typeof PersonNameSchema.infer

export const QualityConcernSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type QualityConcern = typeof QualityConcernSchema.infer

export const ScreenSchema = type({
  assembly_type: 'string',
  end: 'string',
  'internal_diameter?': 'string',
  'slot_size?': 'string',
  start: 'string',
})

export type Screen = typeof ScreenSchema.infer

export const SurveySchema = type({
  'survey_guid?': 'string.uuid',
  'survey_introduction_text?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'survey_link?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'survey_page?': "'w' | 'r' | 's' | 'a'",
})

export type Survey = typeof SurveySchema.infer

export const WaterUseSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})

export type WaterUse = typeof WaterUseSchema.infer

export const WellDetailSchema = type({
  'alteration_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'alternative_specs_submitted?': 'false | true',
  'analytic_solution_type?': 'string',
  'aquifer?': 'number.integer',
  'aquifer_vulnerability_index?': 'string',
  'artesian_flow?': 'string',
  'artesian_pressure?': 'string',
  'backfill_depth?': 'string',
  'backfill_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'backfill_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'bcgs_id?': 'number.integer',
  'bedrock_depth?': 'string',
  'boundary_effect?': 'string',
  casing_set: type(CasingSchema).array(),
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'comments?': type('string').narrow(
    (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
  ),
  company_of_person_responsible: OrganizationNameListSchema,
  'construction_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'construction_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'coordinate_acquisition_code?': 'string',
  decommission_description_set: type(DecommissionDescriptionSchema).array(),
  'decommission_details?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'decommission_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'decommission_method?': 'string',
  'decommission_reason?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'decommission_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'development_hours?': 'string',
  'development_method?': 'string',
  'development_notes?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'diameter?': type('string').narrow(
    (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
  ),
  'drawdown?': 'string',
  'drilling_company?': 'string.uuid',
  'drilling_method?': 'string',
  'ems?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'filter_pack_from?': 'string',
  'filter_pack_material?': 'string',
  'filter_pack_material_size?': 'string',
  'filter_pack_thickness?': 'string',
  'filter_pack_to?': 'string',
  'final_casing_stick_up?': 'string',
  'finished_well_depth?': 'string',
  'ground_elevation?': 'string',
  'ground_elevation_method?': 'string',
  'hydraulic_conductivity?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'hydro_fracturing_performed?': 'false | true',
  'hydro_fracturing_yield_increase?': 'string',
  'id_plate_attached_by?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'identification_plate_number?': 'number.integer >= 0 & number.integer <= 2147483647',
  'intended_water_use?': 'string',
  'land_district?': 'string',
  'latitude?': 'string',
  'legal_block?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_district_lot?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'legal_lot?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_pid?': 'number.integer >= 0 & number.integer <= 2147483647',
  'legal_plan?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'legal_range?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_section?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_township?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'licenced_status?': 'string',
  'liner_diameter?': 'string',
  'liner_from?': 'string',
  'liner_material?': 'string',
  'liner_thickness?': 'string',
  'liner_to?': 'string',
  linerperforation_set: type(LinerPerforationSchema).array(),
  lithologydescription_set: type(LithologyDescriptionSchema).array(),
  'longitude?': 'string',
  'observation_well_number?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'observation_well_status?': 'string',
  'other_drilling_method?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'other_screen_bottom?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'other_screen_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  owner_full_name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  person_responsible: PersonBasicSchema,
  'recommended_pump_depth?': 'string',
  'recommended_pump_rate?': 'string',
  'screen_bottom?': 'string',
  'screen_information?': type('string').narrow(
    (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
  ),
  'screen_intake_method?': 'string',
  'screen_material?': 'string',
  'screen_opening?': 'string',
  screen_set: type(ScreenSchema).array(),
  'screen_type?': 'string',
  'sealant_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'specific_storage?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'specific_yield?': 'string',
  'static_level_before_test?': 'string',
  'static_water_level?': 'string',
  'storativity?': 'string',
  'street_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'surface_seal_depth?': 'string',
  'surface_seal_length?': 'string',
  'surface_seal_material?': 'string',
  'surface_seal_method?': 'string',
  'surface_seal_thickness?': 'string',
  'testing_duration?': 'number.integer >= 0 & number.integer <= 2147483647',
  'testing_method?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'total_depth_drilled?': 'string',
  'transmissivity?': 'string',
  'utm_easting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'utm_northing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'utm_zone_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'water_quality_characteristics?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'water_quality_colour?': type('string').narrow(
    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
  ),
  'water_quality_odour?': type('string').narrow(
    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
  ),
  'water_supply_system_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'water_supply_system_well_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  well: 'number.integer',
  'well_cap_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'well_class?': 'string',
  'well_disinfected?': 'false | true',
  'well_guid?': 'string.uuid',
  'well_identification_plate_attached?': type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'well_location_description?': type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'well_orientation?': 'true | false',
  'well_status?': 'string',
  'well_subclass?': 'string.uuid',
  'well_tag_number?': 'number.integer',
  'well_yield?': 'string',
  'well_yield_unit?': 'string',
  'yield_estimation_duration?': 'string',
  'yield_estimation_method?': 'string',
  'yield_estimation_rate?': 'string',
})

export type WellDetail = typeof WellDetailSchema.infer

export const WellListSchema = type({
  'alteration_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'alternative_specs_submitted?': 'false | true',
  'analytic_solution_type?': 'string',
  'aquifer?': 'number.integer',
  'aquifer_vulnerability_index?': 'string',
  'artesian_flow?': 'string',
  'artesian_pressure?': 'string',
  'backfill_depth?': 'string',
  'backfill_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'backfill_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'bcgs_id?': 'number.integer',
  'bedrock_depth?': 'string',
  'boundary_effect?': 'string',
  'city?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'comments?': type('string').narrow(
    (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
  ),
  'construction_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'construction_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'coordinate_acquisition_code?': 'string',
  'decommission_details?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'decommission_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'decommission_method?': 'string',
  'decommission_reason?': type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  'decommission_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'development_hours?': 'string',
  'development_method?': 'string',
  'development_notes?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'diameter?': type('string').narrow(
    (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
  ),
  'drawdown?': 'string',
  'drilling_company?': 'string.uuid',
  'drilling_method?': 'string',
  'ems?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'filter_pack_from?': 'string',
  'filter_pack_material?': 'string',
  'filter_pack_material_size?': 'string',
  'filter_pack_thickness?': 'string',
  'filter_pack_to?': 'string',
  'final_casing_stick_up?': 'string',
  'finished_well_depth?': 'string',
  'ground_elevation?': 'string',
  'ground_elevation_method?': 'string',
  'hydraulic_conductivity?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'hydro_fracturing_performed?': 'false | true',
  'hydro_fracturing_yield_increase?': 'string',
  'id_plate_attached_by?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'identification_plate_number?': 'number.integer >= 0 & number.integer <= 2147483647',
  'intended_water_use?': 'string',
  'land_district?': 'string',
  'latitude?': 'string',
  'legal_block?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_district_lot?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'legal_lot?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_pid?': 'number.integer >= 0 & number.integer <= 2147483647',
  'legal_plan?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'legal_range?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_section?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'legal_township?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'licenced_status?': 'string',
  'liner_diameter?': 'string',
  'liner_from?': 'string',
  'liner_material?': 'string',
  'liner_thickness?': 'string',
  'liner_to?': 'string',
  'longitude?': 'string',
  'observation_well_number?': type('string').narrow(
    (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
  ),
  'observation_well_status?': 'string',
  'other_drilling_method?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'other_screen_bottom?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  'other_screen_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
  ),
  owner_full_name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'recommended_pump_depth?': 'string',
  'recommended_pump_rate?': 'string',
  'screen_bottom?': 'string',
  'screen_information?': type('string').narrow(
    (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
  ),
  'screen_intake_method?': 'string',
  'screen_material?': 'string',
  'screen_opening?': 'string',
  'screen_type?': 'string',
  'sealant_material?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'specific_storage?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'specific_yield?': 'string',
  'static_level_before_test?': 'string',
  'static_water_level?': 'string',
  'storativity?': 'string',
  'street_address?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'surface_seal_depth?': 'string',
  'surface_seal_length?': 'string',
  'surface_seal_material?': 'string',
  'surface_seal_method?': 'string',
  'surface_seal_thickness?': 'string',
  'testing_duration?': 'number.integer >= 0 & number.integer <= 2147483647',
  'testing_method?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'total_depth_drilled?': 'string',
  'transmissivity?': 'string',
  'utm_easting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'utm_northing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'utm_zone_code?': type('string').narrow(
    (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
  ),
  'water_quality_characteristics?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'water_quality_colour?': type('string').narrow(
    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
  ),
  'water_quality_odour?': type('string').narrow(
    (data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
  ),
  'water_supply_system_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'water_supply_system_well_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'well_cap_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  'well_class?': 'string',
  'well_disinfected?': 'false | true',
  'well_guid?': 'string.uuid',
  'well_identification_plate_attached?': type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'well_location_description?': type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  'well_orientation?': 'true | false',
  'well_status?': 'string',
  'well_subclass?': 'string.uuid',
  'well_tag_number?': 'number.integer',
  'well_yield?': 'string',
  'well_yield_unit?': 'string',
  'yield_estimation_duration?': 'string',
  'yield_estimation_method?': 'string',
  'yield_estimation_rate?': 'string',
})

export type WellList = typeof WellListSchema.infer

export const WellTagSearchSchema = type({
  owner_full_name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'well_tag_number?': 'number.integer',
})

export type WellTagSearch = typeof WellTagSearchSchema.infer

export const BearerSecurityScheme = { in: 'header', name: 'JWT', type: 'apiKey' }

export const getAquiferCodesDemandIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferDemandSchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesMaterialsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferMaterialSchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesProductivityIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferProductivitySchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesQualityConcernsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(QualityConcernSchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesSubtypesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferSubtypeSchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesVulnerabilityIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferVulnerabilitySchema).array(),
    })['~standard'],
  },
})

export const getAquiferCodesWaterUseIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(WaterUseSchema).array(),
    })['~standard'],
  },
})

export const getAquifersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'aquifer_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'ordering?': 'string',
      'search?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(AquiferSchema).array(),
    })['~standard'],
  },
})

export const getAquifersNamesIndexHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
  response: { '~standard': type(AquiferSerializerBasicSchema).array()['~standard'] },
})

export const getAquifersAquiferIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      aquifer_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AquiferSchema['~standard'] },
})

export const getAquifersAquiferIdFilesHandler = defineHandler({
  param: { '~standard': type({ aquifer_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    })['~standard'],
  },
})

export const getCitiesDrillersIndexHandler = defineHandler({
  response: { '~standard': type(CityListSchema).array()['~standard'] },
})

export const getCitiesInstallersIndexHandler = defineHandler({
  response: { '~standard': type(CityListSchema).array()['~standard'] },
})

export const getConfigHandler = defineHandler({})

export const getDrillersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'ordering?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PersonListSchema).array()['~standard'] },
})

export const getDrillersNamesIndexHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string' })['~standard'] },
  response: { '~standard': type(PersonNameSchema).array()['~standard'] },
})

export const getDrillersPersonGuidFilesIndexHandler = defineHandler({
  param: { '~standard': type({ person_guid: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    })['~standard'],
  },
})

export const getKeycloakHandler = defineHandler({})

export const getSubmissionsOptionsIndexHandler = defineHandler({})

export const getSurveysIndexHandler = defineHandler({
  response: { '~standard': type(SurveySchema).array()['~standard'] },
})

export const getWellsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: 'number.integer',
      'next?': 'string.url',
      'previous?': 'string.url',
      results: type(WellListSchema).array(),
    })['~standard'],
  },
})

export const getWellsTagsIndexHandler = defineHandler({
  query: { '~standard': type({ 'search?': 'string', 'ordering?': 'string' })['~standard'] },
  response: { '~standard': type(WellTagSearchSchema).array()['~standard'] },
})

export const getWellsTagFilesHandler = defineHandler({
  param: { '~standard': type({ tag: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    })['~standard'],
  },
})

export const getWellsWellTagNumberHandler = defineHandler({
  param: {
    '~standard': type({
      well_tag_number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WellDetailSchema['~standard'] },
})
