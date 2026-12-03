import { t } from 'elysia'

export const AddressSchema = t.Union([
  t.Object({
    address_1: t.Optional(
      t.Union([t.String({ example: '50 Irving Street, Northwest' }), t.Null()]),
    ),
    address_2: t.Optional(t.Union([t.String({ example: 'Bldg 2' }), t.Null()])),
    address_3: t.Optional(t.Union([t.String({ example: 'Suite 7' }), t.Null()])),
    city: t.Optional(t.Union([t.String({ example: 'Washington' }), t.Null()])),
    state: t.Optional(t.Union([t.String({ example: 'DC' }), t.Null()])),
    zip: t.Optional(t.Union([t.String({ example: '20422-0001' }), t.Null()])),
  }),
  t.Null(),
])

export const AddressesSchema = t.Union([
  t.Object({ mailing: t.Optional(AddressSchema), physical: t.Optional(AddressSchema) }),
  t.Null(),
])

export const ErrorMessageSchema = t.Object({
  code: t.Optional(t.String({ example: '103' })),
  detail: t.Optional(t.String({ example: 'Detailed error message' })),
  status: t.Optional(t.String({ example: '400' })),
  title: t.Optional(t.String({ example: 'Error title' })),
})

export const ApiErrorSchema = t.Object(
  { errors: t.Array(ErrorMessageSchema) },
  { description: 'API invocation or processing error' },
)

export const AppointmentPhoneNumberSchema = t.Union([
  t.Object(
    {
      extension: t.Optional(t.Union([t.String({ example: '71234' }), t.Null()])),
      label: t.Optional(t.Union([t.String({ example: 'Main phone' }), t.Null()])),
      number: t.Optional(t.Union([t.String({ example: '937-268-6511' }), t.Null()])),
      type: t.Optional(t.Union([t.String({ example: 'tel' }), t.Null()])),
    },
    { description: 'Phone number information for scheduling an appointment.' },
  ),
  t.Null(),
])

export const DetailedServiceEmailContactSchema = t.Union([
  t.Object(
    {
      email_address: t.Optional(t.Union([t.String({ example: 'georgea@va.gov' }), t.Null()])),
      email_label: t.Optional(t.Union([t.String({ example: 'George Anderson' }), t.Null()])),
    },
    { description: 'Email contact information.' },
  ),
  t.Null(),
])

