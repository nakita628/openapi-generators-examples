import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.NullOr(
  Schema.Struct({
    address_1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['50 Irving Street, Northwest'],
      }),
    ),
    address_2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Bldg 2'] }),
    ),
    address_3: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Suite 7'] }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Washington'] }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['DC'] }),
    ),
    zip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['20422-0001'] }),
    ),
  }),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AddressesSchema = Schema.NullOr(
  Schema.Struct({
    mailing: Schema.optionalKey(AddressSchema),
    physical: Schema.optionalKey(AddressSchema),
  }),
)

export type Addresses = Schema.Schema.Type<typeof AddressesSchema>

export const ErrorMessageSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['103'] })),
  detail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Detailed error message'] }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['400'] })),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Error title'] })),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const ApiErrorSchema = Schema.Struct({ errors: Schema.Array(ErrorMessageSchema) }).annotate({
  description: 'API invocation or processing error',
})

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const AppointmentPhoneNumberSchema = Schema.NullOr(
  Schema.Struct({
    extension: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['71234'] }),
    ),
    label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Main phone'] }),
    ),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['937-268-6511'] }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['tel'] }),
    ),
  }),
).annotate({ description: 'Phone number information for scheduling an appointment.' })

export type AppointmentPhoneNumber = Schema.Schema.Type<typeof AppointmentPhoneNumberSchema>

export const DetailedServiceEmailContactSchema = Schema.NullOr(
  Schema.Struct({
    email_address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['georgea@va.gov'] }),
    ),
    email_label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['George Anderson'] }),
    ),
  }),
).annotate({ description: 'Email contact information.' })

export type DetailedServiceEmailContact = Schema.Schema.Type<
  typeof DetailedServiceEmailContactSchema
>

export const DetailedServiceHoursSchema = Schema.NullOr(
  Schema.Struct({
    Friday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    Monday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    Saturday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Closed'] }),
    ),
    Sunday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Closed'] }),
    ),
    Thursday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    Tuesday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    Wednesday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
  }),
).annotate({
  description:
    'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
})

export type DetailedServiceHours = Schema.Schema.Type<typeof DetailedServiceHoursSchema>

export const DetailedServiceAddressSchema = Schema.NullOr(
  Schema.Struct({
    address_line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['50 Irving Street, Northwest'],
      }),
    ),
    address_line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    building_name_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Building name and/or number of service.',
        jsonSchemaExamples: ['Baxter Building'],
      }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Washington'] }),
    ),
    clinic_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Clinic name for service.',
        jsonSchemaExamples: ['Baxter Clinic'],
      }),
    ),
    country_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['US'] }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['DC'] }),
    ),
    wing_floor_or_room_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Wing, floor, or room number of service.',
        jsonSchemaExamples: ['Wing East'],
      }),
    ),
    zip_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['20422-0001'] }),
    ),
  }),
).annotate({ description: 'Service location address.' })

export type DetailedServiceAddress = Schema.Schema.Type<typeof DetailedServiceAddressSchema>

export const DetailedServiceLocationSchema = Schema.NullOr(
  Schema.Struct({
    additional_hours_info: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Additional information related to service location hours.',
        jsonSchemaExamples: ['Location hours times may vary depending on staff availability'],
      }),
    ),
    appointment_phones: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AppointmentPhoneNumberSchema)).annotate({
        description: 'List of appointment phone information.',
      }),
    ),
    email_contacts: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetailedServiceEmailContactSchema)).annotate({
        description: 'List of email contact information.',
      }),
    ),
    facility_service_hours: Schema.optionalKey(DetailedServiceHoursSchema),
    service_location_address: Schema.optionalKey(DetailedServiceAddressSchema),
  }),
).annotate({ description: 'Details for a location offering a service.' })

export type DetailedServiceLocation = Schema.Schema.Type<typeof DetailedServiceLocationSchema>

