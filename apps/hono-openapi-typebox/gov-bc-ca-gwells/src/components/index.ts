import { Type, type Static } from 'typebox'

export const ApplicationStatusCodeSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ readOnly: true })),
    description: Type.String({ maxLength: 100 }),
  },
  { ref: 'ApplicationStatusCode' },
)

export type ApplicationStatusCode = Static<typeof ApplicationStatusCodeSchema>

export const QualificationSchema = Type.Object(
  { description: Type.Optional(Type.String({ readOnly: true })), well_class: Type.String() },
  { ref: 'Qualification' },
)

export type Qualification = Static<typeof QualificationSchema>

export const SubactivitySchema = Type.Object(
  {
    description: Type.String({ maxLength: 100 }),
    qualification_set: Type.Optional(Type.Array(QualificationSchema, { readOnly: true })),
    registries_subactivity_code: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Subactivity' },
)

export type Subactivity = Static<typeof SubactivitySchema>

export const ApplicationListSchema = Type.Object(
  {
    cert_authority: Type.Optional(Type.String({ readOnly: true })),
    certificate: Type.Optional(Type.String({ readOnly: true })),
    current_status: Type.Optional(ApplicationStatusCodeSchema),
    display_status: Type.Optional(Type.String({ readOnly: true })),
    qualifications: Type.Optional(Type.Array(QualificationSchema, { readOnly: true })),
    removal_date: Type.Optional(Type.String({ format: 'date' })),
    subactivity: SubactivitySchema,
  },
  { ref: 'ApplicationList' },
)

export type ApplicationList = Static<typeof ApplicationListSchema>

export const AquiferSchema = Type.Object(
  {
    aquifer_id: Type.Optional(Type.Integer({ readOnly: true })),
    aquifer_name: Type.Optional(Type.String({ maxLength: 100 })),
    area: Type.Optional(Type.String()),
    demand: Type.Optional(Type.String()),
    demand_description: Type.Optional(Type.String({ readOnly: true })),
    known_water_use: Type.Optional(Type.String()),
    known_water_use_description: Type.Optional(Type.String({ readOnly: true })),
    litho_stratographic_unit: Type.Optional(Type.String({ maxLength: 100 })),
    location_description: Type.Optional(Type.String({ maxLength: 100 })),
    mapping_year: Type.Optional(
      Type.Integer({ minimum: 1990, maximum: 2019, description: 'Use the following format: ' }),
    ),
    material: Type.Optional(Type.String()),
    material_description: Type.Optional(Type.String({ readOnly: true })),
    notes: Type.Optional(Type.String({ maxLength: 2000 })),
    productivity: Type.Optional(Type.String()),
    productivity_description: Type.Optional(Type.String({ readOnly: true })),
    quality_concern: Type.Optional(Type.String()),
    quality_concern_description: Type.Optional(Type.String({ readOnly: true })),
    subtype: Type.Optional(Type.String()),
    subtype_description: Type.Optional(Type.String({ readOnly: true })),
    vulnerability: Type.Optional(Type.String()),
    vulnerability_description: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Aquifer' },
)

export type Aquifer = Static<typeof AquiferSchema>

export const AquiferDemandSchema = Type.Object(
  { code: Type.String({ maxLength: 1 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'AquiferDemand' },
)

export type AquiferDemand = Static<typeof AquiferDemandSchema>

export const AquiferMaterialSchema = Type.Object(
  { code: Type.String({ maxLength: 10 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'AquiferMaterial' },
)

export type AquiferMaterial = Static<typeof AquiferMaterialSchema>

export const AquiferProductivitySchema = Type.Object(
  { code: Type.String({ maxLength: 1 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'AquiferProductivity' },
)

export type AquiferProductivity = Static<typeof AquiferProductivitySchema>

export const AquiferSerializerBasicSchema = Type.Object(
  {
    aquifer_id: Type.Optional(Type.Integer({ readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AquiferSerializerBasic' },
)

export type AquiferSerializerBasic = Static<typeof AquiferSerializerBasicSchema>

export const AquiferSubtypeSchema = Type.Object(
  { code: Type.String({ maxLength: 3 }), description: Type.String() },
  { ref: 'AquiferSubtype' },
)

export type AquiferSubtype = Static<typeof AquiferSubtypeSchema>

export const AquiferVulnerabilitySchema = Type.Object(
  { code: Type.String({ maxLength: 1 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'AquiferVulnerability' },
)

export type AquiferVulnerability = Static<typeof AquiferVulnerabilitySchema>

export const CasingSchema = Type.Object(
  {
    casing_code: Type.Optional(Type.String()),
    casing_material: Type.Optional(Type.String()),
    diameter: Type.String(),
    drive_shoe: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    end: Type.String(),
    start: Type.String(),
    wall_thickness: Type.Optional(Type.String()),
  },
  { ref: 'Casing' },
)

export type Casing = Static<typeof CasingSchema>

export const OrganizationSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ maxLength: 50 })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    fax_tel: Type.Optional(Type.String({ maxLength: 15 })),
    main_tel: Type.Optional(Type.String({ maxLength: 15 })),
    name: Type.String({ maxLength: 200 }),
    org_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    org_verbose_name: Type.Optional(Type.String({ readOnly: true })),
    postal_code: Type.Optional(Type.String({ maxLength: 10 })),
    province_state: Type.String(),
    street_address: Type.Optional(Type.String({ maxLength: 100 })),
    website_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const CityListSchema = Type.Object({ organization: OrganizationSchema }, { ref: 'CityList' })

export type CityList = Static<typeof CityListSchema>

export const DecommissionDescriptionSchema = Type.Object(
  {
    end: Type.String(),
    material: Type.String(),
    observations: Type.Optional(Type.String({ maxLength: 255 })),
    start: Type.String(),
  },
  { ref: 'DecommissionDescription' },
)

export type DecommissionDescription = Static<typeof DecommissionDescriptionSchema>

export const LinerPerforationSchema = Type.Object(
  { end: Type.String(), start: Type.String() },
  { ref: 'LinerPerforation' },
)

export type LinerPerforation = Static<typeof LinerPerforationSchema>

export const LithologyDescriptionSchema = Type.Object(
  {
    lithology_colour: Type.Optional(Type.String()),
    lithology_from: Type.Optional(Type.String()),
    lithology_hardness: Type.Optional(Type.String()),
    lithology_moisture: Type.Optional(Type.String()),
    lithology_raw_data: Type.Optional(Type.String({ maxLength: 250 })),
    lithology_to: Type.Optional(Type.String()),
    water_bearing_estimated_flow: Type.Optional(Type.String()),
  },
  { ref: 'LithologyDescription' },
)

export type LithologyDescription = Static<typeof LithologyDescriptionSchema>

export const OrganizationListSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ maxLength: 50 })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    fax_tel: Type.Optional(Type.String({ maxLength: 15 })),
    main_tel: Type.Optional(Type.String({ maxLength: 15 })),
    name: Type.String({ maxLength: 200 }),
    org_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    org_verbose_name: Type.Optional(Type.String({ readOnly: true })),
    postal_code: Type.Optional(Type.String({ maxLength: 10 })),
    province_state: Type.String(),
    street_address: Type.Optional(Type.String({ maxLength: 100 })),
    website_url: Type.Optional(Type.String({ format: 'uri', maxLength: 200 })),
  },
  { ref: 'OrganizationList' },
)

export type OrganizationList = Static<typeof OrganizationListSchema>

export const OrganizationNameListSchema = Type.Object(
  {
    name: Type.String({ maxLength: 200 }),
    org_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    org_verbose_name: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'OrganizationNameList' },
)

export type OrganizationNameList = Static<typeof OrganizationNameListSchema>

export const PersonBasicSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ readOnly: true })),
    person_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
  },
  { ref: 'PersonBasic' },
)

export type PersonBasic = Static<typeof PersonBasicSchema>

export const RegistrationsListSchema = Type.Object(
  {
    activity: Type.Optional(Type.String({ readOnly: true })),
    activity_description: Type.Optional(Type.String({ readOnly: true })),
    applications: Type.Optional(Type.Array(ApplicationListSchema, { readOnly: true })),
    organization: OrganizationListSchema,
    registration_no: Type.Optional(Type.String({ maxLength: 15 })),
  },
  { ref: 'RegistrationsList' },
)

export type RegistrationsList = Static<typeof RegistrationsListSchema>

export const PersonListSchema = Type.Object(
  {
    contact_cell: Type.Optional(Type.String({ maxLength: 15 })),
    contact_email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    contact_tel: Type.Optional(Type.String({ maxLength: 15 })),
    first_name: Type.String({ maxLength: 100 }),
    person_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    registrations: Type.Optional(Type.Array(RegistrationsListSchema, { readOnly: true })),
    surname: Type.String({ maxLength: 100 }),
  },
  { ref: 'PersonList' },
)

export type PersonList = Static<typeof PersonListSchema>

export const RegistrationsNumberSchema = Type.Object(
  {
    registration_no: Type.Optional(Type.String({ maxLength: 15 })),
    registries_activity: Type.String(),
  },
  { ref: 'RegistrationsNumber' },
)

export type RegistrationsNumber = Static<typeof RegistrationsNumberSchema>

export const PersonNameSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ readOnly: true })),
    person_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    registrations: Type.Optional(Type.Array(RegistrationsNumberSchema, { readOnly: true })),
  },
  { ref: 'PersonName' },
)

