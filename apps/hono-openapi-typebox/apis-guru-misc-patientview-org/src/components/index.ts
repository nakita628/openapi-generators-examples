import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ApiKeySchema = Type.Object(
  {
    expired: Type.Optional(Type.Boolean()),
    expiryDate: Type.Optional(Type.String({ format: 'date-time' })),
    key: Type.Optional(Type.String()),
  },
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const LookupTypeSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('GROUP'),
        Type.Literal('MENU'),
        Type.Literal('ROLE'),
        Type.Literal('CODE_STANDARD'),
        Type.Literal('CODE_TYPE'),
        Type.Literal('FEATURE_TYPE'),
        Type.Literal('RELATIONSHIP_TYPE'),
        Type.Literal('IDENTIFIER'),
        Type.Literal('CONTACT_POINT_TYPE'),
        Type.Literal('STATISTIC_TYPE'),
        Type.Literal('NEWS_TYPE'),
        Type.Literal('GENDER'),
        Type.Literal('IBD_CROHNSLOCATION'),
        Type.Literal('IBD_CROHNSPROXIMALTERMINALILEUM'),
        Type.Literal('IBD_CROHNSPERIANAL'),
        Type.Literal('IBD_CROHNSBEHAVIOUR'),
        Type.Literal('IBD_UCEXTENT'),
        Type.Literal('IBD_EGIMCOMPLICATION'),
        Type.Literal('IBD_SURGERYMAINPROCEDURE'),
        Type.Literal('IBD_SMOKINGSTATUS'),
        Type.Literal('IBD_FAMILYHISTORY'),
        Type.Literal('LINK_TYPE'),
      ]),
    ),
  },
  { ref: 'LookupType' },
)

export type LookupType = Static<typeof LookupTypeSchema>

export const LookupSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    descriptionFriendly: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    lookupType: Type.Optional(LookupTypeSchema),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Lookup' },
)

export type Lookup = Static<typeof LookupSchema>

export const BaseGroupSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    groupType: Type.Optional(LookupSchema),
    id: Type.Optional(Type.Integer()),
    lastImportDate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    parentCodes: Type.Optional(Type.Array(Type.String())),
    shortName: Type.Optional(Type.String()),
    visible: Type.Optional(Type.Boolean()),
    visibleToJoin: Type.Optional(Type.Boolean()),
  },
  { ref: 'BaseGroup' },
)

export type BaseGroup = Static<typeof BaseGroupSchema>

export const CategorySchema = Type.Object(
  {
    friendlyDescription: Type.Optional(Type.String()),
    hidden: Type.Optional(Type.Boolean()),
    icd10Description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    number: Type.Optional(Type.Integer()),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const CodeCategorySchema = Type.Object(
  { category: Type.Optional(CategorySchema), id: Type.Optional(Type.Integer()) },
  { ref: 'CodeCategory' },
)

export type CodeCategory = Static<typeof CodeCategorySchema>

export const ExternalStandardSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'ExternalStandard' },
)

export type ExternalStandard = Static<typeof ExternalStandardSchema>

export const CodeExternalStandardSchema = Type.Object(
  {
    codeString: Type.Optional(Type.String()),
    externalStandard: Type.Optional(ExternalStandardSchema),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'CodeExternalStandard' },
)

export type CodeExternalStandard = Static<typeof CodeExternalStandardSchema>

export const LinkSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    displayOrder: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    link: Type.Optional(Type.String()),
    linkType: Type.Optional(LookupSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Link' },
)

export type Link = Static<typeof LinkSchema>

export const CodeSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    codeCategories: Type.Optional(Type.Array(CodeCategorySchema, { uniqueItems: true })),
    codeType: Type.Optional(LookupSchema),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    displayOrder: Type.Optional(Type.Integer()),
    externalStandards: Type.Optional(Type.Array(CodeExternalStandardSchema, { uniqueItems: true })),
    fullDescription: Type.Optional(Type.String()),
    hideFromPatients: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    links: Type.Optional(Type.Array(LinkSchema, { uniqueItems: true })),
    patientFriendlyName: Type.Optional(Type.String()),
    removedExternally: Type.Optional(Type.Boolean()),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('PATIENTVIEW'), Type.Literal('NHS_CHOICES')]),
    ),
    standardType: Type.Optional(LookupSchema),
  },
  { ref: 'Code' },
)