export const DetailedServiceSchema = Schema.NullOr(
  Schema.Struct({
    appointment_leadin: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Additional appointment information. May contain html / string formatting characters.',
        jsonSchemaExamples: [
          "Your VA health care team will contact you if you???re eligible to get a vaccine during this time. As the supply of vaccine increases, we'll work with our care teams to let Veterans know their options.",
        ],
      }),
    ),
    appointment_phones: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AppointmentPhoneNumberSchema)).annotate({
        description: 'List of phone numbers related to scheduling appointments for this service.',
      }),
    ),
    description_facility: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated until further notice.',
        jsonSchemaExamples: ['null'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Service name.',
        jsonSchemaExamples: ['COVID-19 vaccines'],
      }),
    ),
    online_scheduling_available: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'String detailing online scheduling availability.',
        jsonSchemaExamples: ['True'],
      }),
    ),
    path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "URL to a page with additional details for this service within the associated facility's health care system.",
        jsonSchemaExamples: ['https://www.boston.va.gov/services/covid-19-vaccines.asp'],
      }),
    ),
    referral_required: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'String detailing if referrals are required for the service.',
        jsonSchemaExamples: ['False'],
      }),
    ),
    service_locations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(DetailedServiceLocationSchema)).annotate({
        description: 'List of service locations.',
      }),
    ),
    walk_ins_accepted: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'String detailing if walk-ins are accepted for the service.',
        jsonSchemaExamples: ['True'],
      }),
    ),
  }),
).annotate({ description: 'Detailed information of a facility service.' })

export type DetailedService = Schema.Schema.Type<typeof DetailedServiceSchema>

export const DistanceSchema = Schema.Struct({ distance: Schema.Number, id: Schema.String })

export type Distance = Schema.Schema.Type<typeof DistanceSchema>

export const FacilitiesIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['["vha_688"]'] })).annotate({
      jsonSchemaExamples: [['vha_688']],
    }),
  ),
})

export type FacilitiesIdsResponse = Schema.Schema.Type<typeof FacilitiesIdsResponseSchema>

export const PaginationSchema = Schema.Struct({
  current_page: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
  per_page: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
  total_entries: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2162] }),
  total_pages: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [217] }),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const FacilitiesMetadataSchema = Schema.Struct({
  distances: Schema.Array(DistanceSchema),
  pagination: PaginationSchema,
})

export type FacilitiesMetadata = Schema.Schema.Type<typeof FacilitiesMetadataSchema>

export const HoursSchema = Schema.NullOr(
  Schema.Struct({
    friday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    monday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    saturday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Closed'] }),
    ),
    sunday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Closed'] }),
    ),
    thursday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    tuesday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
    wednesday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['9AM-5PM'] }),
    ),
  }),
).annotate({
  description:
    'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
})

export type Hours = Schema.Schema.Type<typeof HoursSchema>

export const OperatingStatusSchema = Schema.NullOr(
  Schema.Struct({
    additional_info: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 300, {
            expected: 'a string of at most 300 characters',
          }),
        ),
      ).annotate({
        description:
          'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
      }),
    ),
    code: Schema.NullOr(Schema.Literals(['NORMAL', 'NOTICE', 'LIMITED', 'CLOSED'])).annotate({
      description:
        'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
      jsonSchemaExamples: ['NORMAL'],
    }),
  }),
).annotate({
  description:
    'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
  jsonSchemaExamples: ['NORMAL'],
})

export type OperatingStatus = Schema.Schema.Type<typeof OperatingStatusSchema>

export const PhoneSchema = Schema.NullOr(
  Schema.Struct({
    after_hours: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    enrollment_coordinator: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    main: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    mental_health_clinic: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    patient_advocate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
    pharmacy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['202-555-1212'] }),
    ),
  }),
)

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PatientSatisfactionSchema = Schema.NullOr(
  Schema.Struct({
    primary_care_routine: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
        jsonSchemaExamples: [0.85],
      }),
    ),
    primary_care_urgent: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
        jsonSchemaExamples: [0.85],
      }),
    ),
    specialty_care_routine: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
        jsonSchemaExamples: [0.85],
      }),
    ),
    specialty_care_urgent: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description:
          '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
        jsonSchemaExamples: [0.85],
      }),
    ),
  }),
).annotate({ description: 'Veteran-reported satisfaction scores for health care services' })

export type PatientSatisfaction = Schema.Schema.Type<typeof PatientSatisfactionSchema>

export const SatisfactionSchema = Schema.NullOr(
  Schema.Struct({
    effective_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2018-01-01'] }),
    ),
    health: Schema.optionalKey(PatientSatisfactionSchema),
  }),
)

export type Satisfaction = Schema.Schema.Type<typeof SatisfactionSchema>

export const ServicesSchema = Schema.NullOr(
  Schema.Struct({
    benefits: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.NullOr(
            Schema.Literals([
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
            ]),
          ),
        ),
      ),
    ),
    health: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.NullOr(
            Schema.Literals([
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
            ]),
          ),
        ),
      ),
    ),
    last_updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2018-01-01'] }),
    ),
    other: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.NullOr(Schema.Literal('OnlineScheduling')))),
    ),
  }),
)

export type Services = Schema.Schema.Type<typeof ServicesSchema>

