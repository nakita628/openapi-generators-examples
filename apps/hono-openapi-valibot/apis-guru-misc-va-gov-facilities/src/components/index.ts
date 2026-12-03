import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        address_1: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['50 Irving Street, Northwest'] }),
        ),
        address_2: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Bldg 2'] })),
        address_3: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Suite 7'] })),
        city: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Washington'] })),
        state: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['DC'] })),
        zip: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['20422-0001'] })),
      }),
    ),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressesSchema = v.pipe(
  v.nullable(v.partial(v.object({ mailing: AddressSchema, physical: AddressSchema }))),
  v.metadata({ ref: 'Addresses' }),
)

export type Addresses = v.InferOutput<typeof AddressesSchema>

export const ErrorMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['103'] })),
      detail: v.pipe(v.string(), v.metadata({ examples: ['Detailed error message'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['400'] })),
      title: v.pipe(v.string(), v.metadata({ examples: ['Error title'] })),
    }),
  ),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ApiErrorSchema = v.pipe(
  v.pipe(
    v.object({ errors: v.array(ErrorMessageSchema) }),
    v.description('API invocation or processing error'),
  ),
  v.metadata({ ref: 'ApiError' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const AppointmentPhoneNumberSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          extension: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['71234'] })),
          label: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Main phone'] })),
          number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['937-268-6511'] })),
          type: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['tel'] })),
        }),
      ),
    ),
    v.description('Phone number information for scheduling an appointment.'),
  ),
  v.metadata({ ref: 'AppointmentPhoneNumber' }),
)

export type AppointmentPhoneNumber = v.InferOutput<typeof AppointmentPhoneNumberSchema>

export const DetailedServiceEmailContactSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          email_address: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['georgea@va.gov'] }),
          ),
          email_label: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['George Anderson'] }),
          ),
        }),
      ),
    ),
    v.description('Email contact information.'),
  ),
  v.metadata({ ref: 'DetailedServiceEmailContact' }),
)

export type DetailedServiceEmailContact = v.InferOutput<typeof DetailedServiceEmailContactSchema>

export const DetailedServiceHoursSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          Friday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          Monday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          Saturday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Closed'] })),
          Sunday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Closed'] })),
          Thursday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          Tuesday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          Wednesday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
        }),
      ),
    ),
    v.description(
      'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    ),
  ),
  v.metadata({ ref: 'DetailedServiceHours' }),
)

export type DetailedServiceHours = v.InferOutput<typeof DetailedServiceHoursSchema>

export const DetailedServiceAddressSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          address_line1: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['50 Irving Street, Northwest'] }),
          ),
          address_line2: v.nullable(v.string()),
          building_name_number: v.pipe(
            v.nullable(v.string()),
            v.description('Building name and/or number of service.'),
            v.metadata({ examples: ['Baxter Building'] }),
          ),
          city: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Washington'] })),
          clinic_name: v.pipe(
            v.nullable(v.string()),
            v.description('Clinic name for service.'),
            v.metadata({ examples: ['Baxter Clinic'] }),
          ),
          country_code: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['US'] })),
          state: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['DC'] })),
          wing_floor_or_room_number: v.pipe(
            v.nullable(v.string()),
            v.description('Wing, floor, or room number of service.'),
            v.metadata({ examples: ['Wing East'] }),
          ),
          zip_code: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['20422-0001'] })),
        }),
      ),
    ),
    v.description('Service location address.'),
  ),
  v.metadata({ ref: 'DetailedServiceAddress' }),
)

export type DetailedServiceAddress = v.InferOutput<typeof DetailedServiceAddressSchema>

