import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApplicationStatusCodeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type ApplicationStatusCode = Schema.Schema.Type<typeof ApplicationStatusCodeSchema>

export const QualificationSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  well_class: Schema.String,
})

export type Qualification = Schema.Schema.Type<typeof QualificationSchema>

export const SubactivitySchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  qualification_set: Schema.optionalKey(
    Schema.Array(QualificationSchema).annotate({ readOnly: true }),
  ),
  registries_subactivity_code: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Subactivity = Schema.Schema.Type<typeof SubactivitySchema>

export const ApplicationListSchema = Schema.Struct({
  cert_authority: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  certificate: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  current_status: Schema.optionalKey(ApplicationStatusCodeSchema),
  display_status: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  qualifications: Schema.optionalKey(
    Schema.Array(QualificationSchema).annotate({ readOnly: true }),
  ),
  removal_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  subactivity: SubactivitySchema,
})

export type ApplicationList = Schema.Schema.Type<typeof ApplicationListSchema>

export const AquiferSchema = Schema.Struct({
  aquifer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  aquifer_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  area: Schema.optionalKey(Schema.String),
  demand: Schema.optionalKey(Schema.String),
  demand_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  known_water_use: Schema.optionalKey(Schema.String),
  known_water_use_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  litho_stratographic_unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  location_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  mapping_year: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1990),
      Schema.isLessThanOrEqualTo(2019),
    ).annotate({ description: 'Use the following format: ' }),
  ),
  material: Schema.optionalKey(Schema.String),
  material_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  notes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  productivity: Schema.optionalKey(Schema.String),
  productivity_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  quality_concern: Schema.optionalKey(Schema.String),
  quality_concern_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  subtype: Schema.optionalKey(Schema.String),
  subtype_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  vulnerability: Schema.optionalKey(Schema.String),
  vulnerability_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Aquifer = Schema.Schema.Type<typeof AquiferSchema>

export const AquiferDemandSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1, {
      expected: 'a string of at most 1 character',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AquiferDemand = Schema.Schema.Type<typeof AquiferDemandSchema>

export const AquiferMaterialSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AquiferMaterial = Schema.Schema.Type<typeof AquiferMaterialSchema>

export const AquiferProductivitySchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1, {
      expected: 'a string of at most 1 character',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AquiferProductivity = Schema.Schema.Type<typeof AquiferProductivitySchema>

export const AquiferSerializerBasicSchema = Schema.Struct({
  aquifer_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type AquiferSerializerBasic = Schema.Schema.Type<typeof AquiferSerializerBasicSchema>

export const AquiferSubtypeSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ),
  description: Schema.String,
})

export type AquiferSubtype = Schema.Schema.Type<typeof AquiferSubtypeSchema>

export const AquiferVulnerabilitySchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1, {
      expected: 'a string of at most 1 character',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AquiferVulnerability = Schema.Schema.Type<typeof AquiferVulnerabilitySchema>

export const CasingSchema = Schema.Struct({
  casing_code: Schema.optionalKey(Schema.String),
  casing_material: Schema.optionalKey(Schema.String),
  diameter: Schema.String,
  drive_shoe: Schema.optionalKey(Schema.Literals([false, true])),
  end: Schema.String,
  start: Schema.String,
  wall_thickness: Schema.optionalKey(Schema.String),
})

export type Casing = Schema.Schema.Type<typeof CasingSchema>

export const OrganizationSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  fax_tel: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  main_tel: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  org_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  org_verbose_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  province_state: Schema.String,
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  website_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const CityListSchema = Schema.Struct({ organization: OrganizationSchema })

export type CityList = Schema.Schema.Type<typeof CityListSchema>

export const DecommissionDescriptionSchema = Schema.Struct({
  end: Schema.String,
  material: Schema.String,
  observations: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  start: Schema.String,
})

export type DecommissionDescription = Schema.Schema.Type<typeof DecommissionDescriptionSchema>

export const LinerPerforationSchema = Schema.Struct({ end: Schema.String, start: Schema.String })

export type LinerPerforation = Schema.Schema.Type<typeof LinerPerforationSchema>

export const LithologyDescriptionSchema = Schema.Struct({
  lithology_colour: Schema.optionalKey(Schema.String),
  lithology_from: Schema.optionalKey(Schema.String),
  lithology_hardness: Schema.optionalKey(Schema.String),
  lithology_moisture: Schema.optionalKey(Schema.String),
  lithology_raw_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  lithology_to: Schema.optionalKey(Schema.String),
  water_bearing_estimated_flow: Schema.optionalKey(Schema.String),
})

export type LithologyDescription = Schema.Schema.Type<typeof LithologyDescriptionSchema>

export const OrganizationListSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  fax_tel: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  main_tel: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  org_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  org_verbose_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  province_state: Schema.String,
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  website_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type OrganizationList = Schema.Schema.Type<typeof OrganizationListSchema>

export const OrganizationNameListSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  org_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  org_verbose_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type OrganizationNameList = Schema.Schema.Type<typeof OrganizationNameListSchema>

export const PersonBasicSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  person_guid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
})