export const DetailedServiceHoursSchema = t.Union([
  t.Object(
    {
      Friday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      Monday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      Saturday: t.Optional(t.Union([t.String({ example: 'Closed' }), t.Null()])),
      Sunday: t.Optional(t.Union([t.String({ example: 'Closed' }), t.Null()])),
      Thursday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      Tuesday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      Wednesday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
    },
    {
      description:
        'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    },
  ),
  t.Null(),
])

export const DetailedServiceAddressSchema = t.Union([
  t.Object(
    {
      address_line1: t.Optional(
        t.Union([t.String({ example: '50 Irving Street, Northwest' }), t.Null()]),
      ),
      address_line2: t.Optional(t.Union([t.String(), t.Null()])),
      building_name_number: t.Optional(
        t.Union([
          t.String({
            example: 'Baxter Building',
            description: 'Building name and/or number of service.',
          }),
          t.Null(),
        ]),
      ),
      city: t.Optional(t.Union([t.String({ example: 'Washington' }), t.Null()])),
      clinic_name: t.Optional(
        t.Union([
          t.String({ example: 'Baxter Clinic', description: 'Clinic name for service.' }),
          t.Null(),
        ]),
      ),
      country_code: t.Optional(t.Union([t.String({ example: 'US' }), t.Null()])),
      state: t.Optional(t.Union([t.String({ example: 'DC' }), t.Null()])),
      wing_floor_or_room_number: t.Optional(
        t.Union([
          t.String({
            example: 'Wing East',
            description: 'Wing, floor, or room number of service.',
          }),
          t.Null(),
        ]),
      ),
      zip_code: t.Optional(t.Union([t.String({ example: '20422-0001' }), t.Null()])),
    },
    { description: 'Service location address.' },
  ),
  t.Null(),
])

export const DetailedServiceLocationSchema = t.Union([
  t.Object(
    {
      additional_hours_info: t.Optional(
        t.Union([
          t.String({
            example: 'Location hours times may vary depending on staff availability',
            description: 'Additional information related to service location hours.',
          }),
          t.Null(),
        ]),
      ),
      appointment_phones: t.Optional(
        t.Union([
          t.Array(AppointmentPhoneNumberSchema, {
            description: 'List of appointment phone information.',
          }),
          t.Null(),
        ]),
      ),
      email_contacts: t.Optional(
        t.Union([
          t.Array(DetailedServiceEmailContactSchema, {
            description: 'List of email contact information.',
          }),
          t.Null(),
        ]),
      ),
      facility_service_hours: t.Optional(DetailedServiceHoursSchema),
      service_location_address: t.Optional(DetailedServiceAddressSchema),
    },
    { description: 'Details for a location offering a service.' },
  ),
  t.Null(),
])

export const DetailedServiceSchema = t.Union([
  t.Object(
    {
      appointment_leadin: t.Optional(
        t.Union([
          t.String({
            example:
              "Your VA health care team will contact you if you???re eligible to get a vaccine during this time. As the supply of vaccine increases, we'll work with our care teams to let Veterans know their options.",
            description:
              'Additional appointment information. May contain html / string formatting characters.',
          }),
          t.Null(),
        ]),
      ),
      appointment_phones: t.Optional(
        t.Union([
          t.Array(AppointmentPhoneNumberSchema, {
            description:
              'List of phone numbers related to scheduling appointments for this service.',
          }),
          t.Null(),
        ]),
      ),
      description_facility: t.Optional(
        t.Union([
          t.String({ example: 'null', description: 'Deprecated until further notice.' }),
          t.Null(),
        ]),
      ),
      name: t.Optional(
        t.Union([
          t.String({ example: 'COVID-19 vaccines', description: 'Service name.' }),
          t.Null(),
        ]),
      ),
      online_scheduling_available: t.Optional(
        t.Union([
          t.String({
            example: 'True',
            description: 'String detailing online scheduling availability.',
          }),
          t.Null(),
        ]),
      ),
      path: t.Optional(
        t.Union([
          t.String({
            example: 'https://www.boston.va.gov/services/covid-19-vaccines.asp',
            description:
              "URL to a page with additional details for this service within the associated facility's health care system.",
          }),
          t.Null(),
        ]),
      ),
      referral_required: t.Optional(
        t.Union([
          t.String({
            example: 'False',
            description: 'String detailing if referrals are required for the service.',
          }),
          t.Null(),
        ]),
      ),
      service_locations: t.Optional(
        t.Union([
          t.Array(DetailedServiceLocationSchema, { description: 'List of service locations.' }),
          t.Null(),
        ]),
      ),
      walk_ins_accepted: t.Optional(
        t.Union([
          t.String({
            example: 'True',
            description: 'String detailing if walk-ins are accepted for the service.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Detailed information of a facility service.' },
  ),
  t.Null(),
])

export const DistanceSchema = t.Object({ distance: t.Number(), id: t.String() })

export const FacilitiesIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(t.String({ example: '["vha_688"]' }), { example: ['vha_688'] })),
})

export const PaginationSchema = t.Object({
  current_page: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 1,
  }),
  per_page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
  total_entries: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 2162,
  }),
  total_pages: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 217,
  }),
})

export const FacilitiesMetadataSchema = t.Object({
  distances: t.Array(DistanceSchema),
  pagination: PaginationSchema,
})

