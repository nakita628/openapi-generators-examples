import { t } from 'elysia'

export const ApplicationStatusCodeSchema = t.Object(
  {
    code: t.ReadonlyOptional(t.String({ title: 'Code', readOnly: true })),
    description: t.String({ maxLength: 100, title: 'Description' }),
  },
  { title: 'Current status' },
)

export const QualificationSchema = t.Object({
  description: t.ReadonlyOptional(t.String({ title: 'Description', readOnly: true })),
  well_class: t.String({ title: 'Well class' }),
})

export const SubactivitySchema = t.Object(
  {
    description: t.String({ maxLength: 100, title: 'Description' }),
    qualification_set: t.ReadonlyOptional(t.Array(QualificationSchema, { readOnly: true })),
    registries_subactivity_code: t.ReadonlyOptional(
      t.String({ title: 'Registries subactivity code', readOnly: true }),
    ),
  },
  { title: 'Subactivity' },
)

export const ApplicationListSchema = t.Object({
  cert_authority: t.ReadonlyOptional(t.String({ title: 'Cert authority', readOnly: true })),
  certificate: t.ReadonlyOptional(t.String({ title: 'Certificate', readOnly: true })),
  current_status: t.Optional(ApplicationStatusCodeSchema),
  display_status: t.ReadonlyOptional(t.String({ title: 'Display status', readOnly: true })),
  qualifications: t.ReadonlyOptional(t.Array(QualificationSchema, { readOnly: true })),
  removal_date: t.Optional(t.Date({ title: 'Removal date' })),
  subactivity: SubactivitySchema,
})

export const AquiferSchema = t.Object({
  aquifer_id: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Aquifer ID Number', readOnly: true }),
  ),
  aquifer_name: t.Optional(t.String({ maxLength: 100, title: 'Aquifer name' })),
  area: t.Optional(t.String({ title: 'Size (square km)' })),
  demand: t.Optional(t.String({ title: 'Demand Reference' })),
  demand_description: t.ReadonlyOptional(t.String({ title: 'Demand description', readOnly: true })),
  known_water_use: t.Optional(t.String({ title: 'Known Water Use Reference' })),
  known_water_use_description: t.ReadonlyOptional(
    t.String({ title: 'Known water use description', readOnly: true }),
  ),
  litho_stratographic_unit: t.Optional(
    t.String({ maxLength: 100, title: 'Lithographic Stratographic Unit' }),
  ),
  location_description: t.Optional(t.String({ maxLength: 100, title: 'Description of Location' })),
  mapping_year: t.Optional(
    t.Integer({
      minimum: 1990,
      maximum: 2019,
      title: 'Date of Mapping',
      description: 'Use the following format: ',
    }),
  ),
  material: t.Optional(t.String({ title: 'Material Reference' })),
  material_description: t.ReadonlyOptional(
    t.String({ title: 'Material description', readOnly: true }),
  ),
  notes: t.Optional(
    t.String({ maxLength: 2000, title: 'Notes on Aquifer, for internal use only.' }),
  ),
  productivity: t.Optional(t.String({ title: 'Productivity Reference' })),
  productivity_description: t.ReadonlyOptional(
    t.String({ title: 'Productivity description', readOnly: true }),
  ),
  quality_concern: t.Optional(t.String({ title: 'Quality Concern Reference' })),
  quality_concern_description: t.ReadonlyOptional(
    t.String({ title: 'Quality concern description', readOnly: true }),
  ),
  subtype: t.Optional(t.String({ title: 'Subtype Reference' })),
  subtype_description: t.ReadonlyOptional(
    t.String({ title: 'Subtype description', readOnly: true }),
  ),
  vulnerability: t.Optional(t.String({ title: 'Aquifer Vulnerabiliy' })),
  vulnerability_description: t.ReadonlyOptional(
    t.String({ title: 'Vulnerability description', readOnly: true }),
  ),
})