export type Code = Static<typeof CodeSchema>

export const ContactPointTypeSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lookupType: Type.Optional(LookupTypeSchema),
    value: Type.Optional(
      Type.Union([
        Type.Literal('UNIT_WEB_ADDRESS'),
        Type.Literal('TRUST_WEB_ADDRESS'),
        Type.Literal('PV_ADMIN_NAME'),
        Type.Literal('PV_ADMIN_PHONE'),
        Type.Literal('PV_ADMIN_EMAIL'),
        Type.Literal('UNIT_ENQUIRIES_PHONE'),
        Type.Literal('UNIT_ENQUIRIES_EMAIL'),
        Type.Literal('APPOINTMENT_PHONE'),
        Type.Literal('APPOINTMENT_EMAIL'),
        Type.Literal('OUT_OF_HOURS_INFO'),
      ]),
    ),
  },
  { ref: 'ContactPointType' },
)

export type ContactPointType = Static<typeof ContactPointTypeSchema>

export const ContactPointSchema = Type.Object(
  {
    contactPointType: Type.Optional(ContactPointTypeSchema),
    content: Type.Optional(Type.String()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ContactPoint' },
)

export type ContactPoint = Static<typeof ContactPointSchema>

export const CredentialsSchema = Type.Object(
  {
    apiKey: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'Credentials' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const FeatureSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Feature' },
)

export type Feature = Static<typeof FeatureSchema>

export const GroupFeatureSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    feature: Type.Optional(FeatureSchema),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'GroupFeature' },
)

export type GroupFeature = Static<typeof GroupFeatureSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.String()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    web: Type.Optional(Type.String()),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const GroupSchema = Type.Cyclic(
  {
    GroupSchema: Type.Object({
      address1: Type.Optional(Type.String()),
      address2: Type.Optional(Type.String()),
      address3: Type.Optional(Type.String()),
      childGroups: Type.Optional(Type.Array(Type.Ref('GroupSchema'))),
      code: Type.Optional(Type.String()),
      contactPoints: Type.Optional(Type.Array(ContactPointSchema, { uniqueItems: true })),
      created: Type.Optional(Type.String({ format: 'date-time' })),
      fhirResourceId: Type.Optional(Type.String({ format: 'uuid' })),
      groupFeatures: Type.Optional(Type.Array(GroupFeatureSchema, { uniqueItems: true })),
      groupType: Type.Optional(LookupSchema),
      id: Type.Optional(Type.Integer()),
      lastImportDate: Type.Optional(Type.String({ format: 'date-time' })),
      lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
      links: Type.Optional(Type.Array(LinkSchema, { uniqueItems: true })),
      locations: Type.Optional(Type.Array(LocationSchema, { uniqueItems: true })),
      name: Type.Optional(Type.String()),
      parentGroups: Type.Optional(Type.Array(Type.Ref('GroupSchema'))),
      postcode: Type.Optional(Type.String()),
      sftpUser: Type.Optional(Type.String()),
      shortName: Type.Optional(Type.String()),
      visible: Type.Optional(Type.Boolean()),
      visibleToJoin: Type.Optional(Type.Boolean()),
    }),
  },
  'GroupSchema',
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const FhirObservationSchema = Type.Object(
  {
    applies: Type.Optional(Type.String({ format: 'date-time' })),
    bodySite: Type.Optional(Type.String()),
    comments: Type.Optional(Type.String()),
    comparator: Type.Optional(Type.String()),
    diagram: Type.Optional(Type.String()),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    identifier: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    temporaryUuid: Type.Optional(Type.String()),
    units: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'FhirObservation' },
)

export type FhirObservation = Static<typeof FhirObservationSchema>

export const EntryStringListFhirObservationSchema = Type.Object(
  { key: Type.Optional(Type.Array(FhirObservationSchema)) },
  { ref: 'Entry_string_List_FhirObservation_' },
)

export type EntryStringListFhirObservation = Static<typeof EntryStringListFhirObservationSchema>

export const EntryLongMapStringListFhirObservationSchema = Type.Object(
  { key: Type.Optional(Type.Array(EntryStringListFhirObservationSchema)) },
  { ref: 'Entry_long_Map_string_List_FhirObservation_' },
)

export type EntryLongMapStringListFhirObservation = Static<
  typeof EntryLongMapStringListFhirObservationSchema
>

export const FhirAllergySchema = Type.Object(
  {
    confidenceLevel: Type.Optional(Type.String()),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    identifier: Type.Optional(Type.String()),
    infoSource: Type.Optional(Type.String()),
    reaction: Type.Optional(Type.String()),
    recordedDate: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    substance: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'FhirAllergy' },
)

export type FhirAllergy = Static<typeof FhirAllergySchema>

export const FhirConditionSchema = Type.Object(
  {
    asserter: Type.Optional(Type.String()),
    category: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    fullDescription: Type.Optional(Type.String()),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    identifier: Type.Optional(Type.String()),
    links: Type.Optional(Type.Array(LinkSchema, { uniqueItems: true })),
    notes: Type.Optional(Type.String()),
    severity: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'FhirCondition' },
)

export type FhirCondition = Static<typeof FhirConditionSchema>

export const FhirContactSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    system: Type.Optional(Type.String()),
    use: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'FhirContact' },
)