export const DetailedServiceLocationSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          additional_hours_info: v.pipe(
            v.nullable(v.string()),
            v.description('Additional information related to service location hours.'),
            v.metadata({
              examples: ['Location hours times may vary depending on staff availability'],
            }),
          ),
          appointment_phones: v.pipe(
            v.nullable(v.array(AppointmentPhoneNumberSchema)),
            v.description('List of appointment phone information.'),
          ),
          email_contacts: v.pipe(
            v.nullable(v.array(DetailedServiceEmailContactSchema)),
            v.description('List of email contact information.'),
          ),
          facility_service_hours: DetailedServiceHoursSchema,
          service_location_address: DetailedServiceAddressSchema,
        }),
      ),
    ),
    v.description('Details for a location offering a service.'),
  ),
  v.metadata({ ref: 'DetailedServiceLocation' }),
)

export type DetailedServiceLocation = v.InferOutput<typeof DetailedServiceLocationSchema>

export const DetailedServiceSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          appointment_leadin: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional appointment information. May contain html / string formatting characters.',
            ),
            v.metadata({
              examples: [
                "Your VA health care team will contact you if you???re eligible to get a vaccine during this time. As the supply of vaccine increases, we'll work with our care teams to let Veterans know their options.",
              ],
            }),
          ),
          appointment_phones: v.pipe(
            v.nullable(v.array(AppointmentPhoneNumberSchema)),
            v.description(
              'List of phone numbers related to scheduling appointments for this service.',
            ),
          ),
          description_facility: v.pipe(
            v.nullable(v.string()),
            v.description('Deprecated until further notice.'),
            v.metadata({ examples: ['null'] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description('Service name.'),
            v.metadata({ examples: ['COVID-19 vaccines'] }),
          ),
          online_scheduling_available: v.pipe(
            v.nullable(v.string()),
            v.description('String detailing online scheduling availability.'),
            v.metadata({ examples: ['True'] }),
          ),
          path: v.pipe(
            v.nullable(v.string()),
            v.description(
              "URL to a page with additional details for this service within the associated facility's health care system.",
            ),
            v.metadata({ examples: ['https://www.boston.va.gov/services/covid-19-vaccines.asp'] }),
          ),
          referral_required: v.pipe(
            v.nullable(v.string()),
            v.description('String detailing if referrals are required for the service.'),
            v.metadata({ examples: ['False'] }),
          ),
          service_locations: v.pipe(
            v.nullable(v.array(DetailedServiceLocationSchema)),
            v.description('List of service locations.'),
          ),
          walk_ins_accepted: v.pipe(
            v.nullable(v.string()),
            v.description('String detailing if walk-ins are accepted for the service.'),
            v.metadata({ examples: ['True'] }),
          ),
        }),
      ),
    ),
    v.description('Detailed information of a facility service.'),
  ),
  v.metadata({ ref: 'DetailedService' }),
)

export type DetailedService = v.InferOutput<typeof DetailedServiceSchema>

export const DistanceSchema = v.pipe(
  v.object({ distance: v.number(), id: v.string() }),
  v.metadata({ ref: 'Distance' }),
)

export type Distance = v.InferOutput<typeof DistanceSchema>

export const FacilitiesIdsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['["vha_688"]'] }))),
        v.metadata({ examples: [['vha_688']] }),
      ),
    }),
  ),
  v.metadata({ ref: 'FacilitiesIdsResponse' }),
)

export type FacilitiesIdsResponse = v.InferOutput<typeof FacilitiesIdsResponseSchema>

export const PaginationSchema = v.pipe(
  v.object({
    current_page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    per_page: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [10] }),
    ),
    total_entries: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [2162] }),
    ),
    total_pages: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [217] }),
    ),
  }),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const FacilitiesMetadataSchema = v.pipe(
  v.object({ distances: v.array(DistanceSchema), pagination: PaginationSchema }),
  v.metadata({ ref: 'FacilitiesMetadata' }),
)

export type FacilitiesMetadata = v.InferOutput<typeof FacilitiesMetadataSchema>