export type PersonName = Static<typeof PersonNameSchema>

export const QualityConcernSchema = Type.Object(
  { code: Type.String({ maxLength: 2 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'QualityConcern' },
)

export type QualityConcern = Static<typeof QualityConcernSchema>

export const ScreenSchema = Type.Object(
  {
    assembly_type: Type.String(),
    end: Type.String(),
    internal_diameter: Type.Optional(Type.String()),
    slot_size: Type.Optional(Type.String()),
    start: Type.String(),
  },
  { ref: 'Screen' },
)

export type Screen = Static<typeof ScreenSchema>

export const SurveySchema = Type.Object(
  {
    survey_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    survey_introduction_text: Type.Optional(Type.String({ maxLength: 250 })),
    survey_link: Type.Optional(Type.String({ maxLength: 100 })),
    survey_page: Type.Optional(
      Type.Union([Type.Literal('w'), Type.Literal('r'), Type.Literal('s'), Type.Literal('a')]),
    ),
  },
  { ref: 'Survey' },
)

export type Survey = Static<typeof SurveySchema>

export const WaterUseSchema = Type.Object(
  { code: Type.String({ maxLength: 2 }), description: Type.String({ maxLength: 100 }) },
  { ref: 'WaterUse' },
)

export type WaterUse = Static<typeof WaterUseSchema>

export const WellDetailSchema = Type.Object(
  {
    alteration_end_date: Type.Optional(Type.String({ format: 'date' })),
    alternative_specs_submitted: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)]),
    ),
    analytic_solution_type: Type.Optional(Type.String()),
    aquifer: Type.Optional(Type.Integer()),
    aquifer_vulnerability_index: Type.Optional(Type.String()),
    artesian_flow: Type.Optional(Type.String()),
    artesian_pressure: Type.Optional(Type.String()),
    backfill_depth: Type.Optional(Type.String()),
    backfill_material: Type.Optional(Type.String({ maxLength: 100 })),
    backfill_type: Type.Optional(Type.String({ maxLength: 250 })),
    bcgs_id: Type.Optional(Type.Integer()),
    bedrock_depth: Type.Optional(Type.String()),
    boundary_effect: Type.Optional(Type.String()),
    casing_set: Type.Array(CasingSchema),
    city: Type.Optional(Type.String({ maxLength: 50 })),
    comments: Type.Optional(Type.String({ maxLength: 3000 })),
    company_of_person_responsible: OrganizationNameListSchema,
    construction_end_date: Type.Optional(Type.String({ format: 'date' })),
    construction_start_date: Type.Optional(Type.String({ format: 'date' })),
    coordinate_acquisition_code: Type.Optional(Type.String()),
    decommission_description_set: Type.Array(DecommissionDescriptionSchema),
    decommission_details: Type.Optional(Type.String({ maxLength: 250 })),
    decommission_end_date: Type.Optional(Type.String({ format: 'date' })),
    decommission_method: Type.Optional(Type.String()),
    decommission_reason: Type.Optional(Type.String({ maxLength: 250 })),
    decommission_start_date: Type.Optional(Type.String({ format: 'date' })),
    development_hours: Type.Optional(Type.String()),
    development_method: Type.Optional(Type.String()),
    development_notes: Type.Optional(Type.String({ maxLength: 255 })),
    diameter: Type.Optional(Type.String({ maxLength: 9 })),
    drawdown: Type.Optional(Type.String()),
    drilling_company: Type.Optional(Type.String({ format: 'uuid' })),
    drilling_method: Type.Optional(Type.String()),
    ems: Type.Optional(Type.String({ maxLength: 10 })),
    filter_pack_from: Type.Optional(Type.String()),
    filter_pack_material: Type.Optional(Type.String()),
    filter_pack_material_size: Type.Optional(Type.String()),
    filter_pack_thickness: Type.Optional(Type.String()),
    filter_pack_to: Type.Optional(Type.String()),
    final_casing_stick_up: Type.Optional(Type.String()),
    finished_well_depth: Type.Optional(Type.String()),
    ground_elevation: Type.Optional(Type.String()),
    ground_elevation_method: Type.Optional(Type.String()),
    hydraulic_conductivity: Type.Optional(Type.String({ maxLength: 100 })),
    hydro_fracturing_performed: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)]),
    ),
    hydro_fracturing_yield_increase: Type.Optional(Type.String()),
    id_plate_attached_by: Type.Optional(Type.String({ maxLength: 100 })),
    identification_plate_number: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    intended_water_use: Type.Optional(Type.String()),
    land_district: Type.Optional(Type.String()),
    latitude: Type.Optional(Type.String()),
    legal_block: Type.Optional(Type.String({ maxLength: 10 })),
    legal_district_lot: Type.Optional(Type.String({ maxLength: 20 })),
    legal_lot: Type.Optional(Type.String({ maxLength: 10 })),
    legal_pid: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    legal_plan: Type.Optional(Type.String({ maxLength: 20 })),
    legal_range: Type.Optional(Type.String({ maxLength: 10 })),
    legal_section: Type.Optional(Type.String({ maxLength: 10 })),
    legal_township: Type.Optional(Type.String({ maxLength: 20 })),
    licenced_status: Type.Optional(Type.String()),
    liner_diameter: Type.Optional(Type.String()),
    liner_from: Type.Optional(Type.String()),
    liner_material: Type.Optional(Type.String()),
    liner_thickness: Type.Optional(Type.String()),
    liner_to: Type.Optional(Type.String()),
    linerperforation_set: Type.Array(LinerPerforationSchema),
    lithologydescription_set: Type.Array(LithologyDescriptionSchema),
    longitude: Type.Optional(Type.String()),
    observation_well_number: Type.Optional(Type.String({ maxLength: 30 })),
    observation_well_status: Type.Optional(Type.String()),
    other_drilling_method: Type.Optional(Type.String({ maxLength: 50 })),
    other_screen_bottom: Type.Optional(Type.String({ maxLength: 50 })),
    other_screen_material: Type.Optional(Type.String({ maxLength: 50 })),
    owner_full_name: Type.String({ maxLength: 200 }),
    person_responsible: PersonBasicSchema,
    recommended_pump_depth: Type.Optional(Type.String()),
    recommended_pump_rate: Type.Optional(Type.String()),
    screen_bottom: Type.Optional(Type.String()),
    screen_information: Type.Optional(Type.String({ maxLength: 300 })),
    screen_intake_method: Type.Optional(Type.String()),
    screen_material: Type.Optional(Type.String()),
    screen_opening: Type.Optional(Type.String()),
    screen_set: Type.Array(ScreenSchema),
    screen_type: Type.Optional(Type.String()),
    sealant_material: Type.Optional(Type.String({ maxLength: 100 })),
    specific_storage: Type.Optional(Type.String({ maxLength: 100 })),
    specific_yield: Type.Optional(Type.String()),
    static_level_before_test: Type.Optional(Type.String()),
    static_water_level: Type.Optional(Type.String()),
    storativity: Type.Optional(Type.String()),
    street_address: Type.Optional(Type.String({ maxLength: 100 })),
    surface_seal_depth: Type.Optional(Type.String()),
    surface_seal_length: Type.Optional(Type.String()),
    surface_seal_material: Type.Optional(Type.String()),
    surface_seal_method: Type.Optional(Type.String()),
    surface_seal_thickness: Type.Optional(Type.String()),
    testing_duration: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    testing_method: Type.Optional(Type.String({ maxLength: 100 })),
    total_depth_drilled: Type.Optional(Type.String()),
    transmissivity: Type.Optional(Type.String()),
    utm_easting: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    utm_northing: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    utm_zone_code: Type.Optional(Type.String({ maxLength: 10 })),
    water_quality_characteristics: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    water_quality_colour: Type.Optional(Type.String({ maxLength: 60 })),
    water_quality_odour: Type.Optional(Type.String({ maxLength: 60 })),
    water_supply_system_name: Type.Optional(Type.String({ maxLength: 80 })),
    water_supply_system_well_name: Type.Optional(Type.String({ maxLength: 80 })),
    well: Type.Integer(),
    well_cap_type: Type.Optional(Type.String({ maxLength: 40 })),
    well_class: Type.Optional(Type.String()),
    well_disinfected: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    well_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    well_identification_plate_attached: Type.Optional(Type.String({ maxLength: 500 })),
    well_location_description: Type.Optional(Type.String({ maxLength: 500 })),
    well_orientation: Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
    well_status: Type.Optional(Type.String()),
    well_subclass: Type.Optional(Type.String({ format: 'uuid' })),
    well_tag_number: Type.Optional(Type.Integer({ readOnly: true })),
    well_yield: Type.Optional(Type.String()),
    well_yield_unit: Type.Optional(Type.String()),
    yield_estimation_duration: Type.Optional(Type.String()),
    yield_estimation_method: Type.Optional(Type.String()),
    yield_estimation_rate: Type.Optional(Type.String()),
  },
  { ref: 'WellDetail' },
)

