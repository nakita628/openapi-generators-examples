import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Union([
  Type.Object(
    {
      address_1: Type.Optional(
        Type.Union([Type.String({ examples: ['50 Irving Street, Northwest'] }), Type.Null()]),
      ),
      address_2: Type.Optional(Type.Union([Type.String({ examples: ['Bldg 2'] }), Type.Null()])),
      address_3: Type.Optional(Type.Union([Type.String({ examples: ['Suite 7'] }), Type.Null()])),
      city: Type.Optional(Type.Union([Type.String({ examples: ['Washington'] }), Type.Null()])),
      state: Type.Optional(Type.Union([Type.String({ examples: ['DC'] }), Type.Null()])),
      zip: Type.Optional(Type.Union([Type.String({ examples: ['20422-0001'] }), Type.Null()])),
    },
    { ref: 'Address' },
  ),
  Type.Null(),
])

export type Address = Static<typeof AddressSchema>

export const AddressesSchema = Type.Union([
  Type.Object(
    { mailing: Type.Optional(AddressSchema), physical: Type.Optional(AddressSchema) },
    { ref: 'Addresses' },
  ),
  Type.Null(),
])

export type Addresses = Static<typeof AddressesSchema>

export const ErrorMessageSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ examples: ['103'] })),
    detail: Type.Optional(Type.String({ examples: ['Detailed error message'] })),
    status: Type.Optional(Type.String({ examples: ['400'] })),
    title: Type.Optional(Type.String({ examples: ['Error title'] })),
  },
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ApiErrorSchema = Type.Object(
  { errors: Type.Array(ErrorMessageSchema) },
  { ref: 'ApiError', description: 'API invocation or processing error' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const AppointmentPhoneNumberSchema = Type.Union([
  Type.Object(
    {
      extension: Type.Optional(Type.Union([Type.String({ examples: ['71234'] }), Type.Null()])),
      label: Type.Optional(Type.Union([Type.String({ examples: ['Main phone'] }), Type.Null()])),
      number: Type.Optional(Type.Union([Type.String({ examples: ['937-268-6511'] }), Type.Null()])),
      type: Type.Optional(Type.Union([Type.String({ examples: ['tel'] }), Type.Null()])),
    },
    {
      ref: 'AppointmentPhoneNumber',
      description: 'Phone number information for scheduling an appointment.',
    },
  ),
  Type.Null(),
])

export type AppointmentPhoneNumber = Static<typeof AppointmentPhoneNumberSchema>

export const DetailedServiceEmailContactSchema = Type.Union([
  Type.Object(
    {
      email_address: Type.Optional(
        Type.Union([Type.String({ examples: ['georgea@va.gov'] }), Type.Null()]),
      ),
      email_label: Type.Optional(
        Type.Union([Type.String({ examples: ['George Anderson'] }), Type.Null()]),
      ),
    },
    { ref: 'DetailedServiceEmailContact', description: 'Email contact information.' },
  ),
  Type.Null(),
])

export type DetailedServiceEmailContact = Static<typeof DetailedServiceEmailContactSchema>

export const DetailedServiceHoursSchema = Type.Union([
  Type.Object(
    {
      Friday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      Monday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      Saturday: Type.Optional(Type.Union([Type.String({ examples: ['Closed'] }), Type.Null()])),
      Sunday: Type.Optional(Type.Union([Type.String({ examples: ['Closed'] }), Type.Null()])),
      Thursday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      Tuesday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      Wednesday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
    },
    {
      ref: 'DetailedServiceHours',
      description:
        'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    },
  ),
  Type.Null(),
])

export type DetailedServiceHours = Static<typeof DetailedServiceHoursSchema>

export const DetailedServiceAddressSchema = Type.Union([
  Type.Object(
    {
      address_line1: Type.Optional(
        Type.Union([Type.String({ examples: ['50 Irving Street, Northwest'] }), Type.Null()]),
      ),
      address_line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      building_name_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Building name and/or number of service.',
            examples: ['Baxter Building'],
          }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(Type.Union([Type.String({ examples: ['Washington'] }), Type.Null()])),
      clinic_name: Type.Optional(
        Type.Union([
          Type.String({ description: 'Clinic name for service.', examples: ['Baxter Clinic'] }),
          Type.Null(),
        ]),
      ),
      country_code: Type.Optional(Type.Union([Type.String({ examples: ['US'] }), Type.Null()])),
      state: Type.Optional(Type.Union([Type.String({ examples: ['DC'] }), Type.Null()])),
      wing_floor_or_room_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Wing, floor, or room number of service.',
            examples: ['Wing East'],
          }),
          Type.Null(),
        ]),
      ),
      zip_code: Type.Optional(Type.Union([Type.String({ examples: ['20422-0001'] }), Type.Null()])),
    },
    { ref: 'DetailedServiceAddress', description: 'Service location address.' },
  ),
  Type.Null(),
])

