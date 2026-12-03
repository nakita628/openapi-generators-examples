import * as v from 'valibot'

export const ApplicationStatusCodeSchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'ApplicationStatusCode' }),
)

export type ApplicationStatusCode = v.InferOutput<typeof ApplicationStatusCodeSchema>

export const QualificationSchema = v.pipe(
  v.object({
    description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    well_class: v.string(),
  }),
  v.metadata({ ref: 'Qualification' }),
)

export type Qualification = v.InferOutput<typeof QualificationSchema>

export const SubactivitySchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.maxCodePoints(100)),
    qualification_set: v.optional(
      v.pipe(v.array(QualificationSchema), v.metadata({ readOnly: true })),
    ),
    registries_subactivity_code: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'Subactivity' }),
)

export type Subactivity = v.InferOutput<typeof SubactivitySchema>

export const ApplicationListSchema = v.pipe(
  v.object({
    cert_authority: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    certificate: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    current_status: v.optional(ApplicationStatusCodeSchema),
    display_status: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    qualifications: v.optional(
      v.pipe(v.array(QualificationSchema), v.metadata({ readOnly: true })),
    ),
    removal_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    subactivity: SubactivitySchema,
  }),
  v.metadata({ ref: 'ApplicationList' }),
)

export type ApplicationList = v.InferOutput<typeof ApplicationListSchema>

export const AquiferSchema = v.pipe(
  v.partial(
    v.object({
      aquifer_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      aquifer_name: v.pipe(v.string(), v.maxCodePoints(100)),
      area: v.string(),
      demand: v.string(),
      demand_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      known_water_use: v.string(),
      known_water_use_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      litho_stratographic_unit: v.pipe(v.string(), v.maxCodePoints(100)),
      location_description: v.pipe(v.string(), v.maxCodePoints(100)),
      mapping_year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1990), v.maxValue(2019)),
        v.description('Use the following format: '),
      ),
      material: v.string(),
      material_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      notes: v.pipe(v.string(), v.maxCodePoints(2000)),
      productivity: v.string(),
      productivity_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      quality_concern: v.string(),
      quality_concern_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      subtype: v.string(),
      subtype_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
      vulnerability: v.string(),
      vulnerability_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'Aquifer' }),
)

export type Aquifer = v.InferOutput<typeof AquiferSchema>

export const AquiferDemandSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(1)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'AquiferDemand' }),
)

export type AquiferDemand = v.InferOutput<typeof AquiferDemandSchema>

export const AquiferMaterialSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(10)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'AquiferMaterial' }),
)

export type AquiferMaterial = v.InferOutput<typeof AquiferMaterialSchema>

export const AquiferProductivitySchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(1)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'AquiferProductivity' }),
)

export type AquiferProductivity = v.InferOutput<typeof AquiferProductivitySchema>

export const AquiferSerializerBasicSchema = v.pipe(
  v.partial(
    v.object({
      aquifer_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      description: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'AquiferSerializerBasic' }),
)

export type AquiferSerializerBasic = v.InferOutput<typeof AquiferSerializerBasicSchema>

export const AquiferSubtypeSchema = v.pipe(
  v.object({ code: v.pipe(v.string(), v.maxCodePoints(3)), description: v.string() }),
  v.metadata({ ref: 'AquiferSubtype' }),
)

export type AquiferSubtype = v.InferOutput<typeof AquiferSubtypeSchema>

export const AquiferVulnerabilitySchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(1)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'AquiferVulnerability' }),
)

export type AquiferVulnerability = v.InferOutput<typeof AquiferVulnerabilitySchema>

