import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type(
  type({
    'address_1?': 'string | null',
    'address_2?': 'string | null',
    'address_3?': 'string | null',
    'city?': 'string | null',
    'state?': 'string | null',
    'zip?': 'string | null',
  }),
).or('null')

export type Address = typeof AddressSchema.infer

export const AddressesSchema = type(
  type({ 'mailing?': AddressSchema, 'physical?': AddressSchema }),
).or('null')

export type Addresses = typeof AddressesSchema.infer

export const ErrorMessageSchema = type({
  'code?': 'string',
  'detail?': 'string',
  'status?': 'string',
  'title?': 'string',
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ApiErrorSchema = type({ errors: type(ErrorMessageSchema).array() }).describe(
  'API invocation or processing error',
)

export type ApiError = typeof ApiErrorSchema.infer

export const AppointmentPhoneNumberSchema = type(
  type({
    'extension?': 'string | null',
    'label?': 'string | null',
    'number?': 'string | null',
    'type?': 'string | null',
  }),
)
  .or('null')
  .describe('Phone number information for scheduling an appointment.')

export type AppointmentPhoneNumber = typeof AppointmentPhoneNumberSchema.infer

export const DetailedServiceEmailContactSchema = type(
  type({ 'email_address?': 'string | null', 'email_label?': 'string | null' }),
)
  .or('null')
  .describe('Email contact information.')

export type DetailedServiceEmailContact = typeof DetailedServiceEmailContactSchema.infer

export const DetailedServiceHoursSchema = type(
  type({
    'Friday?': 'string | null',
    'Monday?': 'string | null',
    'Saturday?': 'string | null',
    'Sunday?': 'string | null',
    'Thursday?': 'string | null',
    'Tuesday?': 'string | null',
    'Wednesday?': 'string | null',
  }),
)
  .or('null')
  .describe(
    'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
  )

export type DetailedServiceHours = typeof DetailedServiceHoursSchema.infer

export const DetailedServiceAddressSchema = type(
  type({
    'address_line1?': 'string | null',
    'address_line2?': 'string | null',
    'building_name_number?': type('string | null').describe(
      'Building name and/or number of service.',
    ),
    'city?': 'string | null',
    'clinic_name?': type('string | null').describe('Clinic name for service.'),
    'country_code?': 'string | null',
    'state?': 'string | null',
    'wing_floor_or_room_number?': type('string | null').describe(
      'Wing, floor, or room number of service.',
    ),
    'zip_code?': 'string | null',
  }),
)
  .or('null')
  .describe('Service location address.')

export type DetailedServiceAddress = typeof DetailedServiceAddressSchema.infer

export const DetailedServiceLocationSchema = type(
  type({
    'additional_hours_info?': type('string | null').describe(
      'Additional information related to service location hours.',
    ),
    'appointment_phones?': type(type(AppointmentPhoneNumberSchema).array())
      .or('null')
      .describe('List of appointment phone information.'),
    'email_contacts?': type(type(DetailedServiceEmailContactSchema).array())
      .or('null')
      .describe('List of email contact information.'),
    'facility_service_hours?': DetailedServiceHoursSchema,
    'service_location_address?': DetailedServiceAddressSchema,
  }),
)
  .or('null')
  .describe('Details for a location offering a service.')

export type DetailedServiceLocation = typeof DetailedServiceLocationSchema.infer

export const DetailedServiceSchema = type(
  type({
    'appointment_leadin?': type('string | null').describe(
      'Additional appointment information. May contain html / string formatting characters.',
    ),
    'appointment_phones?': type(type(AppointmentPhoneNumberSchema).array())
      .or('null')
      .describe('List of phone numbers related to scheduling appointments for this service.'),
    'description_facility?': type('string | null').describe('Deprecated until further notice.'),
    'name?': type('string | null').describe('Service name.'),
    'online_scheduling_available?': type('string | null').describe(
      'String detailing online scheduling availability.',
    ),
    'path?': type('string | null').describe(
      "URL to a page with additional details for this service within the associated facility's health care system.",
    ),
    'referral_required?': type('string | null').describe(
      'String detailing if referrals are required for the service.',
    ),
    'service_locations?': type(type(DetailedServiceLocationSchema).array())
      .or('null')
      .describe('List of service locations.'),
    'walk_ins_accepted?': type('string | null').describe(
      'String detailing if walk-ins are accepted for the service.',
    ),
  }),
)
  .or('null')
  .describe('Detailed information of a facility service.')

export type DetailedService = typeof DetailedServiceSchema.infer

export const DistanceSchema = type({ distance: 'number', id: 'string' })

export type Distance = typeof DistanceSchema.infer

export const FacilitiesIdsResponseSchema = type({ 'data?': 'string[]' })

export type FacilitiesIdsResponse = typeof FacilitiesIdsResponseSchema.infer

export const PaginationSchema = type({
  current_page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  per_page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total_entries: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  total_pages: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Pagination = typeof PaginationSchema.infer

export const FacilitiesMetadataSchema = type({
  distances: type(DistanceSchema).array(),
  pagination: PaginationSchema,
})

export type FacilitiesMetadata = typeof FacilitiesMetadataSchema.infer

export const HoursSchema = type(
  type({
    'friday?': 'string | null',
    'monday?': 'string | null',
    'saturday?': 'string | null',
    'sunday?': 'string | null',
    'thursday?': 'string | null',
    'tuesday?': 'string | null',
    'wednesday?': 'string | null',
  }),
)
  .or('null')
  .describe(
    'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
  )

export type Hours = typeof HoursSchema.infer

export const OperatingStatusSchema = type(
  type({
    'additional_info?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
    )
      .or('null')
      .describe(
        'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
      ),
    code: type("'NORMAL' | 'NOTICE' | 'LIMITED' | 'CLOSED' | null").describe(
      'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
    ),
  }),
)
  .or('null')
  .describe(
    'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
  )

export type OperatingStatus = typeof OperatingStatusSchema.infer

export const PhoneSchema = type(
  type({
    'after_hours?': 'string | null',
    'enrollment_coordinator?': 'string | null',
    'fax?': 'string | null',
    'main?': 'string | null',
    'mental_health_clinic?': 'string | null',
    'patient_advocate?': 'string | null',
    'pharmacy?': 'string | null',
  }),
).or('null')

export type Phone = typeof PhoneSchema.infer

export const PatientSatisfactionSchema = type(
  type({
    'primary_care_routine?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe(
        '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
      ),
    'primary_care_urgent?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe(
        '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
      ),
    'specialty_care_routine?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe(
        '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
      ),
    'specialty_care_urgent?': type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    )
      .or('null')
      .describe(
        '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
      ),
  }),
)
  .or('null')
  .describe('Veteran-reported satisfaction scores for health care services')