export const AquiferDemandSchema = t.Object({
  code: t.String({ maxLength: 1, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const AquiferMaterialSchema = t.Object({
  code: t.String({ maxLength: 10, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const AquiferProductivitySchema = t.Object({
  code: t.String({ maxLength: 1, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const AquiferSerializerBasicSchema = t.Object({
  aquifer_id: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Aquifer ID Number', readOnly: true }),
  ),
  description: t.ReadonlyOptional(t.String({ title: 'Description', readOnly: true })),
})

export const AquiferSubtypeSchema = t.Object({
  code: t.String({ maxLength: 3, title: 'Code' }),
  description: t.String({ title: 'Description' }),
})

export const AquiferVulnerabilitySchema = t.Object({
  code: t.String({ maxLength: 1, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const CasingSchema = t.Object({
  casing_code: t.Optional(t.String({ title: 'Casing Type Code' })),
  casing_material: t.Optional(t.String({ title: 'Casing Material Code' })),
  diameter: t.String({ title: 'Diameter' }),
  drive_shoe: t.Optional(t.Union([t.Literal(false), t.Literal(true)], { title: 'Drive Shoe' })),
  end: t.String({ title: 'To' }),
  start: t.String({ title: 'From' }),
  wall_thickness: t.Optional(t.String({ title: 'Wall Thickness' })),
})

export const OrganizationSchema = t.Object(
  {
    city: t.Optional(t.String({ maxLength: 50, title: 'Town/City' })),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email adddress' })),
    fax_tel: t.Optional(t.String({ maxLength: 15, title: 'Fax number' })),
    main_tel: t.Optional(t.String({ maxLength: 15, title: 'Telephone number' })),
    name: t.String({ maxLength: 200, title: 'Name' }),
    org_guid: t.ReadonlyOptional(
      t.String({ format: 'uuid', title: 'Organization UUID', readOnly: true }),
    ),
    org_verbose_name: t.ReadonlyOptional(t.String({ title: 'Org verbose name', readOnly: true })),
    postal_code: t.Optional(t.String({ maxLength: 10, title: 'Postal Code' })),
    province_state: t.String({ title: 'Province/State' }),
    street_address: t.Optional(t.String({ maxLength: 100, title: 'Street Address' })),
    website_url: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Website' })),
  },
  { title: 'Organization' },
)

export const CityListSchema = t.Object({ organization: OrganizationSchema })

export const DecommissionDescriptionSchema = t.Object({
  end: t.String({ title: 'Decommissioned To' }),
  material: t.String({ title: 'Material' }),
  observations: t.Optional(t.String({ maxLength: 255, title: 'Observations' })),
  start: t.String({ title: 'Decommissioned From' }),
})

export const LinerPerforationSchema = t.Object({
  end: t.String({ title: 'Perforated To' }),
  start: t.String({ title: 'Perforated From' }),
})

export const LithologyDescriptionSchema = t.Object({
  lithology_colour: t.Optional(t.String({ title: 'Colour' })),
  lithology_from: t.Optional(t.String({ title: 'From' })),
  lithology_hardness: t.Optional(t.String({ title: 'Hardness' })),
  lithology_moisture: t.Optional(t.String({ title: 'Moisture' })),
  lithology_raw_data: t.Optional(t.String({ maxLength: 250, title: 'Raw Data' })),
  lithology_to: t.Optional(t.String({ title: 'To' })),
  water_bearing_estimated_flow: t.Optional(t.String({ title: 'Water Bearing Estimated Flow' })),
})

export const OrganizationListSchema = t.Object(
  {
    city: t.Optional(t.String({ maxLength: 50, title: 'Town/City' })),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email adddress' })),
    fax_tel: t.Optional(t.String({ maxLength: 15, title: 'Fax number' })),
    main_tel: t.Optional(t.String({ maxLength: 15, title: 'Telephone number' })),
    name: t.String({ maxLength: 200, title: 'Name' }),
    org_guid: t.ReadonlyOptional(
      t.String({ format: 'uuid', title: 'Organization UUID', readOnly: true }),
    ),
    org_verbose_name: t.ReadonlyOptional(t.String({ title: 'Org verbose name', readOnly: true })),
    postal_code: t.Optional(t.String({ maxLength: 10, title: 'Postal Code' })),
    province_state: t.String({ title: 'Province/State' }),
    street_address: t.Optional(t.String({ maxLength: 100, title: 'Street Address' })),
    website_url: t.Optional(t.String({ format: 'uri', maxLength: 200, title: 'Website' })),
  },
  { title: 'Organization' },
)

export const OrganizationNameListSchema = t.Object(
  {
    name: t.String({ maxLength: 200, title: 'Name' }),
    org_guid: t.ReadonlyOptional(
      t.String({ format: 'uuid', title: 'Organization UUID', readOnly: true }),
    ),
    org_verbose_name: t.ReadonlyOptional(t.String({ title: 'Org verbose name', readOnly: true })),
  },
  { title: 'Company of person responsible' },
)

export const PersonBasicSchema = t.Object(
  {
    name: t.ReadonlyOptional(t.String({ title: 'Name', readOnly: true })),
    person_guid: t.ReadonlyOptional(
      t.String({ format: 'uuid', title: 'Person UUID', readOnly: true }),
    ),
  },
  { title: 'Person responsible' },
)

export const RegistrationsListSchema = t.Object({
  activity: t.ReadonlyOptional(t.String({ title: 'Activity', readOnly: true })),
  activity_description: t.ReadonlyOptional(
    t.String({ title: 'Activity description', readOnly: true }),
  ),
  applications: t.ReadonlyOptional(t.Array(ApplicationListSchema, { readOnly: true })),
  organization: OrganizationListSchema,
  registration_no: t.Optional(t.String({ maxLength: 15, title: 'Registration no' })),
})

export const PersonListSchema = t.Object({
  contact_cell: t.Optional(t.String({ maxLength: 15, title: 'Contact cell number' })),
  contact_email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
  contact_tel: t.Optional(t.String({ maxLength: 15, title: 'Contact telephone number' })),
  first_name: t.String({ maxLength: 100, title: 'First name' }),
  person_guid: t.ReadonlyOptional(
    t.String({ format: 'uuid', title: 'Person UUID', readOnly: true }),
  ),
  registrations: t.ReadonlyOptional(t.Array(RegistrationsListSchema, { readOnly: true })),
  surname: t.String({ maxLength: 100, title: 'Surname' }),
})

export const RegistrationsNumberSchema = t.Object({
  registration_no: t.Optional(t.String({ maxLength: 15, title: 'Registration no' })),
  registries_activity: t.String({ title: 'Registries activity' }),
})

export const PersonNameSchema = t.Object({
  name: t.ReadonlyOptional(t.String({ title: 'Name', readOnly: true })),
  person_guid: t.ReadonlyOptional(
    t.String({ format: 'uuid', title: 'Person UUID', readOnly: true }),
  ),
  registrations: t.ReadonlyOptional(t.Array(RegistrationsNumberSchema, { readOnly: true })),
})

export const QualityConcernSchema = t.Object({
  code: t.String({ maxLength: 2, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const ScreenSchema = t.Object({
  assembly_type: t.String({ title: 'Assembly type' }),
  end: t.String({ title: 'To' }),
  internal_diameter: t.Optional(t.String({ title: 'Diameter' })),
  slot_size: t.Optional(t.String({ title: 'Slot Size' })),
  start: t.String({ title: 'From' }),
})

export const SurveySchema = t.Object({
  survey_guid: t.ReadonlyOptional(
    t.String({ format: 'uuid', title: 'Survey guid', readOnly: true }),
  ),
  survey_introduction_text: t.Optional(t.String({ maxLength: 250, title: 'Introduction Text' })),
  survey_link: t.Optional(t.String({ maxLength: 100, title: 'Link' })),
  survey_page: t.Optional(t.UnionEnum(['w', 'r', 's', 'a'], { title: 'Page', default: undefined })),
})

export const WaterUseSchema = t.Object({
  code: t.String({ maxLength: 2, title: 'Code' }),
  description: t.String({ maxLength: 100, title: 'Description' }),
})

export const WellDetailSchema = t.Object({
  alteration_end_date: t.Optional(t.Date({ title: 'Alteration Date' })),
  alternative_specs_submitted: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], {
      title: 'Alternative specs submitted (if required)',
    }),
  ),
  analytic_solution_type: t.Optional(t.String({ title: 'Analytic Solution Type' })),
  aquifer: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Aquifer ID Number' })),
  aquifer_vulnerability_index: t.Optional(t.String({ title: 'AVI' })),
  artesian_flow: t.Optional(t.String({ title: 'Artesian Flow' })),
  artesian_pressure: t.Optional(t.String({ title: 'Artesian Pressure' })),
  backfill_depth: t.Optional(t.String({ title: 'Backfill Depth' })),
  backfill_material: t.Optional(t.String({ maxLength: 100, title: 'Backfill Material' })),
  backfill_type: t.Optional(
    t.String({ maxLength: 250, title: 'Backfill Material Above Surface Seal' }),
  ),
  bcgs_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'BCGS Mapsheet Number' })),
  bedrock_depth: t.Optional(t.String({ title: 'Depth to Bedrock' })),
  boundary_effect: t.Optional(t.String({ title: 'Boundary Effect' })),
  casing_set: t.Array(CasingSchema),
  city: t.Optional(t.String({ maxLength: 50, title: 'Town/City' })),
  comments: t.Optional(t.String({ maxLength: 3000, title: 'Comments' })),
  company_of_person_responsible: OrganizationNameListSchema,
  construction_end_date: t.Optional(t.Date({ title: 'Construction Date' })),
  construction_start_date: t.Optional(t.Date({ title: 'Construction Start Date' })),
  coordinate_acquisition_code: t.Optional(t.String({ title: 'Location Accuracy Code' })),
  decommission_description_set: t.Array(DecommissionDescriptionSchema),
  decommission_details: t.Optional(t.String({ maxLength: 250, title: 'Decommission Details' })),
  decommission_end_date: t.Optional(t.Date({ title: 'Decommission Date' })),
  decommission_method: t.Optional(t.String({ title: 'Method of Decommission' })),
  decommission_reason: t.Optional(t.String({ maxLength: 250, title: 'Reason for Decommission' })),
  decommission_start_date: t.Optional(t.Date({ title: 'Decommission Start Date' })),
  development_hours: t.Optional(t.String({ title: 'Development Total Duration' })),
  development_method: t.Optional(t.String({ title: 'Developed By' })),
  development_notes: t.Optional(t.String({ maxLength: 255, title: 'Development Notes' })),
  diameter: t.Optional(t.String({ maxLength: 9, title: 'Diameter' })),
  drawdown: t.Optional(t.String({ title: 'Drawdown' })),
  drilling_company: t.Optional(t.String({ format: 'uuid', title: 'Drilling Company' })),
  drilling_method: t.Optional(t.String({ title: 'Drilling Method' })),
  ems: t.Optional(t.String({ maxLength: 10, title: 'Environmental Monitoring System (EMS) ID' })),
  filter_pack_from: t.Optional(t.String({ title: 'Filter Pack From' })),
  filter_pack_material: t.Optional(t.String({ title: 'Filter Pack Material' })),
  filter_pack_material_size: t.Optional(t.String({ title: 'Filter Pack Material Size' })),
  filter_pack_thickness: t.Optional(t.String({ title: 'Filter Pack Thickness' })),
  filter_pack_to: t.Optional(t.String({ title: 'Filter Pack To' })),
  final_casing_stick_up: t.Optional(t.String({ title: 'Final Casing Stick Up' })),
  finished_well_depth: t.Optional(t.String({ title: 'Finished Well Depth' })),
  ground_elevation: t.Optional(t.String({ title: 'Ground Elevation' })),
  ground_elevation_method: t.Optional(t.String({ title: 'Elevation Determined By' })),
  hydraulic_conductivity: t.Optional(t.String({ maxLength: 100, title: 'Hydraulic Conductivity' })),
  hydro_fracturing_performed: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Hydro-fracturing Performed?' }),
  ),
  hydro_fracturing_yield_increase: t.Optional(
    t.String({ title: 'Well Yield Increase Due to Hydro-fracturing' }),
  ),
  id_plate_attached_by: t.Optional(
    t.String({ maxLength: 100, title: 'Well identification plate attached by' }),
  ),
  identification_plate_number: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, title: 'Well Identification Plate Number' }),
  ),
  intended_water_use: t.Optional(t.String({ title: 'Intended Water Use' })),
  land_district: t.Optional(t.String({ title: 'Land District' })),
  latitude: t.Optional(t.String({ title: 'Latitude' })),
  legal_block: t.Optional(t.String({ maxLength: 10, title: 'Block' })),
  legal_district_lot: t.Optional(t.String({ maxLength: 20, title: 'District Lot' })),
  legal_lot: t.Optional(t.String({ maxLength: 10, title: 'Lot' })),
  legal_pid: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      title: 'Property Identification Description (PID)',
    }),
  ),
  legal_plan: t.Optional(t.String({ maxLength: 20, title: 'Plan' })),
  legal_range: t.Optional(t.String({ maxLength: 10, title: 'Range' })),
  legal_section: t.Optional(t.String({ maxLength: 10, title: 'Section' })),
  legal_township: t.Optional(t.String({ maxLength: 20, title: 'Township' })),
  licenced_status: t.Optional(t.String({ title: 'Licenced Status' })),
  liner_diameter: t.Optional(t.String({ title: 'Liner Diameter' })),
  liner_from: t.Optional(t.String({ title: 'Liner From' })),
  liner_material: t.Optional(t.String({ title: 'Liner Material' })),
  liner_thickness: t.Optional(t.String({ title: 'Liner Thickness' })),
  liner_to: t.Optional(t.String({ title: 'Liner To' })),
  linerperforation_set: t.Array(LinerPerforationSchema),
  lithologydescription_set: t.Array(LithologyDescriptionSchema),
  longitude: t.Optional(t.String({ title: 'Longitude' })),
  observation_well_number: t.Optional(
    t.String({ maxLength: 30, title: 'Observation Well Number' }),
  ),
  observation_well_status: t.Optional(t.String({ title: 'Observation Well Status' })),
  other_drilling_method: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Drilling Method' }),
  ),
  other_screen_bottom: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Screen Bottom' }),
  ),
  other_screen_material: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Screen Material' }),
  ),
  owner_full_name: t.String({ maxLength: 200, title: 'Owner Name' }),
  person_responsible: PersonBasicSchema,
  recommended_pump_depth: t.Optional(t.String({ title: 'Recommended pump depth' })),
  recommended_pump_rate: t.Optional(t.String({ title: 'Recommended pump rate' })),
  screen_bottom: t.Optional(t.String({ title: 'Bottom' })),
  screen_information: t.Optional(t.String({ maxLength: 300, title: 'Screen Information' })),
  screen_intake_method: t.Optional(t.String({ title: 'Intake Method' })),
  screen_material: t.Optional(t.String({ title: 'Material' })),
  screen_opening: t.Optional(t.String({ title: 'Opening' })),
  screen_set: t.Array(ScreenSchema),
  screen_type: t.Optional(t.String({ title: 'Type' })),
  sealant_material: t.Optional(t.String({ maxLength: 100, title: 'Sealant Material' })),
  specific_storage: t.Optional(t.String({ maxLength: 100, title: 'Specific Storage' })),
  specific_yield: t.Optional(t.String({ title: 'Specific Yield' })),
  static_level_before_test: t.Optional(t.String({ title: 'SWL Before Test' })),
  static_water_level: t.Optional(t.String({ title: 'Static Water Level (BTOC)' })),
  storativity: t.Optional(t.String({ title: 'Storativity' })),
  street_address: t.Optional(t.String({ maxLength: 100, title: 'Street Address' })),
  surface_seal_depth: t.Optional(t.String({ title: 'Surface Seal Depth' })),
  surface_seal_length: t.Optional(t.String({ title: 'Surface Seal Length' })),
  surface_seal_material: t.Optional(t.String({ title: 'Surface Seal Material' })),
  surface_seal_method: t.Optional(t.String({ title: 'Surface Seal Installation Method' })),
  surface_seal_thickness: t.Optional(t.String({ title: 'Surface Seal Thickness' })),
  testing_duration: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, title: 'Testing duration' }),
  ),
  testing_method: t.Optional(t.String({ maxLength: 100, title: 'Testing Method' })),
  total_depth_drilled: t.Optional(t.String({ title: 'Total Depth Drilled' })),
  transmissivity: t.Optional(t.String({ title: 'Transmissivity' })),
  utm_easting: t.Optional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, title: 'UTM Easting' }),
  ),
  utm_northing: t.Optional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, title: 'UTM Northing' }),
  ),
  utm_zone_code: t.Optional(t.String({ maxLength: 10, title: 'Zone' })),
  water_quality_characteristics: t.Optional(
    t.Array(t.String({ title: 'Obvious Water Quality Characteristics' }), { uniqueItems: true }),
  ),
  water_quality_colour: t.Optional(t.String({ maxLength: 60, title: 'Water Quality Colour' })),
  water_quality_odour: t.Optional(t.String({ maxLength: 60, title: 'Water Quality Odour' })),
  water_supply_system_name: t.Optional(
    t.String({ maxLength: 80, title: 'Water Supply System Name' }),
  ),
  water_supply_system_well_name: t.Optional(
    t.String({ maxLength: 80, title: 'Water Supply System Well Name' }),
  ),
  well: t.Integer({ maximum: 9007199254740991, title: 'Well' }),
  well_cap_type: t.Optional(t.String({ maxLength: 40, title: 'Well Cap' })),
  well_class: t.Optional(t.String({ title: 'Well Class' })),
  well_disinfected: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Well Disinfected' }),
  ),
  well_guid: t.ReadonlyOptional(t.String({ format: 'uuid', title: 'Well guid', readOnly: true })),
  well_identification_plate_attached: t.Optional(
    t.String({ maxLength: 500, title: 'Well Identification Plate Is Attached' }),
  ),
  well_location_description: t.Optional(
    t.String({ maxLength: 500, title: 'Description of Well Location' }),
  ),
  well_orientation: t.Optional(
    t.Union([t.Literal(true), t.Literal(false)], { title: 'Orientation of Well' }),
  ),
  well_status: t.Optional(t.String({ title: 'Well Status' })),
  well_subclass: t.Optional(t.String({ format: 'uuid', title: 'Well Subclass' })),
  well_tag_number: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Well Tag Number', readOnly: true }),
  ),
  well_yield: t.Optional(t.String({ title: 'Estimated Well Yield' })),
  well_yield_unit: t.Optional(t.String({ title: 'Well yield unit' })),
  yield_estimation_duration: t.Optional(t.String({ title: 'Estimation Duration' })),
  yield_estimation_method: t.Optional(t.String({ title: 'Estimation Method' })),
  yield_estimation_rate: t.Optional(t.String({ title: 'Estimation Rate' })),
})