export const PatientWaitTimeSchema = Schema.NullOr(
  Schema.Struct({
    established: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
        jsonSchemaExamples: [5],
      }),
    ),
    new: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
        jsonSchemaExamples: [10],
      }),
    ),
    service: Schema.Literals([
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
    ]),
  }),
).annotate({
  description:
    'Expected wait times for new and established patients for a given health care service',
})

export type PatientWaitTime = Schema.Schema.Type<typeof PatientWaitTimeSchema>

export const WaitTimesSchema = Schema.NullOr(
  Schema.Struct({
    effective_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2018-01-01'] }),
    ),
    health: Schema.optionalKey(Schema.NullOr(Schema.Array(PatientWaitTimeSchema))),
  }),
).annotate({ jsonSchemaExamples: [10] })

export type WaitTimes = Schema.Schema.Type<typeof WaitTimesSchema>

export const FacilityAttributesSchema = Schema.NullOr(
  Schema.Struct({
    active_status: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['A', 'T'])).annotate({
        description: 'This field is deprecated and replaced with "operating_status".',
      }),
    ),
    address: Schema.optionalKey(AddressesSchema),
    classification: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['VA Medical Center (VAMC)'] }),
    ),
    detailed_services: Schema.optionalKey(Schema.NullOr(Schema.Array(DetailedServiceSchema))),
    facility_type: Schema.Literals([
      'va_benefits_facility',
      'va_cemetery',
      'va_health_facility',
      'vet_center',
    ]).annotate({ jsonSchemaExamples: ['va_health_facility'] }),
    hours: Schema.optionalKey(HoursSchema),
    lat: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Facility latitude', jsonSchemaExamples: [38.9311137] }),
    long: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Facility longitude', jsonSchemaExamples: [-77.0109110499999] }),
    mobile: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    name: Schema.String.annotate({ jsonSchemaExamples: ['Washington VA Medical Center'] }),
    operating_status: OperatingStatusSchema,
    operational_hours_special_instructions: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: [
          'Normal business hours are Monday through Friday, 8:00 a.m. to 4:30 p.m.',
        ],
      }),
    ),
    phone: Schema.optionalKey(PhoneSchema),
    satisfaction: Schema.optionalKey(SatisfactionSchema),
    services: Schema.optionalKey(ServicesSchema),
    time_zone: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Facility time zone',
        jsonSchemaExamples: ['America/New_York'],
      }),
    ),
    visn: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['20'] })),
    wait_times: Schema.optionalKey(WaitTimesSchema),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['http://www.washingtondc.va.gov'],
      }),
    ),
  }),
)

export type FacilityAttributes = Schema.Schema.Type<typeof FacilityAttributesSchema>

export const FacilitySchema = Schema.Struct({
  attributes: FacilityAttributesSchema,
  id: Schema.String.annotate({ jsonSchemaExamples: ['vha_688'] }),
  type: Schema.Literal('va_facilities'),
}).annotate({ description: 'JSON API-compliant object describing a VA facility' })

export type Facility = Schema.Schema.Type<typeof FacilitySchema>

export const PageLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last: Schema.optionalKey(Schema.NullOr(Schema.String)),
  next: Schema.optionalKey(Schema.NullOr(Schema.String)),
  prev: Schema.optionalKey(Schema.NullOr(Schema.String)),
  related: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '/services/va_facilities/v0/facilities?id=vha_688',
    }),
  ),
  self: Schema.String,
})

export type PageLinks = Schema.Schema.Type<typeof PageLinksSchema>

export const FacilitiesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(FacilitySchema)),
  links: PageLinksSchema,
  meta: FacilitiesMetadataSchema,
})

export type FacilitiesResponse = Schema.Schema.Type<typeof FacilitiesResponseSchema>

export const FacilityReadResponseSchema = Schema.Struct({ data: FacilitySchema })

export type FacilityReadResponse = Schema.Schema.Type<typeof FacilityReadResponseSchema>

export const GenericErrorSchema = Schema.Struct({
  message: Schema.String.annotate({ jsonSchemaExamples: ['Detailed Error Message'] }),
}).annotate({
  description:
    'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
})

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const GeometrySchema = Schema.NullOr(
  Schema.Struct({
    coordinates: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(Schema.NullOr(Schema.Number)).check(Schema.isBetweenLength(2, 2)),
      ).annotate({ jsonSchemaExamples: [[-77.0367761, 38.9004181]] }),
    ),
    type: Schema.Literal('Point').annotate({ jsonSchemaExamples: ['Point'] }),
  }),
)

export type Geometry = Schema.Schema.Type<typeof GeometrySchema>

