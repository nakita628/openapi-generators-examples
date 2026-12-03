import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z
  .object({
    address_1: z
      .string()
      .nullable()
      .meta({ examples: ['50 Irving Street, Northwest'] })
      .exactOptional(),
    address_2: z
      .string()
      .nullable()
      .meta({ examples: ['Bldg 2'] })
      .exactOptional(),
    address_3: z
      .string()
      .nullable()
      .meta({ examples: ['Suite 7'] })
      .exactOptional(),
    city: z
      .string()
      .nullable()
      .meta({ examples: ['Washington'] })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ examples: ['DC'] })
      .exactOptional(),
    zip: z
      .string()
      .nullable()
      .meta({ examples: ['20422-0001'] })
      .exactOptional(),
  })
  .nullable()

export type Address = z.infer<typeof AddressSchema>

export const AddressesSchema = z
  .object({ mailing: AddressSchema.exactOptional(), physical: AddressSchema.exactOptional() })
  .nullable()

export type Addresses = z.infer<typeof AddressesSchema>

export const ErrorMessageSchema = z.object({
  code: z
    .string()
    .meta({ examples: ['103'] })
    .exactOptional(),
  detail: z
    .string()
    .meta({ examples: ['Detailed error message'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['400'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Error title'] })
    .exactOptional(),
})

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ApiErrorSchema = z
  .object({ errors: z.array(ErrorMessageSchema) })
  .meta({ description: 'API invocation or processing error' })

export type ApiError = z.infer<typeof ApiErrorSchema>

export const AppointmentPhoneNumberSchema = z
  .object({
    extension: z
      .string()
      .nullable()
      .meta({ examples: ['71234'] })
      .exactOptional(),
    label: z
      .string()
      .nullable()
      .meta({ examples: ['Main phone'] })
      .exactOptional(),
    number: z
      .string()
      .nullable()
      .meta({ examples: ['937-268-6511'] })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ examples: ['tel'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Phone number information for scheduling an appointment.' })

export type AppointmentPhoneNumber = z.infer<typeof AppointmentPhoneNumberSchema>

export const DetailedServiceEmailContactSchema = z
  .object({
    email_address: z
      .string()
      .nullable()
      .meta({ examples: ['georgea@va.gov'] })
      .exactOptional(),
    email_label: z
      .string()
      .nullable()
      .meta({ examples: ['George Anderson'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Email contact information.' })

export type DetailedServiceEmailContact = z.infer<typeof DetailedServiceEmailContactSchema>

export const DetailedServiceHoursSchema = z
  .object({
    Friday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    Monday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    Saturday: z
      .string()
      .nullable()
      .meta({ examples: ['Closed'] })
      .exactOptional(),
    Sunday: z
      .string()
      .nullable()
      .meta({ examples: ['Closed'] })
      .exactOptional(),
    Thursday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    Tuesday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    Wednesday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
  })

export type DetailedServiceHours = z.infer<typeof DetailedServiceHoursSchema>

export const DetailedServiceAddressSchema = z
  .object({
    address_line1: z
      .string()
      .nullable()
      .meta({ examples: ['50 Irving Street, Northwest'] })
      .exactOptional(),
    address_line2: z.string().nullable().exactOptional(),
    building_name_number: z
      .string()
      .nullable()
      .meta({
        description: 'Building name and/or number of service.',
        examples: ['Baxter Building'],
      })
      .exactOptional(),
    city: z
      .string()
      .nullable()
      .meta({ examples: ['Washington'] })
      .exactOptional(),
    clinic_name: z
      .string()
      .nullable()
      .meta({ description: 'Clinic name for service.', examples: ['Baxter Clinic'] })
      .exactOptional(),
    country_code: z
      .string()
      .nullable()
      .meta({ examples: ['US'] })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ examples: ['DC'] })
      .exactOptional(),
    wing_floor_or_room_number: z
      .string()
      .nullable()
      .meta({ description: 'Wing, floor, or room number of service.', examples: ['Wing East'] })
      .exactOptional(),
    zip_code: z
      .string()
      .nullable()
      .meta({ examples: ['20422-0001'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Service location address.' })

export type DetailedServiceAddress = z.infer<typeof DetailedServiceAddressSchema>

export const DetailedServiceLocationSchema = z
  .object({
    additional_hours_info: z
      .string()
      .nullable()
      .meta({
        description: 'Additional information related to service location hours.',
        examples: ['Location hours times may vary depending on staff availability'],
      })
      .exactOptional(),
    appointment_phones: z
      .array(AppointmentPhoneNumberSchema)
      .nullable()
      .meta({ description: 'List of appointment phone information.' })
      .exactOptional(),
    email_contacts: z
      .array(DetailedServiceEmailContactSchema)
      .nullable()
      .meta({ description: 'List of email contact information.' })
      .exactOptional(),
    facility_service_hours: DetailedServiceHoursSchema.exactOptional(),
    service_location_address: DetailedServiceAddressSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Details for a location offering a service.' })

export type DetailedServiceLocation = z.infer<typeof DetailedServiceLocationSchema>

export const DetailedServiceSchema = z
  .object({
    appointment_leadin: z
      .string()
      .nullable()
      .meta({
        description:
          'Additional appointment information. May contain html / string formatting characters.',
        examples: [
          "Your VA health care team will contact you if you???re eligible to get a vaccine during this time. As the supply of vaccine increases, we'll work with our care teams to let Veterans know their options.",
        ],
      })
      .exactOptional(),
    appointment_phones: z
      .array(AppointmentPhoneNumberSchema)
      .nullable()
      .meta({
        description: 'List of phone numbers related to scheduling appointments for this service.',
      })
      .exactOptional(),
    description_facility: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated until further notice.', examples: ['null'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Service name.', examples: ['COVID-19 vaccines'] })
      .exactOptional(),
    online_scheduling_available: z
      .string()
      .nullable()
      .meta({ description: 'String detailing online scheduling availability.', examples: ['True'] })
      .exactOptional(),
    path: z
      .string()
      .nullable()
      .meta({
        description:
          "URL to a page with additional details for this service within the associated facility's health care system.",
        examples: ['https://www.boston.va.gov/services/covid-19-vaccines.asp'],
      })
      .exactOptional(),
    referral_required: z
      .string()
      .nullable()
      .meta({
        description: 'String detailing if referrals are required for the service.',
        examples: ['False'],
      })
      .exactOptional(),
    service_locations: z
      .array(DetailedServiceLocationSchema)
      .nullable()
      .meta({ description: 'List of service locations.' })
      .exactOptional(),
    walk_ins_accepted: z
      .string()
      .nullable()
      .meta({
        description: 'String detailing if walk-ins are accepted for the service.',
        examples: ['True'],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Detailed information of a facility service.' })

export type DetailedService = z.infer<typeof DetailedServiceSchema>

export const DistanceSchema = z.object({ distance: z.number(), id: z.string() })

export type Distance = z.infer<typeof DistanceSchema>

export const FacilitiesIdsResponseSchema = z.object({
  data: z
    .array(z.string().meta({ examples: ['["vha_688"]'] }))
    .meta({ examples: [['vha_688']] })
    .exactOptional(),
})

export type FacilitiesIdsResponse = z.infer<typeof FacilitiesIdsResponseSchema>

export const PaginationSchema = z.object({
  current_page: z.int32().meta({ examples: [1] }),
  per_page: z.int32().meta({ examples: [10] }),
  total_entries: z.int32().meta({ examples: [2162] }),
  total_pages: z.int32().meta({ examples: [217] }),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const FacilitiesMetadataSchema = z.object({
  distances: z.array(DistanceSchema),
  pagination: PaginationSchema,
})

export type FacilitiesMetadata = z.infer<typeof FacilitiesMetadataSchema>

export const HoursSchema = z
  .object({
    friday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    monday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    saturday: z
      .string()
      .nullable()
      .meta({ examples: ['Closed'] })
      .exactOptional(),
    sunday: z
      .string()
      .nullable()
      .meta({ examples: ['Closed'] })
      .exactOptional(),
    thursday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    tuesday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
    wednesday: z
      .string()
      .nullable()
      .meta({ examples: ['9AM-5PM'] })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
  })

export type Hours = z.infer<typeof HoursSchema>

export const OperatingStatusSchema = z
  .object({
    additional_info: z
      .string()
      .min(0)
      .max(300)
      .nullable()
      .meta({
        description:
          'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
      })
      .exactOptional(),
    code: z
      .enum(['NORMAL', 'NOTICE', 'LIMITED', 'CLOSED'])
      .nullable()
      .meta({
        description:
          'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
        examples: ['NORMAL'],
      }),
  })
  .nullable()
  .meta({
    description:
      'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
    examples: ['NORMAL'],
  })

export type OperatingStatus = z.infer<typeof OperatingStatusSchema>

export const PhoneSchema = z
  .object({
    after_hours: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    enrollment_coordinator: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    fax: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    main: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    mental_health_clinic: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    patient_advocate: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
    pharmacy: z
      .string()
      .nullable()
      .meta({ examples: ['202-555-1212'] })
      .exactOptional(),
  })
  .nullable()

export type Phone = z.infer<typeof PhoneSchema>

export const PatientSatisfactionSchema = z
  .object({
    primary_care_routine: z
      .float32()
      .nullable()
      .meta({
        description:
          '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
        examples: [0.85],
      })
      .exactOptional(),
    primary_care_urgent: z
      .float32()
      .nullable()
      .meta({
        description:
          '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
        examples: [0.85],
      })
      .exactOptional(),
    specialty_care_routine: z
      .float32()
      .nullable()
      .meta({
        description:
          '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
        examples: [0.85],
      })
      .exactOptional(),
    specialty_care_urgent: z
      .float32()
      .nullable()
      .meta({
        description:
          '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
        examples: [0.85],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Veteran-reported satisfaction scores for health care services' })

export type PatientSatisfaction = z.infer<typeof PatientSatisfactionSchema>

export const SatisfactionSchema = z
  .object({
    effective_date: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2018-01-01'] })
      .exactOptional(),
    health: PatientSatisfactionSchema.exactOptional(),
  })
  .nullable()

export type Satisfaction = z.infer<typeof SatisfactionSchema>

export const ServicesSchema = z
  .object({
    benefits: z
      .array(
        z
          .enum([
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
          ])
          .nullable(),
      )
      .nullable()
      .exactOptional(),
    health: z
      .array(
        z
          .enum([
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
          ])
          .nullable(),
      )
      .nullable()
      .exactOptional(),
    last_updated: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2018-01-01'] })
      .exactOptional(),
    other: z.array(z.literal('OnlineScheduling').nullable()).nullable().exactOptional(),
  })
  .nullable()

export type Services = z.infer<typeof ServicesSchema>

export const PatientWaitTimeSchema = z
  .object({
    established: z
      .number()
      .nullable()
      .meta({
        description:
          'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
        examples: [5],
      })
      .exactOptional(),
    new: z
      .number()
      .nullable()
      .meta({
        description:
          "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
        examples: [10],
      })
      .exactOptional(),
    service: z.enum([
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
  })
  .nullable()
  .meta({
    description:
      'Expected wait times for new and established patients for a given health care service',
  })

export type PatientWaitTime = z.infer<typeof PatientWaitTimeSchema>

export const WaitTimesSchema = z
  .object({
    effective_date: z.iso
      .date()
      .nullable()
      .meta({ examples: ['2018-01-01'] })
      .exactOptional(),
    health: z.array(PatientWaitTimeSchema).nullable().exactOptional(),
  })
  .nullable()
  .meta({ examples: [10] })

export type WaitTimes = z.infer<typeof WaitTimesSchema>

export const FacilityAttributesSchema = z
  .object({
    active_status: z
      .enum(['A', 'T'])
      .nullable()
      .meta({ description: 'This field is deprecated and replaced with "operating_status".' })
      .exactOptional(),
    address: AddressesSchema.exactOptional(),
    classification: z
      .string()
      .nullable()
      .meta({ examples: ['VA Medical Center (VAMC)'] })
      .exactOptional(),
    detailed_services: z.array(DetailedServiceSchema).nullable().exactOptional(),
    facility_type: z
      .enum(['va_benefits_facility', 'va_cemetery', 'va_health_facility', 'vet_center'])
      .meta({ examples: ['va_health_facility'] }),
    hours: HoursSchema.exactOptional(),
    lat: z.float32().meta({ description: 'Facility latitude', examples: [38.9311137] }),
    long: z.float32().meta({ description: 'Facility longitude', examples: [-77.0109110499999] }),
    mobile: z
      .boolean()
      .nullable()
      .meta({ examples: [false] })
      .exactOptional(),
    name: z.string().meta({ examples: ['Washington VA Medical Center'] }),
    operating_status: OperatingStatusSchema,
    operational_hours_special_instructions: z
      .string()
      .nullable()
      .meta({
        examples: ['Normal business hours are Monday through Friday, 8:00 a.m. to 4:30 p.m.'],
      })
      .exactOptional(),
    phone: PhoneSchema.exactOptional(),
    satisfaction: SatisfactionSchema.exactOptional(),
    services: ServicesSchema.exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'Facility time zone', examples: ['America/New_York'] })
      .exactOptional(),
    visn: z
      .string()
      .nullable()
      .meta({ examples: ['20'] })
      .exactOptional(),
    wait_times: WaitTimesSchema.exactOptional(),
    website: z
      .string()
      .nullable()
      .meta({ examples: ['http://www.washingtondc.va.gov'] })
      .exactOptional(),
  })
  .nullable()

export type FacilityAttributes = z.infer<typeof FacilityAttributesSchema>

export const FacilitySchema = z
  .object({
    attributes: FacilityAttributesSchema,
    id: z.string().meta({ examples: ['vha_688'] }),
    type: z.literal('va_facilities'),
  })
  .meta({ description: 'JSON API-compliant object describing a VA facility' })

export type Facility = z.infer<typeof FacilitySchema>

export const PageLinksSchema = z.object({
  first: z.string().nullable().exactOptional(),
  last: z.string().nullable().exactOptional(),
  next: z.string().nullable().exactOptional(),
  prev: z.string().nullable().exactOptional(),
  related: z
    .string()
    .nullable()
    .meta({ description: '/services/va_facilities/v0/facilities?id=vha_688' })
    .exactOptional(),
  self: z.string(),
})

export type PageLinks = z.infer<typeof PageLinksSchema>

export const FacilitiesResponseSchema = z.object({
  data: z.array(FacilitySchema).exactOptional(),
  links: PageLinksSchema,
  meta: FacilitiesMetadataSchema,
})

export type FacilitiesResponse = z.infer<typeof FacilitiesResponseSchema>

export const FacilityReadResponseSchema = z.object({ data: FacilitySchema })

export type FacilityReadResponse = z.infer<typeof FacilityReadResponseSchema>

export const GenericErrorSchema = z
  .object({ message: z.string().meta({ examples: ['Detailed Error Message'] }) })
  .meta({
    description:
      'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
  })

export type GenericError = z.infer<typeof GenericErrorSchema>

export const GeometrySchema = z
  .object({
    coordinates: z
      .array(z.number().nullable())
      .length(2)
      .nullable()
      .meta({ examples: [[-77.0367761, 38.9004181]] })
      .exactOptional(),
    type: z.literal('Point').meta({ examples: ['Point'] }),
  })
  .nullable()

export type Geometry = z.infer<typeof GeometrySchema>

export const PropertiesSchema = z.object({
  active_status: z.enum(['A', 'T']).nullable().exactOptional(),
  address: AddressesSchema.exactOptional(),
  classification: z
    .string()
    .nullable()
    .meta({ examples: ['VA Medical Center (VAMC)'] })
    .exactOptional(),
  detailed_services: z.array(DetailedServiceSchema).nullable().exactOptional(),
  facility_type: z.enum([
    'va_benefits_facility',
    'va_cemetery',
    'va_health_facility',
    'vet_center',
  ]),
  hours: HoursSchema.exactOptional(),
  id: z.string().meta({ examples: ['vha_688'] }),
  mobile: z
    .boolean()
    .nullable()
    .meta({ examples: [false] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['Washington VA Medical Center'] })
    .exactOptional(),
  operating_status: OperatingStatusSchema,
  operational_hours_special_instructions: z
    .string()
    .nullable()
    .meta({ examples: ['Administrative hours are Monday-Friday 8:00 a.m. to 4:30 p.m.'] })
    .exactOptional(),
  phone: PhoneSchema.exactOptional(),
  satisfaction: SatisfactionSchema.exactOptional(),
  services: ServicesSchema.exactOptional(),
  time_zone: z
    .string()
    .meta({ description: 'Facility time zone', examples: ['America/New_York'] })
    .exactOptional(),
  visn: z
    .string()
    .nullable()
    .meta({ examples: ['20'] })
    .exactOptional(),
  wait_times: WaitTimesSchema.exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ examples: ['http://www.washingtondc.va.gov'] })
    .exactOptional(),
})

export type Properties = z.infer<typeof PropertiesSchema>

export const GeoFacilitySchema = z
  .object({
    geometry: GeometrySchema,
    properties: PropertiesSchema,
    type: z.literal('Feature').meta({ examples: ['Feature'] }),
  })
  .meta({ description: 'GeoJSON-complaint Feature object describing a VA Facility' })

export type GeoFacility = z.infer<typeof GeoFacilitySchema>

export const GeoFacilitiesResponseSchema = z.object({
  features: z.array(GeoFacilitySchema).exactOptional(),
  type: z.literal('FeatureCollection'),
})

export type GeoFacilitiesResponse = z.infer<typeof GeoFacilitiesResponseSchema>

export const GeoFacilityReadResponseSchema = z.object({
  geometry: GeometrySchema,
  properties: PropertiesSchema,
  type: z.literal('Feature'),
})

export type GeoFacilityReadResponse = z.infer<typeof GeoFacilityReadResponseSchema>

export const MetaSchema = z
  .object({
    band_version: z
      .string()
      .nullable()
      .meta({ examples: ['APR2021'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'JSON API-compliant object containing metadata about this response' })

export type Meta = z.infer<typeof MetaSchema>

export const NearbyAttributesSchema = z
  .object({
    max_time: z.int32().meta({ examples: [20] }),
    min_time: z.int32().meta({ examples: [10] }),
  })
  .nullable()

export type NearbyAttributes = z.infer<typeof NearbyAttributesSchema>

export const NearbySchema = z
  .object({
    attributes: NearbyAttributesSchema,
    id: z.string().meta({ examples: ['vha_688'] }),
    type: z.literal('NearbyFacility').meta({ examples: ['va_health_facility'] }),
  })
  .nullable()
  .meta({ description: 'JSON API-compliant object describing a nearby VA facility' })

export type Nearby = z.infer<typeof NearbySchema>

export const NearbyResponseSchema = z.object({
  data: z.array(NearbySchema),
  meta: MetaSchema.exactOptional(),
})

export type NearbyResponse = z.infer<typeof NearbyResponseSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getFacilitiesHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    zip: z.string().exactOptional(),
    state: z.string().exactOptional(),
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    long: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    'bbox[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
          )
          .length(4),
      )
      .exactOptional(),
    visn: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional(),
    'services[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    mobile: z.stringbool().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: z.union([GeoFacilitiesResponseSchema, FacilitiesResponseSchema]),
})

export const getFacilitiesAllHandler = defineHandler({
  header: z.object({
    accept: z.enum(['application/geo+json', 'application/vnd.geo+json', 'text/csv']),
  }),
  response: GeoFacilitiesResponseSchema,
})

export const getFacilitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.union([GeoFacilityReadResponseSchema, FacilityReadResponseSchema]),
})

export const getIdsHandler = defineHandler({
  query: z.object({
    type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional(),
  }),
  response: FacilitiesIdsResponseSchema,
})

export const getNearbyHandler = defineHandler({
  query: z.object({
    street_address: z.string().exactOptional(),
    city: z.string().exactOptional(),
    state: z.string().exactOptional(),
    zip: z.string().meta({ description: '##### or #####-####' }).exactOptional(),
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    lng: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    drive_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(10),
          z.literal(20),
          z.literal(30),
          z.literal(40),
          z.literal(50),
          z.literal(60),
          z.literal(70),
          z.literal(80),
          z.literal(90),
        ]),
      )
      .default(90)
      .exactOptional(),
    'services[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: NearbyResponseSchema,
})