export const WellListSchema = t.Object({
  alteration_end_date: t.Optional(t.Date({ title: 'Alteration Date' })),
  alternative_specs_submitted: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], {
      title: 'Alternative specs submitted (if required)',
    }),
  ),
  analytic_solution_type: t.Optional(t.String({ title: 'Analytic Solution Type' })),
  aquifer: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Aquifer ID Number' })),
  aquifer_vulnerability_index: t.Optional(t.String({ title: 'AVI' })),
  artesian_flow: t.Optional(t.String({ title: 'Artesian Flow' })),
  artesian_pressure: t.Optional(t.String({ title: 'Artesian Pressure' })),
  backfill_depth: t.Optional(t.String({ title: 'Backfill Depth' })),
  backfill_material: t.Optional(t.String({ maxLength: 100, title: 'Backfill Material' })),
  backfill_type: t.Optional(
    t.String({ maxLength: 250, title: 'Backfill Material Above Surface Seal' }),
  ),
  bcgs_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'BCGS Mapsheet Number' })),
  bedrock_depth: t.Optional(t.String({ title: 'Depth to Bedrock' })),
  boundary_effect: t.Optional(t.String({ title: 'Boundary Effect' })),
  city: t.Optional(t.String({ maxLength: 50, title: 'Town/City' })),
  comments: t.Optional(t.String({ maxLength: 3000, title: 'Comments' })),
  construction_end_date: t.Optional(t.Date({ title: 'Construction Date' })),
  construction_start_date: t.Optional(t.Date({ title: 'Construction Start Date' })),
  coordinate_acquisition_code: t.Optional(t.String({ title: 'Location Accuracy Code' })),
  decommission_details: t.Optional(t.String({ maxLength: 250, title: 'Decommission Details' })),
  decommission_end_date: t.Optional(t.Date({ title: 'Decommission Date' })),
  decommission_method: t.Optional(t.String({ title: 'Method of Decommission' })),
  decommission_reason: t.Optional(t.String({ maxLength: 250, title: 'Reason for Decommission' })),
  decommission_start_date: t.Optional(t.Date({ title: 'Decommission Start Date' })),
  development_hours: t.Optional(t.String({ title: 'Development Total Duration' })),
  development_method: t.Optional(t.String({ title: 'Developed By' })),
  development_notes: t.Optional(t.String({ maxLength: 255, title: 'Development Notes' })),
  diameter: t.Optional(t.String({ maxLength: 9, title: 'Diameter' })),
  drawdown: t.Optional(t.String({ title: 'Drawdown' })),
  drilling_company: t.Optional(t.String({ format: 'uuid', title: 'Drilling Company' })),
  drilling_method: t.Optional(t.String({ title: 'Drilling Method' })),
  ems: t.Optional(t.String({ maxLength: 10, title: 'Environmental Monitoring System (EMS) ID' })),
  filter_pack_from: t.Optional(t.String({ title: 'Filter Pack From' })),
  filter_pack_material: t.Optional(t.String({ title: 'Filter Pack Material' })),
  filter_pack_material_size: t.Optional(t.String({ title: 'Filter Pack Material Size' })),
  filter_pack_thickness: t.Optional(t.String({ title: 'Filter Pack Thickness' })),
  filter_pack_to: t.Optional(t.String({ title: 'Filter Pack To' })),
  final_casing_stick_up: t.Optional(t.String({ title: 'Final Casing Stick Up' })),
  finished_well_depth: t.Optional(t.String({ title: 'Finished Well Depth' })),
  ground_elevation: t.Optional(t.String({ title: 'Ground Elevation' })),
  ground_elevation_method: t.Optional(t.String({ title: 'Elevation Determined By' })),
  hydraulic_conductivity: t.Optional(t.String({ maxLength: 100, title: 'Hydraulic Conductivity' })),
  hydro_fracturing_performed: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Hydro-fracturing Performed?' }),
  ),
  hydro_fracturing_yield_increase: t.Optional(
    t.String({ title: 'Well Yield Increase Due to Hydro-fracturing' }),
  ),
  id_plate_attached_by: t.Optional(
    t.String({ maxLength: 100, title: 'Well identification plate attached by' }),
  ),
  identification_plate_number: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, title: 'Well Identification Plate Number' }),
  ),
  intended_water_use: t.Optional(t.String({ title: 'Intended Water Use' })),
  land_district: t.Optional(t.String({ title: 'Land District' })),
  latitude: t.Optional(t.String({ title: 'Latitude' })),
  legal_block: t.Optional(t.String({ maxLength: 10, title: 'Block' })),
  legal_district_lot: t.Optional(t.String({ maxLength: 20, title: 'District Lot' })),
  legal_lot: t.Optional(t.String({ maxLength: 10, title: 'Lot' })),
  legal_pid: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      title: 'Property Identification Description (PID)',
    }),
  ),
  legal_plan: t.Optional(t.String({ maxLength: 20, title: 'Plan' })),
  legal_range: t.Optional(t.String({ maxLength: 10, title: 'Range' })),
  legal_section: t.Optional(t.String({ maxLength: 10, title: 'Section' })),
  legal_township: t.Optional(t.String({ maxLength: 20, title: 'Township' })),
  licenced_status: t.Optional(t.String({ title: 'Licenced Status' })),
  liner_diameter: t.Optional(t.String({ title: 'Liner Diameter' })),
  liner_from: t.Optional(t.String({ title: 'Liner From' })),
  liner_material: t.Optional(t.String({ title: 'Liner Material' })),
  liner_thickness: t.Optional(t.String({ title: 'Liner Thickness' })),
  liner_to: t.Optional(t.String({ title: 'Liner To' })),
  longitude: t.Optional(t.String({ title: 'Longitude' })),
  observation_well_number: t.Optional(
    t.String({ maxLength: 30, title: 'Observation Well Number' }),
  ),
  observation_well_status: t.Optional(t.String({ title: 'Observation Well Status' })),
  other_drilling_method: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Drilling Method' }),
  ),
  other_screen_bottom: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Screen Bottom' }),
  ),
  other_screen_material: t.Optional(
    t.String({ maxLength: 50, title: 'Specify Other Screen Material' }),
  ),
  owner_full_name: t.String({ maxLength: 200, title: 'Owner Name' }),
  recommended_pump_depth: t.Optional(t.String({ title: 'Recommended pump depth' })),
  recommended_pump_rate: t.Optional(t.String({ title: 'Recommended pump rate' })),
  screen_bottom: t.Optional(t.String({ title: 'Bottom' })),
  screen_information: t.Optional(t.String({ maxLength: 300, title: 'Screen Information' })),
  screen_intake_method: t.Optional(t.String({ title: 'Intake Method' })),
  screen_material: t.Optional(t.String({ title: 'Material' })),
  screen_opening: t.Optional(t.String({ title: 'Opening' })),
  screen_type: t.Optional(t.String({ title: 'Type' })),
  sealant_material: t.Optional(t.String({ maxLength: 100, title: 'Sealant Material' })),
  specific_storage: t.Optional(t.String({ maxLength: 100, title: 'Specific Storage' })),
  specific_yield: t.Optional(t.String({ title: 'Specific Yield' })),
  static_level_before_test: t.Optional(t.String({ title: 'SWL Before Test' })),
  static_water_level: t.Optional(t.String({ title: 'Static Water Level (BTOC)' })),
  storativity: t.Optional(t.String({ title: 'Storativity' })),
  street_address: t.Optional(t.String({ maxLength: 100, title: 'Street Address' })),
  surface_seal_depth: t.Optional(t.String({ title: 'Surface Seal Depth' })),
  surface_seal_length: t.Optional(t.String({ title: 'Surface Seal Length' })),
  surface_seal_material: t.Optional(t.String({ title: 'Surface Seal Material' })),
  surface_seal_method: t.Optional(t.String({ title: 'Surface Seal Installation Method' })),
  surface_seal_thickness: t.Optional(t.String({ title: 'Surface Seal Thickness' })),
  testing_duration: t.Optional(
    t.Integer({ minimum: 0, maximum: 2147483647, title: 'Testing duration' }),
  ),
  testing_method: t.Optional(t.String({ maxLength: 100, title: 'Testing Method' })),
  total_depth_drilled: t.Optional(t.String({ title: 'Total Depth Drilled' })),
  transmissivity: t.Optional(t.String({ title: 'Transmissivity' })),
  utm_easting: t.Optional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, title: 'UTM Easting' }),
  ),
  utm_northing: t.Optional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, title: 'UTM Northing' }),
  ),
  utm_zone_code: t.Optional(t.String({ maxLength: 10, title: 'Zone' })),
  water_quality_characteristics: t.Optional(
    t.Array(t.String({ title: 'Obvious Water Quality Characteristics' }), { uniqueItems: true }),
  ),
  water_quality_colour: t.Optional(t.String({ maxLength: 60, title: 'Water Quality Colour' })),
  water_quality_odour: t.Optional(t.String({ maxLength: 60, title: 'Water Quality Odour' })),
  water_supply_system_name: t.Optional(
    t.String({ maxLength: 80, title: 'Water Supply System Name' }),
  ),
  water_supply_system_well_name: t.Optional(
    t.String({ maxLength: 80, title: 'Water Supply System Well Name' }),
  ),
  well_cap_type: t.Optional(t.String({ maxLength: 40, title: 'Well Cap' })),
  well_class: t.Optional(t.String({ title: 'Well Class' })),
  well_disinfected: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], { title: 'Well Disinfected' }),
  ),
  well_guid: t.ReadonlyOptional(t.String({ format: 'uuid', title: 'Well guid', readOnly: true })),
  well_identification_plate_attached: t.Optional(
    t.String({ maxLength: 500, title: 'Well Identification Plate Is Attached' }),
  ),
  well_location_description: t.Optional(
    t.String({ maxLength: 500, title: 'Description of Well Location' }),
  ),
  well_orientation: t.Optional(
    t.Union([t.Literal(true), t.Literal(false)], { title: 'Orientation of Well' }),
  ),
  well_status: t.Optional(t.String({ title: 'Well Status' })),
  well_subclass: t.Optional(t.String({ format: 'uuid', title: 'Well Subclass' })),
  well_tag_number: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Well Tag Number', readOnly: true }),
  ),
  well_yield: t.Optional(t.String({ title: 'Estimated Well Yield' })),
  well_yield_unit: t.Optional(t.String({ title: 'Well yield unit' })),
  yield_estimation_duration: t.Optional(t.String({ title: 'Estimation Duration' })),
  yield_estimation_method: t.Optional(t.String({ title: 'Estimation Method' })),
  yield_estimation_rate: t.Optional(t.String({ title: 'Estimation Rate' })),
})

export const WellTagSearchSchema = t.Object({
  owner_full_name: t.String({ maxLength: 200, title: 'Owner Name' }),
  well_tag_number: t.ReadonlyOptional(
    t.Integer({ maximum: 9007199254740991, title: 'Well Tag Number', readOnly: true }),
  ),
})