export const CasingSchema = v.pipe(
  v.object({
    casing_code: v.optional(v.string()),
    casing_material: v.optional(v.string()),
    diameter: v.string(),
    drive_shoe: v.optional(v.union([v.literal(false), v.literal(true)])),
    end: v.string(),
    start: v.string(),
    wall_thickness: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Casing' }),
)

export type Casing = v.InferOutput<typeof CasingSchema>

export const OrganizationSchema = v.pipe(
  v.object({
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    fax_tel: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    main_tel: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    org_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    org_verbose_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    province_state: v.string(),
    street_address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    website_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  }),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const CityListSchema = v.pipe(
  v.object({ organization: OrganizationSchema }),
  v.metadata({ ref: 'CityList' }),
)

export type CityList = v.InferOutput<typeof CityListSchema>

export const DecommissionDescriptionSchema = v.pipe(
  v.object({
    end: v.string(),
    material: v.string(),
    observations: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    start: v.string(),
  }),
  v.metadata({ ref: 'DecommissionDescription' }),
)

export type DecommissionDescription = v.InferOutput<typeof DecommissionDescriptionSchema>

export const LinerPerforationSchema = v.pipe(
  v.object({ end: v.string(), start: v.string() }),
  v.metadata({ ref: 'LinerPerforation' }),
)

export type LinerPerforation = v.InferOutput<typeof LinerPerforationSchema>

export const LithologyDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      lithology_colour: v.string(),
      lithology_from: v.string(),
      lithology_hardness: v.string(),
      lithology_moisture: v.string(),
      lithology_raw_data: v.pipe(v.string(), v.maxCodePoints(250)),
      lithology_to: v.string(),
      water_bearing_estimated_flow: v.string(),
    }),
  ),
  v.metadata({ ref: 'LithologyDescription' }),
)

export type LithologyDescription = v.InferOutput<typeof LithologyDescriptionSchema>

export const OrganizationListSchema = v.pipe(
  v.object({
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    fax_tel: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    main_tel: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    org_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    org_verbose_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    postal_code: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    province_state: v.string(),
    street_address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    website_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
  }),
  v.metadata({ ref: 'OrganizationList' }),
)

export type OrganizationList = v.InferOutput<typeof OrganizationListSchema>

export const OrganizationNameListSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.maxCodePoints(200)),
    org_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    org_verbose_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'OrganizationNameList' }),
)

export type OrganizationNameList = v.InferOutput<typeof OrganizationNameListSchema>

export const PersonBasicSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      person_guid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'PersonBasic' }),
)

export type PersonBasic = v.InferOutput<typeof PersonBasicSchema>

export const RegistrationsListSchema = v.pipe(
  v.object({
    activity: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    activity_description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    applications: v.optional(
      v.pipe(v.array(ApplicationListSchema), v.metadata({ readOnly: true })),
    ),
    organization: OrganizationListSchema,
    registration_no: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
  }),
  v.metadata({ ref: 'RegistrationsList' }),
)

export type RegistrationsList = v.InferOutput<typeof RegistrationsListSchema>

export const PersonListSchema = v.pipe(
  v.object({
    contact_cell: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
    contact_tel: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    first_name: v.pipe(v.string(), v.maxCodePoints(100)),
    person_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    registrations: v.optional(
      v.pipe(v.array(RegistrationsListSchema), v.metadata({ readOnly: true })),
    ),
    surname: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'PersonList' }),
)

export type PersonList = v.InferOutput<typeof PersonListSchema>

export const RegistrationsNumberSchema = v.pipe(
  v.object({
    registration_no: v.optional(v.pipe(v.string(), v.maxCodePoints(15))),
    registries_activity: v.string(),
  }),
  v.metadata({ ref: 'RegistrationsNumber' }),
)

export type RegistrationsNumber = v.InferOutput<typeof RegistrationsNumberSchema>

export const PersonNameSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ readOnly: true })),
      person_guid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      registrations: v.pipe(v.array(RegistrationsNumberSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'PersonName' }),
)

export type PersonName = v.InferOutput<typeof PersonNameSchema>

export const QualityConcernSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(2)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'QualityConcern' }),
)

export type QualityConcern = v.InferOutput<typeof QualityConcernSchema>

export const ScreenSchema = v.pipe(
  v.object({
    assembly_type: v.string(),
    end: v.string(),
    internal_diameter: v.optional(v.string()),
    slot_size: v.optional(v.string()),
    start: v.string(),
  }),
  v.metadata({ ref: 'Screen' }),
)