export const PropertiesSchema = Schema.Struct({
  active_status: Schema.optionalKey(Schema.NullOr(Schema.Literals(['A', 'T']))),
  address: Schema.optionalKey(AddressesSchema),
  classification: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['VA Medical Center (VAMC)'] }),
  ),
  detailed_services: Schema.optionalKey(Schema.NullOr(Schema.Array(DetailedServiceSchema))),
  facility_type: Schema.Literals([
    'va_benefits_facility',
    'va_cemetery',
    'va_health_facility',
    'vet_center',
  ]),
  hours: Schema.optionalKey(HoursSchema),
  id: Schema.String.annotate({ jsonSchemaExamples: ['vha_688'] }),
  mobile: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Washington VA Medical Center'] }),
  ),
  operating_status: OperatingStatusSchema,
  operational_hours_special_instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['Administrative hours are Monday-Friday 8:00 a.m. to 4:30 p.m.'],
    }),
  ),
  phone: Schema.optionalKey(PhoneSchema),
  satisfaction: Schema.optionalKey(SatisfactionSchema),
  services: Schema.optionalKey(ServicesSchema),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Facility time zone',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  visn: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['20'] })),
  wait_times: Schema.optionalKey(WaitTimesSchema),
  website: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['http://www.washingtondc.va.gov'],
    }),
  ),
})

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const GeoFacilitySchema = Schema.Struct({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: Schema.Literal('Feature').annotate({ jsonSchemaExamples: ['Feature'] }),
}).annotate({ description: 'GeoJSON-complaint Feature object describing a VA Facility' })

export type GeoFacility = Schema.Schema.Type<typeof GeoFacilitySchema>

export const GeoFacilitiesResponseSchema = Schema.Struct({
  features: Schema.optionalKey(Schema.Array(GeoFacilitySchema)),
  type: Schema.Literal('FeatureCollection'),
})

export type GeoFacilitiesResponse = Schema.Schema.Type<typeof GeoFacilitiesResponseSchema>

export const GeoFacilityReadResponseSchema = Schema.Struct({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: Schema.Literal('Feature'),
})

export type GeoFacilityReadResponse = Schema.Schema.Type<typeof GeoFacilityReadResponseSchema>

export const MetaSchema = Schema.NullOr(
  Schema.Struct({
    band_version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['APR2021'] }),
    ),
  }),
).annotate({ description: 'JSON API-compliant object containing metadata about this response' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const NearbyAttributesSchema = Schema.NullOr(
  Schema.Struct({
    max_time: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [20] }),
    min_time: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
  }),
)

export type NearbyAttributes = Schema.Schema.Type<typeof NearbyAttributesSchema>

export const NearbySchema = Schema.NullOr(
  Schema.Struct({
    attributes: NearbyAttributesSchema,
    id: Schema.String.annotate({ jsonSchemaExamples: ['vha_688'] }),
    type: Schema.Literal('NearbyFacility').annotate({ jsonSchemaExamples: ['va_health_facility'] }),
  }),
).annotate({ description: 'JSON API-compliant object describing a nearby VA facility' })

export type Nearby = Schema.Schema.Type<typeof NearbySchema>

export const NearbyResponseSchema = Schema.Struct({
  data: Schema.Array(NearbySchema),
  meta: Schema.optionalKey(MetaSchema),
})

export type NearbyResponse = Schema.Schema.Type<typeof NearbyResponseSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFacilitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      zip: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      long: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      'bbox[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
            ).check(Schema.isBetweenLength(4, 4)),
          ),
        ),
      ),
      visn: Schema.optionalKey(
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
      type: Schema.optionalKey(Schema.Literals(['health', 'cemetery', 'benefits', 'vet_center'])),
      'services[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      mobile: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([GeoFacilitiesResponseSchema, FacilitiesResponseSchema]),
  ),
})

export const getFacilitiesAllHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.Literals(['application/geo+json', 'application/vnd.geo+json', 'text/csv']),
    }),
  ),
  response: Schema.toStandardSchemaV1(GeoFacilitiesResponseSchema),
})

export const getFacilitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([GeoFacilityReadResponseSchema, FacilityReadResponseSchema]),
  ),
})

export const getIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['health', 'cemetery', 'benefits', 'vet_center'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(FacilitiesIdsResponseSchema),
})

export const getNearbyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      street_address: Schema.optionalKey(Schema.String),
      city: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      zip: Schema.optionalKey(Schema.String.annotate({ description: '##### or #####-####' })),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lng: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      drive_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([10, 20, 30, 40, 50, 60, 70, 80, 90])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(90))),
      'services[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NearbyResponseSchema),
})