export const HoursSchema = t.Union([
  t.Object(
    {
      friday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      monday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      saturday: t.Optional(t.Union([t.String({ example: 'Closed' }), t.Null()])),
      sunday: t.Optional(t.Union([t.String({ example: 'Closed' }), t.Null()])),
      thursday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      tuesday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
      wednesday: t.Optional(t.Union([t.String({ example: '9AM-5PM' }), t.Null()])),
    },
    {
      description:
        'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    },
  ),
  t.Null(),
])

export const OperatingStatusSchema = t.Union([
  t.Object(
    {
      additional_info: t.Optional(
        t.Union([
          t.String({
            minLength: 0,
            maxLength: 300,
            description:
              'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
          }),
          t.Null(),
        ]),
      ),
      code: t.Union([
        t.UnionEnum(['NORMAL', 'NOTICE', 'LIMITED', 'CLOSED'], {
          example: 'NORMAL',
          description:
            'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
          default: undefined,
        }),
        t.Null(),
      ]),
    },
    {
      example: 'NORMAL',
      description:
        'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
    },
  ),
  t.Null(),
])

export const PhoneSchema = t.Union([
  t.Object({
    after_hours: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    enrollment_coordinator: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    fax: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    main: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    mental_health_clinic: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    patient_advocate: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
    pharmacy: t.Optional(t.Union([t.String({ example: '202-555-1212' }), t.Null()])),
  }),
  t.Null(),
])

export const PatientSatisfactionSchema = t.Union([
  t.Object(
    {
      primary_care_routine: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            example: 0.85,
            description:
              '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
          }),
          t.Null(),
        ]),
      ),
      primary_care_urgent: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            example: 0.85,
            description:
              '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
          }),
          t.Null(),
        ]),
      ),
      specialty_care_routine: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            example: 0.85,
            description:
              '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
          }),
          t.Null(),
        ]),
      ),
      specialty_care_urgent: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            example: 0.85,
            description:
              '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Veteran-reported satisfaction scores for health care services' },
  ),
  t.Null(),
])

export const SatisfactionSchema = t.Union([
  t.Object({
    effective_date: t.Optional(t.Union([t.Date({ example: '2018-01-01' }), t.Null()])),
    health: t.Optional(PatientSatisfactionSchema),
  }),
  t.Null(),
])

export const ServicesSchema = t.Union([
  t.Object({
    benefits: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.UnionEnum(
              [
                'ApplyingForBenefits',
                'BurialClaimAssistance',
                'DisabilityClaimAssistance',
                'eBenefitsRegistrationAssistance',
                'EducationAndCareerCounseling',
                'EducationClaimAssistance',
                'FamilyMemberClaimAssistance',
                'HomelessAssistance',
                'InsuranceClaimAssistanceAndFinancialCounseling',
                'IntegratedDisabilityEvaluationSystemAssistance',
                'Pensions',
                'PreDischargeClaimAssistance',
                'TransitionAssistance',
                'UpdatingDirectDepositInformation',
                'VAHomeLoanAssistance',
                'VocationalRehabilitationAndEmploymentAssistance',
              ],
              { default: undefined },
            ),
            t.Null(),
          ]),
        ),
        t.Null(),
      ]),
    ),
    health: t.Optional(
      t.Union([
        t.Array(
          t.Union([
            t.UnionEnum(
              [
                'Audiology',
                'Cardiology',
                'CaregiverSupport',
                'Covid19Vaccine',
                'DentalServices',
                'Dermatology',
                'EmergencyCare',
                'Gastroenterology',
                'Gynecology',
                'MentalHealthCare',
                'Ophthalmology',
                'Optometry',
                'Orthopedics',
                'Nutrition',
                'Podiatry',
                'PrimaryCare',
                'SpecialtyCare',
                'UrgentCare',
                'Urology',
                'WomensHealth',
              ],
              { default: undefined },
            ),
            t.Null(),
          ]),
        ),
        t.Null(),
      ]),
    ),
    last_updated: t.Optional(t.Union([t.Date({ example: '2018-01-01' }), t.Null()])),
    other: t.Optional(
      t.Union([t.Array(t.Union([t.Literal('OnlineScheduling'), t.Null()])), t.Null()]),
    ),
  }),
  t.Null(),
])