export type WellDetail = Static<typeof WellDetailSchema>

export const WellListSchema = Type.Object(
  {
    alteration_end_date: Type.Optional(Type.String({ format: 'date' })),
    alternative_specs_submitted: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)]),
    ),
    analytic_solution_type: Type.Optional(Type.String()),
    aquifer: Type.Optional(Type.Integer()),
    aquifer_vulnerability_index: Type.Optional(Type.String()),
    artesian_flow: Type.Optional(Type.String()),
    artesian_pressure: Type.Optional(Type.String()),
    backfill_depth: Type.Optional(Type.String()),
    backfill_material: Type.Optional(Type.String({ maxLength: 100 })),
    backfill_type: Type.Optional(Type.String({ maxLength: 250 })),
    bcgs_id: Type.Optional(Type.Integer()),
    bedrock_depth: Type.Optional(Type.String()),
    boundary_effect: Type.Optional(Type.String()),
    city: Type.Optional(Type.String({ maxLength: 50 })),
    comments: Type.Optional(Type.String({ maxLength: 3000 })),
    construction_end_date: Type.Optional(Type.String({ format: 'date' })),
    construction_start_date: Type.Optional(Type.String({ format: 'date' })),
    coordinate_acquisition_code: Type.Optional(Type.String()),
    decommission_details: Type.Optional(Type.String({ maxLength: 250 })),
    decommission_end_date: Type.Optional(Type.String({ format: 'date' })),
    decommission_method: Type.Optional(Type.String()),
    decommission_reason: Type.Optional(Type.String({ maxLength: 250 })),
    decommission_start_date: Type.Optional(Type.String({ format: 'date' })),
    development_hours: Type.Optional(Type.String()),
    development_method: Type.Optional(Type.String()),
    development_notes: Type.Optional(Type.String({ maxLength: 255 })),
    diameter: Type.Optional(Type.String({ maxLength: 9 })),
    drawdown: Type.Optional(Type.String()),
    drilling_company: Type.Optional(Type.String({ format: 'uuid' })),
    drilling_method: Type.Optional(Type.String()),
    ems: Type.Optional(Type.String({ maxLength: 10 })),
    filter_pack_from: Type.Optional(Type.String()),
    filter_pack_material: Type.Optional(Type.String()),
    filter_pack_material_size: Type.Optional(Type.String()),
    filter_pack_thickness: Type.Optional(Type.String()),
    filter_pack_to: Type.Optional(Type.String()),
    final_casing_stick_up: Type.Optional(Type.String()),
    finished_well_depth: Type.Optional(Type.String()),
    ground_elevation: Type.Optional(Type.String()),
    ground_elevation_method: Type.Optional(Type.String()),
    hydraulic_conductivity: Type.Optional(Type.String({ maxLength: 100 })),
    hydro_fracturing_performed: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)]),
    ),
    hydro_fracturing_yield_increase: Type.Optional(Type.String()),
    id_plate_attached_by: Type.Optional(Type.String({ maxLength: 100 })),
    identification_plate_number: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    intended_water_use: Type.Optional(Type.String()),
    land_district: Type.Optional(Type.String()),
    latitude: Type.Optional(Type.String()),
    legal_block: Type.Optional(Type.String({ maxLength: 10 })),
    legal_district_lot: Type.Optional(Type.String({ maxLength: 20 })),
    legal_lot: Type.Optional(Type.String({ maxLength: 10 })),
    legal_pid: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    legal_plan: Type.Optional(Type.String({ maxLength: 20 })),
    legal_range: Type.Optional(Type.String({ maxLength: 10 })),
    legal_section: Type.Optional(Type.String({ maxLength: 10 })),
    legal_township: Type.Optional(Type.String({ maxLength: 20 })),
    licenced_status: Type.Optional(Type.String()),
    liner_diameter: Type.Optional(Type.String()),
    liner_from: Type.Optional(Type.String()),
    liner_material: Type.Optional(Type.String()),
    liner_thickness: Type.Optional(Type.String()),
    liner_to: Type.Optional(Type.String()),
    longitude: Type.Optional(Type.String()),
    observation_well_number: Type.Optional(Type.String({ maxLength: 30 })),
    observation_well_status: Type.Optional(Type.String()),
    other_drilling_method: Type.Optional(Type.String({ maxLength: 50 })),
    other_screen_bottom: Type.Optional(Type.String({ maxLength: 50 })),
    other_screen_material: Type.Optional(Type.String({ maxLength: 50 })),
    owner_full_name: Type.String({ maxLength: 200 }),
    recommended_pump_depth: Type.Optional(Type.String()),
    recommended_pump_rate: Type.Optional(Type.String()),
    screen_bottom: Type.Optional(Type.String()),
    screen_information: Type.Optional(Type.String({ maxLength: 300 })),
    screen_intake_method: Type.Optional(Type.String()),
    screen_material: Type.Optional(Type.String()),
    screen_opening: Type.Optional(Type.String()),
    screen_type: Type.Optional(Type.String()),
    sealant_material: Type.Optional(Type.String({ maxLength: 100 })),
    specific_storage: Type.Optional(Type.String({ maxLength: 100 })),
    specific_yield: Type.Optional(Type.String()),
    static_level_before_test: Type.Optional(Type.String()),
    static_water_level: Type.Optional(Type.String()),
    storativity: Type.Optional(Type.String()),
    street_address: Type.Optional(Type.String({ maxLength: 100 })),
    surface_seal_depth: Type.Optional(Type.String()),
    surface_seal_length: Type.Optional(Type.String()),
    surface_seal_material: Type.Optional(Type.String()),
    surface_seal_method: Type.Optional(Type.String()),
    surface_seal_thickness: Type.Optional(Type.String()),
    testing_duration: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    testing_method: Type.Optional(Type.String({ maxLength: 100 })),
    total_depth_drilled: Type.Optional(Type.String()),
    transmissivity: Type.Optional(Type.String()),
    utm_easting: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    utm_northing: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    utm_zone_code: Type.Optional(Type.String({ maxLength: 10 })),
    water_quality_characteristics: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    water_quality_colour: Type.Optional(Type.String({ maxLength: 60 })),
    water_quality_odour: Type.Optional(Type.String({ maxLength: 60 })),
    water_supply_system_name: Type.Optional(Type.String({ maxLength: 80 })),
    water_supply_system_well_name: Type.Optional(Type.String({ maxLength: 80 })),
    well_cap_type: Type.Optional(Type.String({ maxLength: 40 })),
    well_class: Type.Optional(Type.String()),
    well_disinfected: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    well_guid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    well_identification_plate_attached: Type.Optional(Type.String({ maxLength: 500 })),
    well_location_description: Type.Optional(Type.String({ maxLength: 500 })),
    well_orientation: Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
    well_status: Type.Optional(Type.String()),
    well_subclass: Type.Optional(Type.String({ format: 'uuid' })),
    well_tag_number: Type.Optional(Type.Integer({ readOnly: true })),
    well_yield: Type.Optional(Type.String()),
    well_yield_unit: Type.Optional(Type.String()),
    yield_estimation_duration: Type.Optional(Type.String()),
    yield_estimation_method: Type.Optional(Type.String()),
    yield_estimation_rate: Type.Optional(Type.String()),
  },
  { ref: 'WellList' },
)

export type WellList = Static<typeof WellListSchema>

export const WellTagSearchSchema = Type.Object(
  {
    owner_full_name: Type.String({ maxLength: 200 }),
    well_tag_number: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'WellTagSearch' },
)

export type WellTagSearch = Static<typeof WellTagSearchSchema>

export const BearerSecurityScheme = { in: 'header', name: 'JWT', type: 'apiKey' }