export const HoursSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          friday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          monday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          saturday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Closed'] })),
          sunday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Closed'] })),
          thursday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          tuesday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
          wednesday: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['9AM-5PM'] })),
        }),
      ),
    ),
    v.description(
      'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    ),
  ),
  v.metadata({ ref: 'Hours' }),
)

export type Hours = v.InferOutput<typeof HoursSchema>

export const OperatingStatusSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        additional_info: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(300))),
            v.description(
              'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
            ),
          ),
        ),
        code: v.pipe(
          v.nullable(v.picklist(['NORMAL', 'NOTICE', 'LIMITED', 'CLOSED'])),
          v.description(
            'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
          ),
          v.metadata({ examples: ['NORMAL'] }),
        ),
      }),
    ),
    v.description(
      'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
    ),
    v.metadata({ examples: ['NORMAL'] }),
  ),
  v.metadata({ ref: 'OperatingStatus' }),
)

export type OperatingStatus = v.InferOutput<typeof OperatingStatusSchema>

export const PhoneSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        after_hours: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['202-555-1212'] })),
        enrollment_coordinator: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['202-555-1212'] }),
        ),
        fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['202-555-1212'] })),
        main: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['202-555-1212'] })),
        mental_health_clinic: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['202-555-1212'] }),
        ),
        patient_advocate: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['202-555-1212'] }),
        ),
        pharmacy: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['202-555-1212'] })),
      }),
    ),
  ),
  v.metadata({ ref: 'Phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PatientSatisfactionSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          primary_care_routine: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
            ),
            v.metadata({ examples: [0.85] }),
          ),
          primary_care_urgent: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
            ),
            v.metadata({ examples: [0.85] }),
          ),
          specialty_care_routine: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
            ),
            v.metadata({ examples: [0.85] }),
          ),
          specialty_care_urgent: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description(
              '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
            ),
            v.metadata({ examples: [0.85] }),
          ),
        }),
      ),
    ),
    v.description('Veteran-reported satisfaction scores for health care services'),
  ),
  v.metadata({ ref: 'PatientSatisfaction' }),
)

export type PatientSatisfaction = v.InferOutput<typeof PatientSatisfactionSchema>

export const SatisfactionSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        effective_date: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.metadata({ examples: ['2018-01-01'] }),
        ),
        health: PatientSatisfactionSchema,
      }),
    ),
  ),
  v.metadata({ ref: 'Satisfaction' }),
)

export type Satisfaction = v.InferOutput<typeof SatisfactionSchema>

export const ServicesSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        benefits: v.nullable(
          v.array(
            v.nullable(
              v.picklist([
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
        health: v.nullable(
          v.array(
            v.nullable(
              v.picklist([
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
        last_updated: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.metadata({ examples: ['2018-01-01'] }),
        ),
        other: v.nullable(v.array(v.nullable(v.literal('OnlineScheduling')))),
      }),
    ),
  ),
  v.metadata({ ref: 'Services' }),
)

export type Services = v.InferOutput<typeof ServicesSchema>

export const PatientWaitTimeSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        established: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        new: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        service: v.picklist([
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
    ),
    v.description(
      'Expected wait times for new and established patients for a given health care service',
    ),
  ),
  v.metadata({ ref: 'PatientWaitTime' }),
)

export type PatientWaitTime = v.InferOutput<typeof PatientWaitTimeSchema>

export const WaitTimesSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          effective_date: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2018-01-01'] }),
          ),
          health: v.nullable(v.array(PatientWaitTimeSchema)),
        }),
      ),
    ),
    v.metadata({ examples: [10] }),
  ),
  v.metadata({ ref: 'WaitTimes' }),
)

export type WaitTimes = v.InferOutput<typeof WaitTimesSchema>