export type PersonBasic = Schema.Schema.Type<typeof PersonBasicSchema>

export const RegistrationsListSchema = Schema.Struct({
  activity: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  activity_description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  applications: Schema.optionalKey(
    Schema.Array(ApplicationListSchema).annotate({ readOnly: true }),
  ),
  organization: OrganizationListSchema,
  registration_no: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
})

export type RegistrationsList = Schema.Schema.Type<typeof RegistrationsListSchema>

export const PersonListSchema = Schema.Struct({
  contact_cell: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  contact_tel: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  first_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  person_guid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  registrations: Schema.optionalKey(
    Schema.Array(RegistrationsListSchema).annotate({ readOnly: true }),
  ),
  surname: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type PersonList = Schema.Schema.Type<typeof PersonListSchema>

export const RegistrationsNumberSchema = Schema.Struct({
  registration_no: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  registries_activity: Schema.String,
})

export type RegistrationsNumber = Schema.Schema.Type<typeof RegistrationsNumberSchema>

export const PersonNameSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  person_guid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  registrations: Schema.optionalKey(
    Schema.Array(RegistrationsNumberSchema).annotate({ readOnly: true }),
  ),
})

export type PersonName = Schema.Schema.Type<typeof PersonNameSchema>

export const QualityConcernSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type QualityConcern = Schema.Schema.Type<typeof QualityConcernSchema>

export const ScreenSchema = Schema.Struct({
  assembly_type: Schema.String,
  end: Schema.String,
  internal_diameter: Schema.optionalKey(Schema.String),
  slot_size: Schema.optionalKey(Schema.String),
  start: Schema.String,
})

export type Screen = Schema.Schema.Type<typeof ScreenSchema>

export const SurveySchema = Schema.Struct({
  survey_guid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ),
  survey_introduction_text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  survey_link: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  survey_page: Schema.optionalKey(Schema.Literals(['w', 'r', 's', 'a'])),
})

export type Survey = Schema.Schema.Type<typeof SurveySchema>

export const WaterUseSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type WaterUse = Schema.Schema.Type<typeof WaterUseSchema>