export const PatientWaitTimeSchema = t.Union([
  t.Object(
    {
      established: t.Optional(
        t.Union([
          t.Number({
            example: 5,
            description:
              'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
          }),
          t.Null(),
        ]),
      ),
      new: t.Optional(
        t.Union([
          t.Number({
            example: 10,
            description:
              "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
          }),
          t.Null(),
        ]),
      ),
      service: t.UnionEnum(
        [
          'Audiology',
          'Cardiology',
          'CaregiverSupport',
          'Covid19Vaccine',
          'DentalServices',
          'Dermatology',
          'EmergencyCare',
          'Gastroenterology',
          'Gynecology',
          'MentalHealthCare',
          'Ophthalmology',
          'Optometry',
          'Orthopedics',
          'Nutrition',
          'Podiatry',
          'PrimaryCare',
          'SpecialtyCare',
          'UrgentCare',
          'Urology',
          'WomensHealth',
        ],
        { default: undefined },
      ),
    },
    {
      description:
        'Expected wait times for new and established patients for a given health care service',
    },
  ),
  t.Null(),
])

export const WaitTimesSchema = t.Union([
  t.Object(
    {
      effective_date: t.Optional(t.Union([t.Date({ example: '2018-01-01' }), t.Null()])),
      health: t.Optional(t.Union([t.Array(PatientWaitTimeSchema), t.Null()])),
    },
    { example: 10 },
  ),
  t.Null(),
])