export type FhirContact = Static<typeof FhirContactSchema>

export const FhirProcedureSchema = Type.Object(
  {
    bodySite: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'FhirProcedure' },
)

export type FhirProcedure = Static<typeof FhirProcedureSchema>

export const FhirEncounterSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    encounterType: Type.Optional(Type.String()),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    identifier: Type.Optional(Type.String()),
    links: Type.Optional(Type.Array(LinkSchema, { uniqueItems: true })),
    observations: Type.Optional(Type.Array(FhirObservationSchema, { uniqueItems: true })),
    procedures: Type.Optional(Type.Array(FhirProcedureSchema, { uniqueItems: true })),
    status: Type.Optional(Type.String()),
  },
  { ref: 'FhirEncounter' },
)

export type FhirEncounter = Static<typeof FhirEncounterSchema>

export const FhirIdentifierSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'FhirIdentifier' },
)

export type FhirIdentifier = Static<typeof FhirIdentifierSchema>

export const FhirObservationPageSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(EntryLongMapStringListFhirObservationSchema)),
    totalElements: Type.Optional(Type.Integer()),
    totalPages: Type.Optional(Type.Integer()),
  },
  { ref: 'FhirObservationPage' },
)

export type FhirObservationPage = Static<typeof FhirObservationPageSchema>

export const FhirPractitionerSchema = Type.Object(
  {
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    address3: Type.Optional(Type.String()),
    address4: Type.Optional(Type.String()),
    allowInviteGp: Type.Optional(Type.Boolean()),
    contacts: Type.Optional(Type.Array(FhirContactSchema)),
    gender: Type.Optional(Type.String()),
    groupCode: Type.Optional(Type.String()),
    identifier: Type.Optional(Type.String()),
    inviteDate: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    postcode: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
  },
  { ref: 'FhirPractitioner' },
)

export type FhirPractitioner = Static<typeof FhirPractitionerSchema>

export const FhirPatientSchema = Type.Object(
  {
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    address3: Type.Optional(Type.String()),
    address4: Type.Optional(Type.String()),
    contacts: Type.Optional(Type.Array(FhirContactSchema)),
    dateOfBirth: Type.Optional(Type.String({ format: 'date-time' })),
    dateOfBirthNoTime: Type.Optional(Type.String()),
    forename: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    group: Type.Optional(GroupSchema),
    groupCode: Type.Optional(Type.String()),
    identifier: Type.Optional(Type.String()),
    identifiers: Type.Optional(Type.Array(FhirIdentifierSchema)),
    postcode: Type.Optional(Type.String()),
    practitioners: Type.Optional(Type.Array(FhirPractitionerSchema)),
    surname: Type.Optional(Type.String()),
  },
  { ref: 'FhirPatient' },
)