export const FacilityAttributesSchema = v.pipe(
  v.nullable(
    v.object({
      active_status: v.optional(
        v.pipe(
          v.nullable(v.picklist(['A', 'T'])),
          v.description('This field is deprecated and replaced with "operating_status".'),
        ),
      ),
      address: v.optional(AddressesSchema),
      classification: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['VA Medical Center (VAMC)'] })),
      ),
      detailed_services: v.optional(v.nullable(v.array(DetailedServiceSchema))),
      facility_type: v.pipe(
        v.picklist(['va_benefits_facility', 'va_cemetery', 'va_health_facility', 'vet_center']),
        v.metadata({ examples: ['va_health_facility'] }),
      ),
      hours: v.optional(HoursSchema),
      lat: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Facility latitude'),
        v.metadata({ examples: [38.9311137] }),
      ),
      long: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Facility longitude'),
        v.metadata({ examples: [-77.0109110499999] }),
      ),
      mobile: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
      name: v.pipe(v.string(), v.metadata({ examples: ['Washington VA Medical Center'] })),
      operating_status: OperatingStatusSchema,
      operational_hours_special_instructions: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.metadata({
            examples: ['Normal business hours are Monday through Friday, 8:00 a.m. to 4:30 p.m.'],
          }),
        ),
      ),
      phone: v.optional(PhoneSchema),
      satisfaction: v.optional(SatisfactionSchema),
      services: v.optional(ServicesSchema),
      time_zone: v.optional(
        v.pipe(
          v.string(),
          v.description('Facility time zone'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
      ),
      visn: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['20'] }))),
      wait_times: v.optional(WaitTimesSchema),
      website: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['http://www.washingtondc.va.gov'] }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FacilityAttributes' }),
)

export type FacilityAttributes = v.InferOutput<typeof FacilityAttributesSchema>

export const FacilitySchema = v.pipe(
  v.pipe(
    v.object({
      attributes: FacilityAttributesSchema,
      id: v.pipe(v.string(), v.metadata({ examples: ['vha_688'] })),
      type: v.literal('va_facilities'),
    }),
    v.description('JSON API-compliant object describing a VA facility'),
  ),
  v.metadata({ ref: 'Facility' }),
)

export type Facility = v.InferOutput<typeof FacilitySchema>

export const PageLinksSchema = v.pipe(
  v.object({
    first: v.optional(v.nullable(v.string())),
    last: v.optional(v.nullable(v.string())),
    next: v.optional(v.nullable(v.string())),
    prev: v.optional(v.nullable(v.string())),
    related: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('/services/va_facilities/v0/facilities?id=vha_688'),
      ),
    ),
    self: v.string(),
  }),
  v.metadata({ ref: 'PageLinks' }),
)

export type PageLinks = v.InferOutput<typeof PageLinksSchema>

export const FacilitiesResponseSchema = v.pipe(
  v.object({
    data: v.optional(v.array(FacilitySchema)),
    links: PageLinksSchema,
    meta: FacilitiesMetadataSchema,
  }),
  v.metadata({ ref: 'FacilitiesResponse' }),
)

export type FacilitiesResponse = v.InferOutput<typeof FacilitiesResponseSchema>

export const FacilityReadResponseSchema = v.pipe(
  v.object({ data: FacilitySchema }),
  v.metadata({ ref: 'FacilityReadResponse' }),
)

export type FacilityReadResponse = v.InferOutput<typeof FacilityReadResponseSchema>

export const GenericErrorSchema = v.pipe(
  v.pipe(
    v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Detailed Error Message'] })) }),
    v.description(
      'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
    ),
  ),
  v.metadata({ ref: 'GenericError' }),
)

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const GeometrySchema = v.pipe(
  v.nullable(
    v.object({
      coordinates: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(v.nullable(v.number())), v.length(2))),
          v.metadata({ examples: [[-77.0367761, 38.9004181]] }),
        ),
      ),
      type: v.pipe(v.literal('Point'), v.metadata({ examples: ['Point'] })),
    }),
  ),
  v.metadata({ ref: 'Geometry' }),
)

export type Geometry = v.InferOutput<typeof GeometrySchema>