export const FacilityAttributesSchema = t.Union([
  t.Object({
    active_status: t.Optional(
      t.Union([
        t.UnionEnum(['A', 'T'], {
          description: 'This field is deprecated and replaced with "operating_status".',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    address: t.Optional(AddressesSchema),
    classification: t.Optional(
      t.Union([t.String({ example: 'VA Medical Center (VAMC)' }), t.Null()]),
    ),
    detailed_services: t.Optional(t.Union([t.Array(DetailedServiceSchema), t.Null()])),
    facility_type: t.UnionEnum(
      ['va_benefits_facility', 'va_cemetery', 'va_health_facility', 'vet_center'],
      { example: 'va_health_facility', default: undefined },
    ),
    hours: t.Optional(HoursSchema),
    lat: t.Number({ format: 'float', example: 38.9311137, description: 'Facility latitude' }),
    long: t.Number({
      format: 'float',
      example: -77.0109110499999,
      description: 'Facility longitude',
    }),
    mobile: t.Optional(t.Union([t.Boolean({ example: false }), t.Null()])),
    name: t.String({ example: 'Washington VA Medical Center' }),
    operating_status: OperatingStatusSchema,
    operational_hours_special_instructions: t.Optional(
      t.Union([
        t.String({
          example: 'Normal business hours are Monday through Friday, 8:00 a.m. to 4:30 p.m.',
        }),
        t.Null(),
      ]),
    ),
    phone: t.Optional(PhoneSchema),
    satisfaction: t.Optional(SatisfactionSchema),
    services: t.Optional(ServicesSchema),
    time_zone: t.Optional(
      t.String({ example: 'America/New_York', description: 'Facility time zone' }),
    ),
    visn: t.Optional(t.Union([t.String({ example: '20' }), t.Null()])),
    wait_times: t.Optional(WaitTimesSchema),
    website: t.Optional(
      t.Union([t.String({ example: 'http://www.washingtondc.va.gov' }), t.Null()]),
    ),
  }),
  t.Null(),
])

export const FacilitySchema = t.Object(
  {
    attributes: FacilityAttributesSchema,
    id: t.String({ example: 'vha_688' }),
    type: t.Literal('va_facilities'),
  },
  { description: 'JSON API-compliant object describing a VA facility' },
)

export const PageLinksSchema = t.Object({
  first: t.Optional(t.Union([t.String(), t.Null()])),
  last: t.Optional(t.Union([t.String(), t.Null()])),
  next: t.Optional(t.Union([t.String(), t.Null()])),
  prev: t.Optional(t.Union([t.String(), t.Null()])),
  related: t.Optional(
    t.Union([
      t.String({ description: '/services/va_facilities/v0/facilities?id=vha_688' }),
      t.Null(),
    ]),
  ),
  self: t.String(),
})

export const FacilitiesResponseSchema = t.Object({
  data: t.Optional(t.Array(FacilitySchema)),
  links: PageLinksSchema,
  meta: FacilitiesMetadataSchema,
})

export const FacilityReadResponseSchema = t.Object({ data: FacilitySchema })

export const GenericErrorSchema = t.Object(
  { message: t.String({ example: 'Detailed Error Message' }) },
  {
    description:
      'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
  },
)

export const GeometrySchema = t.Union([
  t.Object({
    coordinates: t.Optional(
      t.Union([
        t.Array(t.Union([t.Number(), t.Null()]), {
          minItems: 2,
          maxItems: 2,
          example: [-77.0367761, 38.9004181],
        }),
        t.Null(),
      ]),
    ),
    type: t.Literal('Point', { example: 'Point' }),
  }),
  t.Null(),
])

export const PropertiesSchema = t.Object({
  active_status: t.Optional(t.Union([t.UnionEnum(['A', 'T'], { default: undefined }), t.Null()])),
  address: t.Optional(AddressesSchema),
  classification: t.Optional(
    t.Union([t.String({ example: 'VA Medical Center (VAMC)' }), t.Null()]),
  ),
  detailed_services: t.Optional(t.Union([t.Array(DetailedServiceSchema), t.Null()])),
  facility_type: t.UnionEnum(
    ['va_benefits_facility', 'va_cemetery', 'va_health_facility', 'vet_center'],
    { default: undefined },
  ),
  hours: t.Optional(HoursSchema),
  id: t.String({ example: 'vha_688' }),
  mobile: t.Optional(t.Union([t.Boolean({ example: false }), t.Null()])),
  name: t.Optional(t.Union([t.String({ example: 'Washington VA Medical Center' }), t.Null()])),
  operating_status: OperatingStatusSchema,
  operational_hours_special_instructions: t.Optional(
    t.Union([
      t.String({ example: 'Administrative hours are Monday-Friday 8:00 a.m. to 4:30 p.m.' }),
      t.Null(),
    ]),
  ),
  phone: t.Optional(PhoneSchema),
  satisfaction: t.Optional(SatisfactionSchema),
  services: t.Optional(ServicesSchema),
  time_zone: t.Optional(
    t.String({ example: 'America/New_York', description: 'Facility time zone' }),
  ),
  visn: t.Optional(t.Union([t.String({ example: '20' }), t.Null()])),
  wait_times: t.Optional(WaitTimesSchema),
  website: t.Optional(t.Union([t.String({ example: 'http://www.washingtondc.va.gov' }), t.Null()])),
})

export const GeoFacilitySchema = t.Object(
  {
    geometry: GeometrySchema,
    properties: PropertiesSchema,
    type: t.Literal('Feature', { example: 'Feature' }),
  },
  { description: 'GeoJSON-complaint Feature object describing a VA Facility' },
)

export const GeoFacilitiesResponseSchema = t.Object({
  features: t.Optional(t.Array(GeoFacilitySchema)),
  type: t.Literal('FeatureCollection'),
})

export const GeoFacilityReadResponseSchema = t.Object({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: t.Literal('Feature'),
})

export const MetaSchema = t.Union([
  t.Object(
    { band_version: t.Optional(t.Union([t.String({ example: 'APR2021' }), t.Null()])) },
    { description: 'JSON API-compliant object containing metadata about this response' },
  ),
  t.Null(),
])

export const NearbyAttributesSchema = t.Union([
  t.Object({
    max_time: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20,
    }),
    min_time: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 10,
    }),
  }),
  t.Null(),
])

export const NearbySchema = t.Union([
  t.Object(
    {
      attributes: NearbyAttributesSchema,
      id: t.String({ example: 'vha_688' }),
      type: t.Literal('NearbyFacility', { example: 'va_health_facility' }),
    },
    { description: 'JSON API-compliant object describing a nearby VA facility' },
  ),
  t.Null(),
])

export const NearbyResponseSchema = t.Object({
  data: t.Array(NearbySchema),
  meta: t.Optional(MetaSchema),
})