export type FhirPatient = Static<typeof FhirPatientSchema>

export const RoleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(
      Type.Union([
        Type.Literal('PATIENT'),
        Type.Literal('UNIT_ADMIN'),
        Type.Literal('STAFF_ADMIN'),
        Type.Literal('DISEASE_GROUP_ADMIN'),
        Type.Literal('SPECIALTY_ADMIN'),
        Type.Literal('GLOBAL_ADMIN'),
        Type.Literal('GP_ADMIN'),
        Type.Literal('MEMBER'),
        Type.Literal('PUBLIC'),
        Type.Literal('UNIT_ADMIN_API'),
        Type.Literal('IMPORTER'),
      ]),
    ),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const GroupRoleSchema = Type.Object(
  {
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    role: Type.Optional(RoleSchema),
  },
  { ref: 'GroupRole' },
)

export type GroupRole = Static<typeof GroupRoleSchema>

export const ObservationHeadingGroupSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
    panel: Type.Optional(Type.Integer()),
    panelOrder: Type.Optional(Type.Integer()),
  },
  { ref: 'ObservationHeadingGroup' },
)

export type ObservationHeadingGroup = Static<typeof ObservationHeadingGroupSchema>

export const ObservationHeadingSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    decimalPlaces: Type.Optional(Type.Integer()),
    defaultPanel: Type.Optional(Type.Integer()),
    defaultPanelOrder: Type.Optional(Type.Integer()),
    heading: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    infoLink: Type.Optional(Type.String()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    maxGraph: Type.Optional(Type.Number()),
    minGraph: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    normalRange: Type.Optional(Type.String()),
    observationHeadingGroups: Type.Optional(
      Type.Array(ObservationHeadingGroupSchema, { uniqueItems: true }),
    ),
    units: Type.Optional(Type.String()),
  },
  { ref: 'ObservationHeading' },
)

export type ObservationHeading = Static<typeof ObservationHeadingSchema>

export const PatientSchema = Type.Object(
  {
    diagnosisCodes: Type.Optional(Type.Array(CodeSchema)),
    fhirAllergies: Type.Optional(Type.Array(FhirAllergySchema)),
    fhirConditions: Type.Optional(Type.Array(FhirConditionSchema)),
    fhirEncounters: Type.Optional(Type.Array(FhirEncounterSchema)),
    fhirObservations: Type.Optional(Type.Array(FhirObservationSchema)),
    fhirPatient: Type.Optional(FhirPatientSchema),
    fhirPractitioners: Type.Optional(Type.Array(FhirPractitionerSchema)),
    group: Type.Optional(GroupSchema),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'Patient' },
)

export type Patient = Static<typeof PatientSchema>

export const PatientManagementSchema = Type.Object(
  {
    condition: Type.Optional(FhirConditionSchema),
    encounters: Type.Optional(Type.Array(FhirEncounterSchema)),
    groupCode: Type.Optional(Type.String()),
    identifier: Type.Optional(Type.String()),
    observations: Type.Optional(Type.Array(FhirObservationSchema)),
    patient: Type.Optional(FhirPatientSchema),
    practitioners: Type.Optional(Type.Array(FhirPractitionerSchema)),
  },
  { ref: 'PatientManagement' },
)

export type PatientManagement = Static<typeof PatientManagementSchema>