export type DetailedServiceAddress = Static<typeof DetailedServiceAddressSchema>

export const DetailedServiceLocationSchema = Type.Union([
  Type.Object(
    {
      additional_hours_info: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Additional information related to service location hours.',
            examples: ['Location hours times may vary depending on staff availability'],
          }),
          Type.Null(),
        ]),
      ),
      appointment_phones: Type.Optional(
        Type.Union([
          Type.Array(AppointmentPhoneNumberSchema, {
            description: 'List of appointment phone information.',
          }),
          Type.Null(),
        ]),
      ),
      email_contacts: Type.Optional(
        Type.Union([
          Type.Array(DetailedServiceEmailContactSchema, {
            description: 'List of email contact information.',
          }),
          Type.Null(),
        ]),
      ),
      facility_service_hours: Type.Optional(DetailedServiceHoursSchema),
      service_location_address: Type.Optional(DetailedServiceAddressSchema),
    },
    { ref: 'DetailedServiceLocation', description: 'Details for a location offering a service.' },
  ),
  Type.Null(),
])

export type DetailedServiceLocation = Static<typeof DetailedServiceLocationSchema>

export const DetailedServiceSchema = Type.Union([
  Type.Object(
    {
      appointment_leadin: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Additional appointment information. May contain html / string formatting characters.',
            examples: [
              "Your VA health care team will contact you if you???re eligible to get a vaccine during this time. As the supply of vaccine increases, we'll work with our care teams to let Veterans know their options.",
            ],
          }),
          Type.Null(),
        ]),
      ),
      appointment_phones: Type.Optional(
        Type.Union([
          Type.Array(AppointmentPhoneNumberSchema, {
            description:
              'List of phone numbers related to scheduling appointments for this service.',
          }),
          Type.Null(),
        ]),
      ),
      description_facility: Type.Optional(
        Type.Union([
          Type.String({ description: 'Deprecated until further notice.', examples: ['null'] }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({ description: 'Service name.', examples: ['COVID-19 vaccines'] }),
          Type.Null(),
        ]),
      ),
      online_scheduling_available: Type.Optional(
        Type.Union([
          Type.String({
            description: 'String detailing online scheduling availability.',
            examples: ['True'],
          }),
          Type.Null(),
        ]),
      ),
      path: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "URL to a page with additional details for this service within the associated facility's health care system.",
            examples: ['https://www.boston.va.gov/services/covid-19-vaccines.asp'],
          }),
          Type.Null(),
        ]),
      ),
      referral_required: Type.Optional(
        Type.Union([
          Type.String({
            description: 'String detailing if referrals are required for the service.',
            examples: ['False'],
          }),
          Type.Null(),
        ]),
      ),
      service_locations: Type.Optional(
        Type.Union([
          Type.Array(DetailedServiceLocationSchema, { description: 'List of service locations.' }),
          Type.Null(),
        ]),
      ),
      walk_ins_accepted: Type.Optional(
        Type.Union([
          Type.String({
            description: 'String detailing if walk-ins are accepted for the service.',
            examples: ['True'],
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'DetailedService', description: 'Detailed information of a facility service.' },
  ),
  Type.Null(),
])

export type DetailedService = Static<typeof DetailedServiceSchema>

export const DistanceSchema = Type.Object(
  { distance: Type.Number(), id: Type.String() },
  { ref: 'Distance' },
)

export type Distance = Static<typeof DistanceSchema>

export const FacilitiesIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.String({ examples: ['["vha_688"]'] }), { examples: [['vha_688']] }),
    ),
  },
  { ref: 'FacilitiesIdsResponse' },
)

export type FacilitiesIdsResponse = Static<typeof FacilitiesIdsResponseSchema>