export type Screen = v.InferOutput<typeof ScreenSchema>

export const SurveySchema = v.pipe(
  v.partial(
    v.object({
      survey_guid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      survey_introduction_text: v.pipe(v.string(), v.maxCodePoints(250)),
      survey_link: v.pipe(v.string(), v.maxCodePoints(100)),
      survey_page: v.picklist(['w', 'r', 's', 'a']),
    }),
  ),
  v.metadata({ ref: 'Survey' }),
)

export type Survey = v.InferOutput<typeof SurveySchema>

export const WaterUseSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.maxCodePoints(2)),
    description: v.pipe(v.string(), v.maxCodePoints(100)),
  }),
  v.metadata({ ref: 'WaterUse' }),
)

export type WaterUse = v.InferOutput<typeof WaterUseSchema>

export const WellDetailSchema = v.pipe(
  v.object({
    alteration_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    alternative_specs_submitted: v.optional(v.union([v.literal(false), v.literal(true)])),
    analytic_solution_type: v.optional(v.string()),
    aquifer: v.optional(v.pipe(v.number(), v.integer())),
    aquifer_vulnerability_index: v.optional(v.string()),
    artesian_flow: v.optional(v.string()),
    artesian_pressure: v.optional(v.string()),
    backfill_depth: v.optional(v.string()),
    backfill_material: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    backfill_type: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    bcgs_id: v.optional(v.pipe(v.number(), v.integer())),
    bedrock_depth: v.optional(v.string()),
    boundary_effect: v.optional(v.string()),
    casing_set: v.array(CasingSchema),
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    comments: v.optional(v.pipe(v.string(), v.maxCodePoints(3000))),
    company_of_person_responsible: OrganizationNameListSchema,
    construction_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    construction_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    coordinate_acquisition_code: v.optional(v.string()),
    decommission_description_set: v.array(DecommissionDescriptionSchema),
    decommission_details: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    decommission_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    decommission_method: v.optional(v.string()),
    decommission_reason: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    decommission_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    development_hours: v.optional(v.string()),
    development_method: v.optional(v.string()),
    development_notes: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    diameter: v.optional(v.pipe(v.string(), v.maxCodePoints(9))),
    drawdown: v.optional(v.string()),
    drilling_company: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    drilling_method: v.optional(v.string()),
    ems: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    filter_pack_from: v.optional(v.string()),
    filter_pack_material: v.optional(v.string()),
    filter_pack_material_size: v.optional(v.string()),
    filter_pack_thickness: v.optional(v.string()),
    filter_pack_to: v.optional(v.string()),
    final_casing_stick_up: v.optional(v.string()),
    finished_well_depth: v.optional(v.string()),
    ground_elevation: v.optional(v.string()),
    ground_elevation_method: v.optional(v.string()),
    hydraulic_conductivity: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    hydro_fracturing_performed: v.optional(v.union([v.literal(false), v.literal(true)])),
    hydro_fracturing_yield_increase: v.optional(v.string()),
    id_plate_attached_by: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    identification_plate_number: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    intended_water_use: v.optional(v.string()),
    land_district: v.optional(v.string()),
    latitude: v.optional(v.string()),
    legal_block: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_district_lot: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    legal_lot: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_pid: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    legal_plan: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    legal_range: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_section: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_township: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    licenced_status: v.optional(v.string()),
    liner_diameter: v.optional(v.string()),
    liner_from: v.optional(v.string()),
    liner_material: v.optional(v.string()),
    liner_thickness: v.optional(v.string()),
    liner_to: v.optional(v.string()),
    linerperforation_set: v.array(LinerPerforationSchema),
    lithologydescription_set: v.array(LithologyDescriptionSchema),
    longitude: v.optional(v.string()),
    observation_well_number: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    observation_well_status: v.optional(v.string()),
    other_drilling_method: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    other_screen_bottom: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    other_screen_material: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    owner_full_name: v.pipe(v.string(), v.maxCodePoints(200)),
    person_responsible: PersonBasicSchema,
    recommended_pump_depth: v.optional(v.string()),
    recommended_pump_rate: v.optional(v.string()),
    screen_bottom: v.optional(v.string()),
    screen_information: v.optional(v.pipe(v.string(), v.maxCodePoints(300))),
    screen_intake_method: v.optional(v.string()),
    screen_material: v.optional(v.string()),
    screen_opening: v.optional(v.string()),
    screen_set: v.array(ScreenSchema),
    screen_type: v.optional(v.string()),
    sealant_material: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    specific_storage: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    specific_yield: v.optional(v.string()),
    static_level_before_test: v.optional(v.string()),
    static_water_level: v.optional(v.string()),
    storativity: v.optional(v.string()),
    street_address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    surface_seal_depth: v.optional(v.string()),
    surface_seal_length: v.optional(v.string()),
    surface_seal_material: v.optional(v.string()),
    surface_seal_method: v.optional(v.string()),
    surface_seal_thickness: v.optional(v.string()),
    testing_duration: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    testing_method: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    total_depth_drilled: v.optional(v.string()),
    transmissivity: v.optional(v.string()),
    utm_easting: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    utm_northing: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    utm_zone_code: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    water_quality_characteristics: v.optional(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    water_quality_colour: v.optional(v.pipe(v.string(), v.maxCodePoints(60))),
    water_quality_odour: v.optional(v.pipe(v.string(), v.maxCodePoints(60))),
    water_supply_system_name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
    water_supply_system_well_name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
    well: v.pipe(v.number(), v.integer()),
    well_cap_type: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    well_class: v.optional(v.string()),
    well_disinfected: v.optional(v.union([v.literal(false), v.literal(true)])),
    well_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    well_identification_plate_attached: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    well_location_description: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    well_orientation: v.optional(v.union([v.literal(true), v.literal(false)])),
    well_status: v.optional(v.string()),
    well_subclass: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    well_tag_number: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    well_yield: v.optional(v.string()),
    well_yield_unit: v.optional(v.string()),
    yield_estimation_duration: v.optional(v.string()),
    yield_estimation_method: v.optional(v.string()),
    yield_estimation_rate: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WellDetail' }),
)

export type WellDetail = v.InferOutput<typeof WellDetailSchema>

export const WellListSchema = v.pipe(
  v.object({
    alteration_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    alternative_specs_submitted: v.optional(v.union([v.literal(false), v.literal(true)])),
    analytic_solution_type: v.optional(v.string()),
    aquifer: v.optional(v.pipe(v.number(), v.integer())),
    aquifer_vulnerability_index: v.optional(v.string()),
    artesian_flow: v.optional(v.string()),
    artesian_pressure: v.optional(v.string()),
    backfill_depth: v.optional(v.string()),
    backfill_material: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    backfill_type: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    bcgs_id: v.optional(v.pipe(v.number(), v.integer())),
    bedrock_depth: v.optional(v.string()),
    boundary_effect: v.optional(v.string()),
    city: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    comments: v.optional(v.pipe(v.string(), v.maxCodePoints(3000))),
    construction_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    construction_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    coordinate_acquisition_code: v.optional(v.string()),
    decommission_details: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    decommission_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    decommission_method: v.optional(v.string()),
    decommission_reason: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
    decommission_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    development_hours: v.optional(v.string()),
    development_method: v.optional(v.string()),
    development_notes: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    diameter: v.optional(v.pipe(v.string(), v.maxCodePoints(9))),
    drawdown: v.optional(v.string()),
    drilling_company: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    drilling_method: v.optional(v.string()),
    ems: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    filter_pack_from: v.optional(v.string()),
    filter_pack_material: v.optional(v.string()),
    filter_pack_material_size: v.optional(v.string()),
    filter_pack_thickness: v.optional(v.string()),
    filter_pack_to: v.optional(v.string()),
    final_casing_stick_up: v.optional(v.string()),
    finished_well_depth: v.optional(v.string()),
    ground_elevation: v.optional(v.string()),
    ground_elevation_method: v.optional(v.string()),
    hydraulic_conductivity: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    hydro_fracturing_performed: v.optional(v.union([v.literal(false), v.literal(true)])),
    hydro_fracturing_yield_increase: v.optional(v.string()),
    id_plate_attached_by: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    identification_plate_number: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    intended_water_use: v.optional(v.string()),
    land_district: v.optional(v.string()),
    latitude: v.optional(v.string()),
    legal_block: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_district_lot: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    legal_lot: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_pid: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
    legal_plan: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    legal_range: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_section: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    legal_township: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    licenced_status: v.optional(v.string()),
    liner_diameter: v.optional(v.string()),
    liner_from: v.optional(v.string()),
    liner_material: v.optional(v.string()),
    liner_thickness: v.optional(v.string()),
    liner_to: v.optional(v.string()),
    longitude: v.optional(v.string()),
    observation_well_number: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
    observation_well_status: v.optional(v.string()),
    other_drilling_method: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    other_screen_bottom: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    other_screen_material: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
    owner_full_name: v.pipe(v.string(), v.maxCodePoints(200)),
    recommended_pump_depth: v.optional(v.string()),
    recommended_pump_rate: v.optional(v.string()),
    screen_bottom: v.optional(v.string()),
    screen_information: v.optional(v.pipe(v.string(), v.maxCodePoints(300))),
    screen_intake_method: v.optional(v.string()),
    screen_material: v.optional(v.string()),
    screen_opening: v.optional(v.string()),
    screen_type: v.optional(v.string()),
    sealant_material: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    specific_storage: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    specific_yield: v.optional(v.string()),
    static_level_before_test: v.optional(v.string()),
    static_water_level: v.optional(v.string()),
    storativity: v.optional(v.string()),
    street_address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    surface_seal_depth: v.optional(v.string()),
    surface_seal_length: v.optional(v.string()),
    surface_seal_material: v.optional(v.string()),
    surface_seal_method: v.optional(v.string()),
    surface_seal_thickness: v.optional(v.string()),
    testing_duration: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    ),
    testing_method: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
    total_depth_drilled: v.optional(v.string()),
    transmissivity: v.optional(v.string()),
    utm_easting: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    utm_northing: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    utm_zone_code: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
    water_quality_characteristics: v.optional(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    water_quality_colour: v.optional(v.pipe(v.string(), v.maxCodePoints(60))),
    water_quality_odour: v.optional(v.pipe(v.string(), v.maxCodePoints(60))),
    water_supply_system_name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
    water_supply_system_well_name: v.optional(v.pipe(v.string(), v.maxCodePoints(80))),
    well_cap_type: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
    well_class: v.optional(v.string()),
    well_disinfected: v.optional(v.union([v.literal(false), v.literal(true)])),
    well_guid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    well_identification_plate_attached: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    well_location_description: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
    well_orientation: v.optional(v.union([v.literal(true), v.literal(false)])),
    well_status: v.optional(v.string()),
    well_subclass: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    well_tag_number: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
    well_yield: v.optional(v.string()),
    well_yield_unit: v.optional(v.string()),
    yield_estimation_duration: v.optional(v.string()),
    yield_estimation_method: v.optional(v.string()),
    yield_estimation_rate: v.optional(v.string()),
  }),
  v.metadata({ ref: 'WellList' }),
)

export type WellList = v.InferOutput<typeof WellListSchema>

export const WellTagSearchSchema = v.pipe(
  v.object({
    owner_full_name: v.pipe(v.string(), v.maxCodePoints(200)),
    well_tag_number: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    ),
  }),
  v.metadata({ ref: 'WellTagSearch' }),
)

export type WellTagSearch = v.InferOutput<typeof WellTagSearchSchema>

export const BearerSecurityScheme = { in: 'header', name: 'JWT', type: 'apiKey' }