export const WellDetailSchema = Schema.Struct({
  alteration_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  alternative_specs_submitted: Schema.optionalKey(Schema.Literals([false, true])),
  analytic_solution_type: Schema.optionalKey(Schema.String),
  aquifer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  aquifer_vulnerability_index: Schema.optionalKey(Schema.String),
  artesian_flow: Schema.optionalKey(Schema.String),
  artesian_pressure: Schema.optionalKey(Schema.String),
  backfill_depth: Schema.optionalKey(Schema.String),
  backfill_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  backfill_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  bcgs_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bedrock_depth: Schema.optionalKey(Schema.String),
  boundary_effect: Schema.optionalKey(Schema.String),
  casing_set: Schema.Array(CasingSchema),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ),
  ),
  company_of_person_responsible: OrganizationNameListSchema,
  construction_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  construction_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  coordinate_acquisition_code: Schema.optionalKey(Schema.String),
  decommission_description_set: Schema.Array(DecommissionDescriptionSchema),
  decommission_details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  decommission_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  decommission_method: Schema.optionalKey(Schema.String),
  decommission_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  decommission_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  development_hours: Schema.optionalKey(Schema.String),
  development_method: Schema.optionalKey(Schema.String),
  development_notes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  diameter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ),
  ),
  drawdown: Schema.optionalKey(Schema.String),
  drilling_company: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  drilling_method: Schema.optionalKey(Schema.String),
  ems: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  filter_pack_from: Schema.optionalKey(Schema.String),
  filter_pack_material: Schema.optionalKey(Schema.String),
  filter_pack_material_size: Schema.optionalKey(Schema.String),
  filter_pack_thickness: Schema.optionalKey(Schema.String),
  filter_pack_to: Schema.optionalKey(Schema.String),
  final_casing_stick_up: Schema.optionalKey(Schema.String),
  finished_well_depth: Schema.optionalKey(Schema.String),
  ground_elevation: Schema.optionalKey(Schema.String),
  ground_elevation_method: Schema.optionalKey(Schema.String),
  hydraulic_conductivity: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  hydro_fracturing_performed: Schema.optionalKey(Schema.Literals([false, true])),
  hydro_fracturing_yield_increase: Schema.optionalKey(Schema.String),
  id_plate_attached_by: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  identification_plate_number: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  intended_water_use: Schema.optionalKey(Schema.String),
  land_district: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.String),
  legal_block: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_district_lot: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  legal_lot: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_pid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  legal_plan: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  legal_range: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_section: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_township: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  licenced_status: Schema.optionalKey(Schema.String),
  liner_diameter: Schema.optionalKey(Schema.String),
  liner_from: Schema.optionalKey(Schema.String),
  liner_material: Schema.optionalKey(Schema.String),
  liner_thickness: Schema.optionalKey(Schema.String),
  liner_to: Schema.optionalKey(Schema.String),
  linerperforation_set: Schema.Array(LinerPerforationSchema),
  lithologydescription_set: Schema.Array(LithologyDescriptionSchema),
  longitude: Schema.optionalKey(Schema.String),
  observation_well_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  observation_well_status: Schema.optionalKey(Schema.String),
  other_drilling_method: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  other_screen_bottom: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  other_screen_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  owner_full_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  person_responsible: PersonBasicSchema,
  recommended_pump_depth: Schema.optionalKey(Schema.String),
  recommended_pump_rate: Schema.optionalKey(Schema.String),
  screen_bottom: Schema.optionalKey(Schema.String),
  screen_information: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ),
  ),
  screen_intake_method: Schema.optionalKey(Schema.String),
  screen_material: Schema.optionalKey(Schema.String),
  screen_opening: Schema.optionalKey(Schema.String),
  screen_set: Schema.Array(ScreenSchema),
  screen_type: Schema.optionalKey(Schema.String),
  sealant_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  specific_storage: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  specific_yield: Schema.optionalKey(Schema.String),
  static_level_before_test: Schema.optionalKey(Schema.String),
  static_water_level: Schema.optionalKey(Schema.String),
  storativity: Schema.optionalKey(Schema.String),
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  surface_seal_depth: Schema.optionalKey(Schema.String),
  surface_seal_length: Schema.optionalKey(Schema.String),
  surface_seal_material: Schema.optionalKey(Schema.String),
  surface_seal_method: Schema.optionalKey(Schema.String),
  surface_seal_thickness: Schema.optionalKey(Schema.String),
  testing_duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  testing_method: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  total_depth_drilled: Schema.optionalKey(Schema.String),
  transmissivity: Schema.optionalKey(Schema.String),
  utm_easting: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  utm_northing: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  utm_zone_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  water_quality_characteristics: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  water_quality_colour: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ),
  ),
  water_quality_odour: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ),
  ),
  water_supply_system_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  water_supply_system_well_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  well: Schema.Number.check(Schema.isInt()),
  well_cap_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  well_class: Schema.optionalKey(Schema.String),
  well_disinfected: Schema.optionalKey(Schema.Literals([false, true])),
  well_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  well_identification_plate_attached: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  well_location_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  well_orientation: Schema.optionalKey(Schema.Literals([true, false])),
  well_status: Schema.optionalKey(Schema.String),
  well_subclass: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  well_tag_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  well_yield: Schema.optionalKey(Schema.String),
  well_yield_unit: Schema.optionalKey(Schema.String),
  yield_estimation_duration: Schema.optionalKey(Schema.String),
  yield_estimation_method: Schema.optionalKey(Schema.String),
  yield_estimation_rate: Schema.optionalKey(Schema.String),
})