export const PaginationSchema = Type.Object(
  {
    current_page: Type.Integer({ examples: [1] }),
    per_page: Type.Integer({ examples: [10] }),
    total_entries: Type.Integer({ examples: [2162] }),
    total_pages: Type.Integer({ examples: [217] }),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const FacilitiesMetadataSchema = Type.Object(
  { distances: Type.Array(DistanceSchema), pagination: PaginationSchema },
  { ref: 'FacilitiesMetadata' },
)

export type FacilitiesMetadata = Static<typeof FacilitiesMetadataSchema>

export const HoursSchema = Type.Union([
  Type.Object(
    {
      friday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      monday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      saturday: Type.Optional(Type.Union([Type.String({ examples: ['Closed'] }), Type.Null()])),
      sunday: Type.Optional(Type.Union([Type.String({ examples: ['Closed'] }), Type.Null()])),
      thursday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      tuesday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
      wednesday: Type.Optional(Type.Union([Type.String({ examples: ['9AM-5PM'] }), Type.Null()])),
    },
    {
      ref: 'Hours',
      description:
        'Standard hours of operation. Currently formatted as descriptive text suitable for display, with no guarantee of a standard parseable format. Hours of operation may vary due to holidays or other events.',
    },
  ),
  Type.Null(),
])

export type Hours = Static<typeof HoursSchema>

export const OperatingStatusSchema = Type.Union([
  Type.Object(
    {
      additional_info: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 0,
            maxLength: 300,
            description:
              'Details of facility notices for visitors, such as messages about parking lot closures or floor visitation information.',
          }),
          Type.Null(),
        ]),
      ),
      code: Type.Union([
        Type.Union(
          [
            Type.Literal('NORMAL'),
            Type.Literal('NOTICE'),
            Type.Literal('LIMITED'),
            Type.Literal('CLOSED'),
          ],
          {
            description:
              'Status codes indicate normal hours/services, limited hours/services, closed operations, or published facility notices for visitors.',
            examples: ['NORMAL'],
          },
        ),
        Type.Null(),
      ]),
    },
    {
      ref: 'OperatingStatus',
      description:
        'Current status of facility operations. The overall status of the facility, which can be: Normal Hours and Services, Facility Notice, Limited Hours and/or Services, or Closed. This field replaces active_status.',
      examples: ['NORMAL'],
    },
  ),
  Type.Null(),
])

export type OperatingStatus = Static<typeof OperatingStatusSchema>

export const PhoneSchema = Type.Union([
  Type.Object(
    {
      after_hours: Type.Optional(
        Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()]),
      ),
      enrollment_coordinator: Type.Optional(
        Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()]),
      ),
      fax: Type.Optional(Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()])),
      main: Type.Optional(Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()])),
      mental_health_clinic: Type.Optional(
        Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()]),
      ),
      patient_advocate: Type.Optional(
        Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()]),
      ),
      pharmacy: Type.Optional(
        Type.Union([Type.String({ examples: ['202-555-1212'] }), Type.Null()]),
      ),
    },
    { ref: 'Phone' },
  ),
  Type.Null(),
])

export type Phone = Static<typeof PhoneSchema>

export const PatientSatisfactionSchema = Type.Union([
  Type.Object(
    {
      primary_care_routine: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              '% of Veterans who say they usually or always get an appointment when they need it at a primary care location.',
            examples: [0.85],
          }),
          Type.Null(),
        ]),
      ),
      primary_care_urgent: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              '% of Veterans who say they usually or always get an appointment when they need care right away at a primary care location.',
            examples: [0.85],
          }),
          Type.Null(),
        ]),
      ),
      specialty_care_routine: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              '% of Veterans who say they usually or always get an appointment when they need it at a specialty location.',
            examples: [0.85],
          }),
          Type.Null(),
        ]),
      ),
      specialty_care_urgent: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              '% of Veterans who say they usually or always get an appointment when they need care right away at a specialty location.',
            examples: [0.85],
          }),
          Type.Null(),
        ]),
      ),
    },
    {
      ref: 'PatientSatisfaction',
      description: 'Veteran-reported satisfaction scores for health care services',
    },
  ),
  Type.Null(),
])

export type PatientSatisfaction = Static<typeof PatientSatisfactionSchema>

export const SatisfactionSchema = Type.Union([
  Type.Object(
    {
      effective_date: Type.Optional(
        Type.Union([Type.String({ format: 'date', examples: ['2018-01-01'] }), Type.Null()]),
      ),
      health: Type.Optional(PatientSatisfactionSchema),
    },
    { ref: 'Satisfaction' },
  ),
  Type.Null(),
])

export type Satisfaction = Static<typeof SatisfactionSchema>