export type PatientSatisfaction = typeof PatientSatisfactionSchema.infer

export const SatisfactionSchema = type(
  type({
    'effective_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'health?': PatientSatisfactionSchema,
  }),
).or('null')

export type Satisfaction = typeof SatisfactionSchema.infer

export const ServicesSchema = type(
  type({
    'benefits?': type(
      type(
        type(
          "'ApplyingForBenefits' | 'BurialClaimAssistance' | 'DisabilityClaimAssistance' | 'eBenefitsRegistrationAssistance' | 'EducationAndCareerCounseling' | 'EducationClaimAssistance' | 'FamilyMemberClaimAssistance' | 'HomelessAssistance' | 'InsuranceClaimAssistanceAndFinancialCounseling' | 'IntegratedDisabilityEvaluationSystemAssistance' | 'Pensions' | 'PreDischargeClaimAssistance' | 'TransitionAssistance' | 'UpdatingDirectDepositInformation' | 'VAHomeLoanAssistance' | 'VocationalRehabilitationAndEmploymentAssistance'",
        ).or('null'),
      ).array(),
    ).or('null'),
    'health?': type(
      type(
        type(
          type.enumerated(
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
          ),
        ).or('null'),
      ).array(),
    ).or('null'),
    'last_updated?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'other?': type(type("'OnlineScheduling' | null").array()).or('null'),
  }),
).or('null')

export type Services = typeof ServicesSchema.infer

export const PatientWaitTimeSchema = type(
  type({
    'established?': type('number | null').describe(
      'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
    ),
    'new?': type('number | null').describe(
      "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
    ),
    service: type.enumerated(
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
    ),
  }),
)
  .or('null')
  .describe('Expected wait times for new and established patients for a given health care service')

export type PatientWaitTime = typeof PatientWaitTimeSchema.infer

export const WaitTimesSchema = type(
  type({
    'effective_date?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'health?': type(type(PatientWaitTimeSchema).array()).or('null'),
  }),
).or('null')

export type WaitTimes = typeof WaitTimesSchema.infer

export const FacilityAttributesSchema = type(
  type({
    'active_status?': type("'A' | 'T' | null").describe(
      'This field is deprecated and replaced with "operating_status".',
    ),
    'address?': AddressesSchema,
    'classification?': 'string | null',
    'detailed_services?': type(type(DetailedServiceSchema).array()).or('null'),
    facility_type: "'va_benefits_facility' | 'va_cemetery' | 'va_health_facility' | 'vet_center'",
    'hours?': HoursSchema,
    lat: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Facility latitude'),
    long: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Facility longitude'),
    'mobile?': 'boolean | null',
    name: 'string',
    operating_status: OperatingStatusSchema,
    'operational_hours_special_instructions?': 'string | null',
    'phone?': PhoneSchema,
    'satisfaction?': SatisfactionSchema,
    'services?': ServicesSchema,
    'time_zone?': type('string').describe('Facility time zone'),
    'visn?': 'string | null',
    'wait_times?': WaitTimesSchema,
    'website?': 'string | null',
  }),
).or('null')

export type FacilityAttributes = typeof FacilityAttributesSchema.infer