export type WellDetail = Schema.Schema.Type<typeof WellDetailSchema>

export const WellListSchema = Schema.Struct({
  alteration_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  alternative_specs_submitted: Schema.optionalKey(Schema.Literals([false, true])),
  analytic_solution_type: Schema.optionalKey(Schema.String),
  aquifer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  aquifer_vulnerability_index: Schema.optionalKey(Schema.String),
  artesian_flow: Schema.optionalKey(Schema.String),
  artesian_pressure: Schema.optionalKey(Schema.String),
  backfill_depth: Schema.optionalKey(Schema.String),
  backfill_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  backfill_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  bcgs_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bedrock_depth: Schema.optionalKey(Schema.String),
  boundary_effect: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ),
  ),
  construction_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  construction_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  coordinate_acquisition_code: Schema.optionalKey(Schema.String),
  decommission_details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  decommission_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  decommission_method: Schema.optionalKey(Schema.String),
  decommission_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  decommission_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  development_hours: Schema.optionalKey(Schema.String),
  development_method: Schema.optionalKey(Schema.String),
  development_notes: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  diameter: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ),
  ),
  drawdown: Schema.optionalKey(Schema.String),
  drilling_company: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  drilling_method: Schema.optionalKey(Schema.String),
  ems: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  filter_pack_from: Schema.optionalKey(Schema.String),
  filter_pack_material: Schema.optionalKey(Schema.String),
  filter_pack_material_size: Schema.optionalKey(Schema.String),
  filter_pack_thickness: Schema.optionalKey(Schema.String),
  filter_pack_to: Schema.optionalKey(Schema.String),
  final_casing_stick_up: Schema.optionalKey(Schema.String),
  finished_well_depth: Schema.optionalKey(Schema.String),
  ground_elevation: Schema.optionalKey(Schema.String),
  ground_elevation_method: Schema.optionalKey(Schema.String),
  hydraulic_conductivity: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  hydro_fracturing_performed: Schema.optionalKey(Schema.Literals([false, true])),
  hydro_fracturing_yield_increase: Schema.optionalKey(Schema.String),
  id_plate_attached_by: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  identification_plate_number: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  intended_water_use: Schema.optionalKey(Schema.String),
  land_district: Schema.optionalKey(Schema.String),
  latitude: Schema.optionalKey(Schema.String),
  legal_block: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_district_lot: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  legal_lot: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_pid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  legal_plan: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  legal_range: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_section: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  legal_township: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  licenced_status: Schema.optionalKey(Schema.String),
  liner_diameter: Schema.optionalKey(Schema.String),
  liner_from: Schema.optionalKey(Schema.String),
  liner_material: Schema.optionalKey(Schema.String),
  liner_thickness: Schema.optionalKey(Schema.String),
  liner_to: Schema.optionalKey(Schema.String),
  longitude: Schema.optionalKey(Schema.String),
  observation_well_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  observation_well_status: Schema.optionalKey(Schema.String),
  other_drilling_method: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  other_screen_bottom: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  other_screen_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  owner_full_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  recommended_pump_depth: Schema.optionalKey(Schema.String),
  recommended_pump_rate: Schema.optionalKey(Schema.String),
  screen_bottom: Schema.optionalKey(Schema.String),
  screen_information: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ),
  ),
  screen_intake_method: Schema.optionalKey(Schema.String),
  screen_material: Schema.optionalKey(Schema.String),
  screen_opening: Schema.optionalKey(Schema.String),
  screen_type: Schema.optionalKey(Schema.String),
  sealant_material: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  specific_storage: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  specific_yield: Schema.optionalKey(Schema.String),
  static_level_before_test: Schema.optionalKey(Schema.String),
  static_water_level: Schema.optionalKey(Schema.String),
  storativity: Schema.optionalKey(Schema.String),
  street_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  surface_seal_depth: Schema.optionalKey(Schema.String),
  surface_seal_length: Schema.optionalKey(Schema.String),
  surface_seal_material: Schema.optionalKey(Schema.String),
  surface_seal_method: Schema.optionalKey(Schema.String),
  surface_seal_thickness: Schema.optionalKey(Schema.String),
  testing_duration: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  testing_method: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  total_depth_drilled: Schema.optionalKey(Schema.String),
  transmissivity: Schema.optionalKey(Schema.String),
  utm_easting: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  utm_northing: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  utm_zone_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  water_quality_characteristics: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  water_quality_colour: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ),
  ),
  water_quality_odour: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ),
  ),
  water_supply_system_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  water_supply_system_well_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ),
  ),
  well_cap_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  well_class: Schema.optionalKey(Schema.String),
  well_disinfected: Schema.optionalKey(Schema.Literals([false, true])),
  well_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  well_identification_plate_attached: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  well_location_description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  well_orientation: Schema.optionalKey(Schema.Literals([true, false])),
  well_status: Schema.optionalKey(Schema.String),
  well_subclass: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  well_tag_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  well_yield: Schema.optionalKey(Schema.String),
  well_yield_unit: Schema.optionalKey(Schema.String),
  yield_estimation_duration: Schema.optionalKey(Schema.String),
  yield_estimation_method: Schema.optionalKey(Schema.String),
  yield_estimation_rate: Schema.optionalKey(Schema.String),
})