export const ServicesSchema = Type.Union([
  Type.Object(
    {
      benefits: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Union([
              Type.Union([
                Type.Literal('ApplyingForBenefits'),
                Type.Literal('BurialClaimAssistance'),
                Type.Literal('DisabilityClaimAssistance'),
                Type.Literal('eBenefitsRegistrationAssistance'),
                Type.Literal('EducationAndCareerCounseling'),
                Type.Literal('EducationClaimAssistance'),
                Type.Literal('FamilyMemberClaimAssistance'),
                Type.Literal('HomelessAssistance'),
                Type.Literal('InsuranceClaimAssistanceAndFinancialCounseling'),
                Type.Literal('IntegratedDisabilityEvaluationSystemAssistance'),
                Type.Literal('Pensions'),
                Type.Literal('PreDischargeClaimAssistance'),
                Type.Literal('TransitionAssistance'),
                Type.Literal('UpdatingDirectDepositInformation'),
                Type.Literal('VAHomeLoanAssistance'),
                Type.Literal('VocationalRehabilitationAndEmploymentAssistance'),
              ]),
              Type.Null(),
            ]),
          ),
          Type.Null(),
        ]),
      ),
      health: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Union([
              Type.Union([
                Type.Literal('Audiology'),
                Type.Literal('Cardiology'),
                Type.Literal('CaregiverSupport'),
                Type.Literal('Covid19Vaccine'),
                Type.Literal('DentalServices'),
                Type.Literal('Dermatology'),
                Type.Literal('EmergencyCare'),
                Type.Literal('Gastroenterology'),
                Type.Literal('Gynecology'),
                Type.Literal('MentalHealthCare'),
                Type.Literal('Ophthalmology'),
                Type.Literal('Optometry'),
                Type.Literal('Orthopedics'),
                Type.Literal('Nutrition'),
                Type.Literal('Podiatry'),
                Type.Literal('PrimaryCare'),
                Type.Literal('SpecialtyCare'),
                Type.Literal('UrgentCare'),
                Type.Literal('Urology'),
                Type.Literal('WomensHealth'),
              ]),
              Type.Null(),
            ]),
          ),
          Type.Null(),
        ]),
      ),
      last_updated: Type.Optional(
        Type.Union([Type.String({ format: 'date', examples: ['2018-01-01'] }), Type.Null()]),
      ),
      other: Type.Optional(
        Type.Union([
          Type.Array(Type.Union([Type.Literal('OnlineScheduling'), Type.Null()])),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'Services' },
  ),
  Type.Null(),
])

export type Services = Static<typeof ServicesSchema>

export const PatientWaitTimeSchema = Type.Union([
  Type.Object(
    {
      established: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'Average number of days a patient who has already been to this location has to wait for a non-urgent appointment.',
            examples: [5],
          }),
          Type.Null(),
        ]),
      ),
      new: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              "Average number of days a Veteran who hasn't been to this location has to wait for a non-urgent appointment.",
            examples: [10],
          }),
          Type.Null(),
        ]),
      ),
      service: Type.Union([
        Type.Literal('Audiology'),
        Type.Literal('Cardiology'),
        Type.Literal('CaregiverSupport'),
        Type.Literal('Covid19Vaccine'),
        Type.Literal('DentalServices'),
        Type.Literal('Dermatology'),
        Type.Literal('EmergencyCare'),
        Type.Literal('Gastroenterology'),
        Type.Literal('Gynecology'),
        Type.Literal('MentalHealthCare'),
        Type.Literal('Ophthalmology'),
        Type.Literal('Optometry'),
        Type.Literal('Orthopedics'),
        Type.Literal('Nutrition'),
        Type.Literal('Podiatry'),
        Type.Literal('PrimaryCare'),
        Type.Literal('SpecialtyCare'),
        Type.Literal('UrgentCare'),
        Type.Literal('Urology'),
        Type.Literal('WomensHealth'),
      ]),
    },
    {
      ref: 'PatientWaitTime',
      description:
        'Expected wait times for new and established patients for a given health care service',
    },
  ),
  Type.Null(),
])

export type PatientWaitTime = Static<typeof PatientWaitTimeSchema>

export const WaitTimesSchema = Type.Union([
  Type.Object(
    {
      effective_date: Type.Optional(
        Type.Union([Type.String({ format: 'date', examples: ['2018-01-01'] }), Type.Null()]),
      ),
      health: Type.Optional(Type.Union([Type.Array(PatientWaitTimeSchema), Type.Null()])),
    },
    { ref: 'WaitTimes', examples: [10] },
  ),
  Type.Null(),
])