export const RouteSchema = Type.Object(
  {
    controller: Type.Optional(Type.String()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    displayOrder: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    lookup: Type.Optional(LookupSchema),
    templateUrl: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Route' },
)

export type Route = Static<typeof RouteSchema>

export const UUIDSchema = Type.Any({ ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const UserFeatureSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    feature: Type.Optional(FeatureSchema),
    id: Type.Optional(Type.Integer()),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    optInDate: Type.Optional(Type.String({ format: 'date-time' })),
    optInHidden: Type.Optional(Type.Boolean()),
    optInStatus: Type.Optional(Type.Boolean()),
    optOutHidden: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserFeature' },
)

export type UserFeature = Static<typeof UserFeatureSchema>

export const UserSchema = Type.Object(
  {
    apiKey: Type.Optional(ApiKeySchema),
    canSwitchUser: Type.Optional(Type.Boolean()),
    changePassword: Type.Optional(Type.Boolean()),
    contactNumber: Type.Optional(Type.String()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    currentLogin: Type.Optional(Type.String({ format: 'date-time' })),
    currentLoginIpAddress: Type.Optional(Type.String()),
    dateOfBirth: Type.Optional(Type.String({ format: 'date-time' })),
    deleted: Type.Optional(Type.Boolean()),
    dummy: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String()),
    emailVerified: Type.Optional(Type.Boolean()),
    forename: Type.Optional(Type.String()),
    groupRoles: Type.Optional(Type.Array(GroupRoleSchema, { uniqueItems: true })),
    hideSecretWordNotification: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    identifiers: Type.Optional(Type.Array(Type.Object({}), { uniqueItems: true })),
    lastLogin: Type.Optional(Type.String({ format: 'date-time' })),
    lastLoginIpAddress: Type.Optional(Type.String()),
    latestDataReceivedBy: Type.Optional(BaseGroupSchema),
    latestDataReceivedDate: Type.Optional(Type.String({ format: 'date-time' })),
    locked: Type.Optional(Type.Boolean()),
    picture: Type.Optional(Type.String()),
    roleDescription: Type.Optional(Type.String()),
    secretWordIsSet: Type.Optional(Type.Boolean()),
    surname: Type.Optional(Type.String()),
    userFeatures: Type.Optional(Type.Array(UserFeatureSchema, { uniqueItems: true })),
    username: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserTokenSchema = Type.Object(
  {
    auditActions: Type.Optional(Type.Array(Type.String())),
    checkSecretWord: Type.Optional(Type.Boolean()),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    expiration: Type.Optional(Type.String({ format: 'date-time' })),
    externalStandards: Type.Optional(Type.Array(ExternalStandardSchema)),
    groupFeatures: Type.Optional(Type.Array(FeatureSchema)),
    groupMessagingEnabled: Type.Optional(Type.Boolean()),
    mustSetSecretWord: Type.Optional(Type.Boolean()),
    patientFeatures: Type.Optional(Type.Array(FeatureSchema)),
    patientMessagingFeatureTypes: Type.Optional(Type.Array(Type.String())),
    patientRoles: Type.Optional(Type.Array(RoleSchema)),
    routes: Type.Optional(Type.Array(RouteSchema, { uniqueItems: true })),
    secretWord: Type.Optional(Type.String()),
    secretWordChoices: Type.Optional(Type.Object({})),
    secretWordIndexes: Type.Optional(Type.Array(Type.String())),
    secretWordSalt: Type.Optional(Type.String()),
    secretWordToken: Type.Optional(Type.String()),
    securityRoles: Type.Optional(Type.Array(RoleSchema)),
    shouldEnterCondition: Type.Optional(Type.Boolean()),
    staffFeatures: Type.Optional(Type.Array(FeatureSchema)),
    staffRoles: Type.Optional(Type.Array(RoleSchema)),
    token: Type.Optional(Type.String()),
    user: Type.Optional(UserSchema),
    userFeatures: Type.Optional(Type.Array(FeatureSchema)),
    userGroups: Type.Optional(Type.Array(BaseGroupSchema)),
  },
  { ref: 'UserToken' },
)

export type UserToken = Static<typeof UserTokenSchema>

export const PatientManagementRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PatientManagementSchema)) },
  },
  description: 'patientManagement',
}