export const FacilitySchema = type({
  attributes: FacilityAttributesSchema,
  id: 'string',
  type: "'va_facilities'",
}).describe('JSON API-compliant object describing a VA facility')

export type Facility = typeof FacilitySchema.infer

export const PageLinksSchema = type({
  'first?': 'string | null',
  'last?': 'string | null',
  'next?': 'string | null',
  'prev?': 'string | null',
  'related?': type('string | null').describe('/services/va_facilities/v0/facilities?id=vha_688'),
  self: 'string',
})

export type PageLinks = typeof PageLinksSchema.infer

export const FacilitiesResponseSchema = type({
  'data?': type(FacilitySchema).array(),
  links: PageLinksSchema,
  meta: FacilitiesMetadataSchema,
})

export type FacilitiesResponse = typeof FacilitiesResponseSchema.infer

export const FacilityReadResponseSchema = type({ data: FacilitySchema })

export type FacilityReadResponse = typeof FacilityReadResponseSchema.infer

export const GenericErrorSchema = type({ message: 'string' }).describe(
  'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
)

export type GenericError = typeof GenericErrorSchema.infer

export const GeometrySchema = type(
  type({
    'coordinates?': type(type(type('number | null').array()).and(type('unknown[] == 2'))).or(
      'null',
    ),
    type: "'Point'",
  }),
).or('null')

export type Geometry = typeof GeometrySchema.infer

export const PropertiesSchema = type({
  'active_status?': "'A' | 'T' | null",
  'address?': AddressesSchema,
  'classification?': 'string | null',
  'detailed_services?': type(type(DetailedServiceSchema).array()).or('null'),
  facility_type: "'va_benefits_facility' | 'va_cemetery' | 'va_health_facility' | 'vet_center'",
  'hours?': HoursSchema,
  id: 'string',
  'mobile?': 'boolean | null',
  'name?': 'string | null',
  operating_status: OperatingStatusSchema,
  'operational_hours_special_instructions?': 'string | null',
  'phone?': PhoneSchema,
  'satisfaction?': SatisfactionSchema,
  'services?': ServicesSchema,
  'time_zone?': type('string').describe('Facility time zone'),
  'visn?': 'string | null',
  'wait_times?': WaitTimesSchema,
  'website?': 'string | null',
})

export type Properties = typeof PropertiesSchema.infer

export const GeoFacilitySchema = type({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: "'Feature'",
}).describe('GeoJSON-complaint Feature object describing a VA Facility')

export type GeoFacility = typeof GeoFacilitySchema.infer

export const GeoFacilitiesResponseSchema = type({
  'features?': type(GeoFacilitySchema).array(),
  type: "'FeatureCollection'",
})

export type GeoFacilitiesResponse = typeof GeoFacilitiesResponseSchema.infer

export const GeoFacilityReadResponseSchema = type({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: "'Feature'",
})

export type GeoFacilityReadResponse = typeof GeoFacilityReadResponseSchema.infer

export const MetaSchema = type(type({ 'band_version?': 'string | null' }))
  .or('null')
  .describe('JSON API-compliant object containing metadata about this response')

export type Meta = typeof MetaSchema.infer

export const NearbyAttributesSchema = type(
  type({
    max_time: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    min_time: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
).or('null')

export type NearbyAttributes = typeof NearbyAttributesSchema.infer

export const NearbySchema = type(
  type({ attributes: NearbyAttributesSchema, id: 'string', type: "'NearbyFacility'" }),
)
  .or('null')
  .describe('JSON API-compliant object describing a nearby VA facility')

export type Nearby = typeof NearbySchema.infer

export const NearbyResponseSchema = type({ data: type(NearbySchema).array(), 'meta?': MetaSchema })

export type NearbyResponse = typeof NearbyResponseSchema.infer

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFacilitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'zip?': 'string',
      'state?': 'string',
      'lat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'long?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'bbox[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ).array(),
        ).and(type('unknown[] == 4')),
      ),
      'visn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'",
      'services[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'mobile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(GeoFacilitiesResponseSchema).or(FacilitiesResponseSchema)['~standard'],
  },
})

export const getFacilitiesAllHandler = defineHandler({
  header: {
    '~standard': type({
      accept: "'application/geo+json' | 'application/vnd.geo+json' | 'text/csv'",
    })['~standard'],
  },
  response: { '~standard': GeoFacilitiesResponseSchema['~standard'] },
})

export const getFacilitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(GeoFacilityReadResponseSchema).or(FacilityReadResponseSchema)['~standard'],
  },
})

export const getIdsHandler = defineHandler({
  query: {
    '~standard': type({ 'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'" })[
      '~standard'
    ],
  },
  response: { '~standard': FacilitiesIdsResponseSchema['~standard'] },
})

export const getNearbyHandler = defineHandler({
  query: {
    '~standard': type({
      'street_address?': 'string',
      'city?': 'string',
      'state?': 'string',
      'zip?': type('string').describe('##### or #####-####'),
      'lat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'lng?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'drive_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90'),
      'services[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NearbyResponseSchema['~standard'] },
})