export type WaitTimes = Static<typeof WaitTimesSchema>

export const FacilityAttributesSchema = Type.Union([
  Type.Object(
    {
      active_status: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('A'), Type.Literal('T')], {
            description: 'This field is deprecated and replaced with "operating_status".',
          }),
          Type.Null(),
        ]),
      ),
      address: Type.Optional(AddressesSchema),
      classification: Type.Optional(
        Type.Union([Type.String({ examples: ['VA Medical Center (VAMC)'] }), Type.Null()]),
      ),
      detailed_services: Type.Optional(
        Type.Union([Type.Array(DetailedServiceSchema), Type.Null()]),
      ),
      facility_type: Type.Union(
        [
          Type.Literal('va_benefits_facility'),
          Type.Literal('va_cemetery'),
          Type.Literal('va_health_facility'),
          Type.Literal('vet_center'),
        ],
        { examples: ['va_health_facility'] },
      ),
      hours: Type.Optional(HoursSchema),
      lat: Type.Number({ description: 'Facility latitude', examples: [38.9311137] }),
      long: Type.Number({ description: 'Facility longitude', examples: [-77.0109110499999] }),
      mobile: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
      name: Type.String({ examples: ['Washington VA Medical Center'] }),
      operating_status: OperatingStatusSchema,
      operational_hours_special_instructions: Type.Optional(
        Type.Union([
          Type.String({
            examples: ['Normal business hours are Monday through Friday, 8:00 a.m. to 4:30 p.m.'],
          }),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(PhoneSchema),
      satisfaction: Type.Optional(SatisfactionSchema),
      services: Type.Optional(ServicesSchema),
      time_zone: Type.Optional(
        Type.String({ description: 'Facility time zone', examples: ['America/New_York'] }),
      ),
      visn: Type.Optional(Type.Union([Type.String({ examples: ['20'] }), Type.Null()])),
      wait_times: Type.Optional(WaitTimesSchema),
      website: Type.Optional(
        Type.Union([Type.String({ examples: ['http://www.washingtondc.va.gov'] }), Type.Null()]),
      ),
    },
    { ref: 'FacilityAttributes' },
  ),
  Type.Null(),
])

export type FacilityAttributes = Static<typeof FacilityAttributesSchema>

export const FacilitySchema = Type.Object(
  {
    attributes: FacilityAttributesSchema,
    id: Type.String({ examples: ['vha_688'] }),
    type: Type.Literal('va_facilities'),
  },
  { ref: 'Facility', description: 'JSON API-compliant object describing a VA facility' },
)

export type Facility = Static<typeof FacilitySchema>

export const PageLinksSchema = Type.Object(
  {
    first: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    prev: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    related: Type.Optional(
      Type.Union([
        Type.String({ description: '/services/va_facilities/v0/facilities?id=vha_688' }),
        Type.Null(),
      ]),
    ),
    self: Type.String(),
  },
  { ref: 'PageLinks' },
)

export type PageLinks = Static<typeof PageLinksSchema>

export const FacilitiesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(FacilitySchema)),
    links: PageLinksSchema,
    meta: FacilitiesMetadataSchema,
  },
  { ref: 'FacilitiesResponse' },
)

export type FacilitiesResponse = Static<typeof FacilitiesResponseSchema>

export const FacilityReadResponseSchema = Type.Object(
  { data: FacilitySchema },
  { ref: 'FacilityReadResponse' },
)

export type FacilityReadResponse = Static<typeof FacilityReadResponseSchema>