export type WellList = Schema.Schema.Type<typeof WellListSchema>

export const WellTagSearchSchema = Schema.Struct({
  owner_full_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  well_tag_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type WellTagSearch = Schema.Schema.Type<typeof WellTagSearchSchema>

export const BearerSecurityScheme = { in: 'header', name: 'JWT', type: 'apiKey' }

export const getAquiferCodesDemandIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferDemandSchema),
    }),
  ),
})

export const getAquiferCodesMaterialsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferMaterialSchema),
    }),
  ),
})

export const getAquiferCodesProductivityIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferProductivitySchema),
    }),
  ),
})

export const getAquiferCodesQualityConcernsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(QualityConcernSchema),
    }),
  ),
})

export const getAquiferCodesSubtypesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferSubtypeSchema),
    }),
  ),
})

export const getAquiferCodesVulnerabilityIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferVulnerabilitySchema),
    }),
  ),
})

export const getAquiferCodesWaterUseIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(WaterUseSchema),
    }),
  ),
})

export const getAquifersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aquifer_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      ordering: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(AquiferSchema),
    }),
  ),
})

export const getAquifersNamesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AquiferSerializerBasicSchema)),
})

export const getAquifersAquiferIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      aquifer_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AquiferSchema),
})

export const getAquifersAquiferIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ aquifer_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      private: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      public: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getCitiesDrillersIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CityListSchema)),
})

export const getCitiesInstallersIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CityListSchema)),
})

export const getConfigHandler = defineHandler({})

export const getDrillersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      ordering: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonListSchema)),
})

export const getDrillersNamesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonNameSchema)),
})

export const getDrillersPersonGuidFilesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ person_guid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      private: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      public: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getKeycloakHandler = defineHandler({})

export const getSubmissionsOptionsIndexHandler = defineHandler({})

export const getSurveysIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SurveySchema)),
})

export const getWellsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      results: Schema.Array(WellListSchema),
    }),
  ),
})

export const getWellsTagsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      ordering: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WellTagSearchSchema)),
})

export const getWellsTagFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      private: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      public: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const getWellsWellTagNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      well_tag_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WellDetailSchema),
})