export const PropertiesSchema = v.pipe(
  v.object({
    active_status: v.optional(v.nullable(v.picklist(['A', 'T']))),
    address: v.optional(AddressesSchema),
    classification: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['VA Medical Center (VAMC)'] })),
    ),
    detailed_services: v.optional(v.nullable(v.array(DetailedServiceSchema))),
    facility_type: v.picklist([
      'va_benefits_facility',
      'va_cemetery',
      'va_health_facility',
      'vet_center',
    ]),
    hours: v.optional(HoursSchema),
    id: v.pipe(v.string(), v.metadata({ examples: ['vha_688'] })),
    mobile: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Washington VA Medical Center'] })),
    ),
    operating_status: OperatingStatusSchema,
    operational_hours_special_instructions: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['Administrative hours are Monday-Friday 8:00 a.m. to 4:30 p.m.'] }),
      ),
    ),
    phone: v.optional(PhoneSchema),
    satisfaction: v.optional(SatisfactionSchema),
    services: v.optional(ServicesSchema),
    time_zone: v.optional(
      v.pipe(
        v.string(),
        v.description('Facility time zone'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    ),
    visn: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['20'] }))),
    wait_times: v.optional(WaitTimesSchema),
    website: v.optional(
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['http://www.washingtondc.va.gov'] })),
    ),
  }),
  v.metadata({ ref: 'Properties' }),
)

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const GeoFacilitySchema = v.pipe(
  v.pipe(
    v.object({
      geometry: GeometrySchema,
      properties: PropertiesSchema,
      type: v.pipe(v.literal('Feature'), v.metadata({ examples: ['Feature'] })),
    }),
    v.description('GeoJSON-complaint Feature object describing a VA Facility'),
  ),
  v.metadata({ ref: 'GeoFacility' }),
)

export type GeoFacility = v.InferOutput<typeof GeoFacilitySchema>

export const GeoFacilitiesResponseSchema = v.pipe(
  v.object({
    features: v.optional(v.array(GeoFacilitySchema)),
    type: v.literal('FeatureCollection'),
  }),
  v.metadata({ ref: 'GeoFacilitiesResponse' }),
)

export type GeoFacilitiesResponse = v.InferOutput<typeof GeoFacilitiesResponseSchema>

export const GeoFacilityReadResponseSchema = v.pipe(
  v.object({ geometry: GeometrySchema, properties: PropertiesSchema, type: v.literal('Feature') }),
  v.metadata({ ref: 'GeoFacilityReadResponse' }),
)

export type GeoFacilityReadResponse = v.InferOutput<typeof GeoFacilityReadResponseSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          band_version: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['APR2021'] })),
        }),
      ),
    ),
    v.description('JSON API-compliant object containing metadata about this response'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const NearbyAttributesSchema = v.pipe(
  v.nullable(
    v.object({
      max_time: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [20] }),
      ),
      min_time: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NearbyAttributes' }),
)

export type NearbyAttributes = v.InferOutput<typeof NearbyAttributesSchema>

export const NearbySchema = v.pipe(
  v.pipe(
    v.nullable(
      v.object({
        attributes: NearbyAttributesSchema,
        id: v.pipe(v.string(), v.metadata({ examples: ['vha_688'] })),
        type: v.pipe(v.literal('NearbyFacility'), v.metadata({ examples: ['va_health_facility'] })),
      }),
    ),
    v.description('JSON API-compliant object describing a nearby VA facility'),
  ),
  v.metadata({ ref: 'Nearby' }),
)

export type Nearby = v.InferOutput<typeof NearbySchema>

export const NearbyResponseSchema = v.pipe(
  v.object({ data: v.array(NearbySchema), meta: v.optional(MetaSchema) }),
  v.metadata({ ref: 'NearbyResponse' }),
)

export type NearbyResponse = v.InferOutput<typeof NearbyResponseSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