export const GenericErrorSchema = Type.Object(
  { message: Type.String({ examples: ['Detailed Error Message'] }) },
  {
    ref: 'GenericError',
    description:
      'A general error json response for things like Authorization Errors or Bad Requests (ex. invalid parameter values).',
  },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const GeometrySchema = Type.Union([
  Type.Object(
    {
      coordinates: Type.Optional(
        Type.Union([
          Type.Array(Type.Union([Type.Number(), Type.Null()]), {
            minItems: 2,
            maxItems: 2,
            examples: [[-77.0367761, 38.9004181]],
          }),
          Type.Null(),
        ]),
      ),
      type: Type.Literal('Point', { examples: ['Point'] }),
    },
    { ref: 'Geometry' },
  ),
  Type.Null(),
])

export type Geometry = Static<typeof GeometrySchema>

export const PropertiesSchema = Type.Object(
  {
    active_status: Type.Optional(
      Type.Union([Type.Union([Type.Literal('A'), Type.Literal('T')]), Type.Null()]),
    ),
    address: Type.Optional(AddressesSchema),
    classification: Type.Optional(
      Type.Union([Type.String({ examples: ['VA Medical Center (VAMC)'] }), Type.Null()]),
    ),
    detailed_services: Type.Optional(Type.Union([Type.Array(DetailedServiceSchema), Type.Null()])),
    facility_type: Type.Union([
      Type.Literal('va_benefits_facility'),
      Type.Literal('va_cemetery'),
      Type.Literal('va_health_facility'),
      Type.Literal('vet_center'),
    ]),
    hours: Type.Optional(HoursSchema),
    id: Type.String({ examples: ['vha_688'] }),
    mobile: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    name: Type.Optional(
      Type.Union([Type.String({ examples: ['Washington VA Medical Center'] }), Type.Null()]),
    ),
    operating_status: OperatingStatusSchema,
    operational_hours_special_instructions: Type.Optional(
      Type.Union([
        Type.String({
          examples: ['Administrative hours are Monday-Friday 8:00 a.m. to 4:30 p.m.'],
        }),
        Type.Null(),
      ]),
    ),
    phone: Type.Optional(PhoneSchema),
    satisfaction: Type.Optional(SatisfactionSchema),
    services: Type.Optional(ServicesSchema),
    time_zone: Type.Optional(
      Type.String({ description: 'Facility time zone', examples: ['America/New_York'] }),
    ),
    visn: Type.Optional(Type.Union([Type.String({ examples: ['20'] }), Type.Null()])),
    wait_times: Type.Optional(WaitTimesSchema),
    website: Type.Optional(
      Type.Union([Type.String({ examples: ['http://www.washingtondc.va.gov'] }), Type.Null()]),
    ),
  },
  { ref: 'Properties' },
)

export type Properties = Static<typeof PropertiesSchema>

export const GeoFacilitySchema = Type.Object(
  {
    geometry: GeometrySchema,
    properties: PropertiesSchema,
    type: Type.Literal('Feature', { examples: ['Feature'] }),
  },
  { ref: 'GeoFacility', description: 'GeoJSON-complaint Feature object describing a VA Facility' },
)

export type GeoFacility = Static<typeof GeoFacilitySchema>

export const GeoFacilitiesResponseSchema = Type.Object(
  {
    features: Type.Optional(Type.Array(GeoFacilitySchema)),
    type: Type.Literal('FeatureCollection'),
  },
  { ref: 'GeoFacilitiesResponse' },
)

export type GeoFacilitiesResponse = Static<typeof GeoFacilitiesResponseSchema>

export const GeoFacilityReadResponseSchema = Type.Object(
  { geometry: GeometrySchema, properties: PropertiesSchema, type: Type.Literal('Feature') },
  { ref: 'GeoFacilityReadResponse' },
)

export type GeoFacilityReadResponse = Static<typeof GeoFacilityReadResponseSchema>

export const MetaSchema = Type.Union([
  Type.Object(
    {
      band_version: Type.Optional(
        Type.Union([Type.String({ examples: ['APR2021'] }), Type.Null()]),
      ),
    },
    {
      ref: 'Meta',
      description: 'JSON API-compliant object containing metadata about this response',
    },
  ),
  Type.Null(),
])

export type Meta = Static<typeof MetaSchema>

export const NearbyAttributesSchema = Type.Union([
  Type.Object(
    { max_time: Type.Integer({ examples: [20] }), min_time: Type.Integer({ examples: [10] }) },
    { ref: 'NearbyAttributes' },
  ),
  Type.Null(),
])

export type NearbyAttributes = Static<typeof NearbyAttributesSchema>

export const NearbySchema = Type.Union([
  Type.Object(
    {
      attributes: NearbyAttributesSchema,
      id: Type.String({ examples: ['vha_688'] }),
      type: Type.Literal('NearbyFacility', { examples: ['va_health_facility'] }),
    },
    { ref: 'Nearby', description: 'JSON API-compliant object describing a nearby VA facility' },
  ),
  Type.Null(),
])

export type Nearby = Static<typeof NearbySchema>

export const NearbyResponseSchema = Type.Object(
  { data: Type.Array(NearbySchema), meta: Type.Optional(MetaSchema) },
  { ref: 'NearbyResponse' },
)

export type NearbyResponse = Static<typeof NearbyResponseSchema>

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }
