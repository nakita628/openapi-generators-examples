import { t } from 'elysia'

export const ApiKeySchema = t.Object({
  expired: t.Optional(t.Boolean()),
  expiryDate: t.Optional(t.Date()),
  key: t.Optional(t.String()),
})

export const LookupTypeSchema = t.Object({
  created: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  type: t.Optional(
    t.UnionEnum(
      [
        'GROUP',
        'MENU',
        'ROLE',
        'CODE_STANDARD',
        'CODE_TYPE',
        'FEATURE_TYPE',
        'RELATIONSHIP_TYPE',
        'IDENTIFIER',
        'CONTACT_POINT_TYPE',
        'STATISTIC_TYPE',
        'NEWS_TYPE',
        'GENDER',
        'IBD_CROHNSLOCATION',
        'IBD_CROHNSPROXIMALTERMINALILEUM',
        'IBD_CROHNSPERIANAL',
        'IBD_CROHNSBEHAVIOUR',
        'IBD_UCEXTENT',
        'IBD_EGIMCOMPLICATION',
        'IBD_SURGERYMAINPROCEDURE',
        'IBD_SMOKINGSTATUS',
        'IBD_FAMILYHISTORY',
        'LINK_TYPE',
      ],
      { default: undefined },
    ),
  ),
})

export const LookupSchema = t.Object({
  created: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  descriptionFriendly: t.Optional(t.String()),
  displayOrder: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  lookupType: t.Optional(LookupTypeSchema),
  value: t.Optional(t.String()),
})

export const BaseGroupSchema = t.Object({
  code: t.Optional(t.String()),
  groupType: t.Optional(LookupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastImportDate: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  parentCodes: t.Optional(t.Array(t.String())),
  shortName: t.Optional(t.String()),
  visible: t.Optional(t.Boolean()),
  visibleToJoin: t.Optional(t.Boolean()),
})

export const CategorySchema = t.Object({
  friendlyDescription: t.Optional(t.String()),
  hidden: t.Optional(t.Boolean()),
  icd10Description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CodeCategorySchema = t.Object({
  category: t.Optional(CategorySchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ExternalStandardSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const CodeExternalStandardSchema = t.Object({
  codeString: t.Optional(t.String()),
  externalStandard: t.Optional(ExternalStandardSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LinkSchema = t.Object({
  created: t.Optional(t.Date()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  link: t.Optional(t.String()),
  linkType: t.Optional(LookupSchema),
  name: t.Optional(t.String()),
})

export const CodeSchema = t.Object({
  code: t.Optional(t.String()),
  codeCategories: t.Optional(t.Array(CodeCategorySchema, { uniqueItems: true })),
  codeType: t.Optional(LookupSchema),
  created: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  externalStandards: t.Optional(t.Array(CodeExternalStandardSchema, { uniqueItems: true })),
  fullDescription: t.Optional(t.String()),
  hideFromPatients: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  links: t.Optional(t.Array(LinkSchema, { uniqueItems: true })),
  patientFriendlyName: t.Optional(t.String()),
  removedExternally: t.Optional(t.Boolean()),
  sourceType: t.Optional(t.UnionEnum(['PATIENTVIEW', 'NHS_CHOICES'], { default: undefined })),
  standardType: t.Optional(LookupSchema),
})

export const ContactPointTypeSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lookupType: t.Optional(LookupTypeSchema),
  value: t.Optional(
    t.UnionEnum(
      [
        'UNIT_WEB_ADDRESS',
        'TRUST_WEB_ADDRESS',
        'PV_ADMIN_NAME',
        'PV_ADMIN_PHONE',
        'PV_ADMIN_EMAIL',
        'UNIT_ENQUIRIES_PHONE',
        'UNIT_ENQUIRIES_EMAIL',
        'APPOINTMENT_PHONE',
        'APPOINTMENT_EMAIL',
        'OUT_OF_HOURS_INFO',
      ],
      { default: undefined },
    ),
  ),
})

export const ContactPointSchema = t.Object({
  contactPointType: t.Optional(ContactPointTypeSchema),
  content: t.Optional(t.String()),
  created: t.Optional(t.Date()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
})

export const CredentialsSchema = t.Object({
  apiKey: t.Optional(t.String()),
  password: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const FeatureSchema = t.Object({
  created: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  name: t.Optional(t.String()),
})

export const GroupFeatureSchema = t.Object({
  created: t.Optional(t.Date()),
  feature: t.Optional(FeatureSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
})

export const LocationSchema = t.Object({
  address: t.Optional(t.String()),
  created: t.Optional(t.Date()),
  email: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  label: t.Optional(t.String()),
  lastUpdate: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  web: t.Optional(t.String()),
})

export const GroupSchema = t.Recursive((Self) =>
  t.Object({
    address1: t.Optional(t.String()),
    address2: t.Optional(t.String()),
    address3: t.Optional(t.String()),
    childGroups: t.Optional(t.Array(Self)),
    code: t.Optional(t.String()),
    contactPoints: t.Optional(t.Array(ContactPointSchema, { uniqueItems: true })),
    created: t.Optional(t.Date()),
    fhirResourceId: t.Optional(t.String({ format: 'uuid' })),
    groupFeatures: t.Optional(t.Array(GroupFeatureSchema, { uniqueItems: true })),
    groupType: t.Optional(LookupSchema),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    lastImportDate: t.Optional(t.Date()),
    lastUpdate: t.Optional(t.Date()),
    links: t.Optional(t.Array(LinkSchema, { uniqueItems: true })),
    locations: t.Optional(t.Array(LocationSchema, { uniqueItems: true })),
    name: t.Optional(t.String()),
    parentGroups: t.Optional(t.Array(Self)),
    postcode: t.Optional(t.String()),
    sftpUser: t.Optional(t.String()),
    shortName: t.Optional(t.String()),
    visible: t.Optional(t.Boolean()),
    visibleToJoin: t.Optional(t.Boolean()),
  }),
)

export const FhirObservationSchema = t.Object({
  applies: t.Optional(t.Date()),
  bodySite: t.Optional(t.String()),
  comments: t.Optional(t.String()),
  comparator: t.Optional(t.String()),
  diagram: t.Optional(t.String()),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifier: t.Optional(t.String()),
  location: t.Optional(t.String()),
  name: t.Optional(t.String()),
  temporaryUuid: t.Optional(t.String()),
  units: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const EntryStringListFhirObservationSchema = t.Object({
  key: t.Optional(t.Array(FhirObservationSchema)),
})

export const EntryLongMapStringListFhirObservationSchema = t.Object({
  key: t.Optional(t.Array(EntryStringListFhirObservationSchema)),
})

export const FhirAllergySchema = t.Object({
  confidenceLevel: t.Optional(t.String()),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifier: t.Optional(t.String()),
  infoSource: t.Optional(t.String()),
  reaction: t.Optional(t.String()),
  recordedDate: t.Optional(t.Date()),
  status: t.Optional(t.String()),
  substance: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const FhirConditionSchema = t.Object({
  asserter: t.Optional(t.String()),
  category: t.Optional(t.String()),
  code: t.Optional(t.String()),
  date: t.Optional(t.Date()),
  description: t.Optional(t.String()),
  fullDescription: t.Optional(t.String()),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifier: t.Optional(t.String()),
  links: t.Optional(t.Array(LinkSchema, { uniqueItems: true })),
  notes: t.Optional(t.String()),
  severity: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const FhirContactSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  system: t.Optional(t.String()),
  use: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const FhirProcedureSchema = t.Object({
  bodySite: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const FhirEncounterSchema = t.Object({
  date: t.Optional(t.Date()),
  encounterType: t.Optional(t.String()),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifier: t.Optional(t.String()),
  links: t.Optional(t.Array(LinkSchema, { uniqueItems: true })),
  observations: t.Optional(t.Array(FhirObservationSchema, { uniqueItems: true })),
  procedures: t.Optional(t.Array(FhirProcedureSchema, { uniqueItems: true })),
  status: t.Optional(t.String()),
})

export const FhirIdentifierSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  label: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const FhirObservationPageSchema = t.Object({
  data: t.Optional(t.Array(EntryLongMapStringListFhirObservationSchema)),
  totalElements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalPages: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FhirPractitionerSchema = t.Object({
  address1: t.Optional(t.String()),
  address2: t.Optional(t.String()),
  address3: t.Optional(t.String()),
  address4: t.Optional(t.String()),
  allowInviteGp: t.Optional(t.Boolean()),
  contacts: t.Optional(t.Array(FhirContactSchema)),
  gender: t.Optional(t.String()),
  groupCode: t.Optional(t.String()),
  identifier: t.Optional(t.String()),
  inviteDate: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  postcode: t.Optional(t.String()),
  role: t.Optional(t.String()),
})

export const FhirPatientSchema = t.Object({
  address1: t.Optional(t.String()),
  address2: t.Optional(t.String()),
  address3: t.Optional(t.String()),
  address4: t.Optional(t.String()),
  contacts: t.Optional(t.Array(FhirContactSchema)),
  dateOfBirth: t.Optional(t.Date()),
  dateOfBirthNoTime: t.Optional(t.String()),
  forename: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  group: t.Optional(GroupSchema),
  groupCode: t.Optional(t.String()),
  identifier: t.Optional(t.String()),
  identifiers: t.Optional(t.Array(FhirIdentifierSchema)),
  postcode: t.Optional(t.String()),
  practitioners: t.Optional(t.Array(FhirPractitionerSchema)),
  surname: t.Optional(t.String()),
})

export const RoleSchema = t.Object({
  description: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(
    t.UnionEnum(
      [
        'PATIENT',
        'UNIT_ADMIN',
        'STAFF_ADMIN',
        'DISEASE_GROUP_ADMIN',
        'SPECIALTY_ADMIN',
        'GLOBAL_ADMIN',
        'GP_ADMIN',
        'MEMBER',
        'PUBLIC',
        'UNIT_ADMIN_API',
        'IMPORTER',
      ],
      { default: undefined },
    ),
  ),
  visible: t.Optional(t.Boolean()),
})

export const GroupRoleSchema = t.Object({
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  role: t.Optional(RoleSchema),
})

export const ObservationHeadingGroupSchema = t.Object({
  created: t.Optional(t.Date()),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  panel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  panelOrder: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ObservationHeadingSchema = t.Object({
  code: t.Optional(t.String()),
  created: t.Optional(t.Date()),
  decimalPlaces: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  defaultPanel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  defaultPanelOrder: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  heading: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  infoLink: t.Optional(t.String()),
  lastUpdate: t.Optional(t.Date()),
  maxGraph: t.Optional(t.Number({ format: 'double' })),
  minGraph: t.Optional(t.Number({ format: 'double' })),
  name: t.Optional(t.String()),
  normalRange: t.Optional(t.String()),
  observationHeadingGroups: t.Optional(
    t.Array(ObservationHeadingGroupSchema, { uniqueItems: true }),
  ),
  units: t.Optional(t.String()),
})

export const PatientSchema = t.Object({
  diagnosisCodes: t.Optional(t.Array(CodeSchema)),
  fhirAllergies: t.Optional(t.Array(FhirAllergySchema)),
  fhirConditions: t.Optional(t.Array(FhirConditionSchema)),
  fhirEncounters: t.Optional(t.Array(FhirEncounterSchema)),
  fhirObservations: t.Optional(t.Array(FhirObservationSchema)),
  fhirPatient: t.Optional(FhirPatientSchema),
  fhirPractitioners: t.Optional(t.Array(FhirPractitionerSchema)),
  group: t.Optional(GroupSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PatientManagementSchema = t.Object({
  condition: t.Optional(FhirConditionSchema),
  encounters: t.Optional(t.Array(FhirEncounterSchema)),
  groupCode: t.Optional(t.String()),
  identifier: t.Optional(t.String()),
  observations: t.Optional(t.Array(FhirObservationSchema)),
  patient: t.Optional(FhirPatientSchema),
  practitioners: t.Optional(t.Array(FhirPractitionerSchema)),
})

export const RouteSchema = t.Object({
  controller: t.Optional(t.String()),
  created: t.Optional(t.Date()),
  displayOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lookup: t.Optional(LookupSchema),
  templateUrl: t.Optional(t.String()),
  title: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const UUIDSchema = t.Unknown()

export const UserFeatureSchema = t.Object({
  created: t.Optional(t.Date()),
  feature: t.Optional(FeatureSchema),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  lastUpdate: t.Optional(t.Date()),
  optInDate: t.Optional(t.Date()),
  optInHidden: t.Optional(t.Boolean()),
  optInStatus: t.Optional(t.Boolean()),
  optOutHidden: t.Optional(t.Boolean()),
})

export const UserSchema = t.Object({
  apiKey: t.Optional(ApiKeySchema),
  canSwitchUser: t.Optional(t.Boolean()),
  changePassword: t.Optional(t.Boolean()),
  contactNumber: t.Optional(t.String()),
  created: t.Optional(t.Date()),
  currentLogin: t.Optional(t.Date()),
  currentLoginIpAddress: t.Optional(t.String()),
  dateOfBirth: t.Optional(t.Date()),
  deleted: t.Optional(t.Boolean()),
  dummy: t.Optional(t.Boolean()),
  email: t.Optional(t.String()),
  emailVerified: t.Optional(t.Boolean()),
  forename: t.Optional(t.String()),
  groupRoles: t.Optional(t.Array(GroupRoleSchema, { uniqueItems: true })),
  hideSecretWordNotification: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  identifiers: t.Optional(t.Array(t.Object({}), { uniqueItems: true })),
  lastLogin: t.Optional(t.Date()),
  lastLoginIpAddress: t.Optional(t.String()),
  latestDataReceivedBy: t.Optional(BaseGroupSchema),
  latestDataReceivedDate: t.Optional(t.Date()),
  locked: t.Optional(t.Boolean()),
  picture: t.Optional(t.String()),
  roleDescription: t.Optional(t.String()),
  secretWordIsSet: t.Optional(t.Boolean()),
  surname: t.Optional(t.String()),
  userFeatures: t.Optional(t.Array(UserFeatureSchema, { uniqueItems: true })),
  username: t.Optional(t.String()),
})

export const UserTokenSchema = t.Object({
  auditActions: t.Optional(t.Array(t.String())),
  checkSecretWord: t.Optional(t.Boolean()),
  created: t.Optional(t.Date()),
  expiration: t.Optional(t.Date()),
  externalStandards: t.Optional(t.Array(ExternalStandardSchema)),
  groupFeatures: t.Optional(t.Array(FeatureSchema)),
  groupMessagingEnabled: t.Optional(t.Boolean()),
  mustSetSecretWord: t.Optional(t.Boolean()),
  patientFeatures: t.Optional(t.Array(FeatureSchema)),
  patientMessagingFeatureTypes: t.Optional(t.Array(t.String())),
  patientRoles: t.Optional(t.Array(RoleSchema)),
  routes: t.Optional(t.Array(RouteSchema, { uniqueItems: true })),
  secretWord: t.Optional(t.String()),
  secretWordChoices: t.Optional(t.Object({})),
  secretWordIndexes: t.Optional(t.Array(t.String())),
  secretWordSalt: t.Optional(t.String()),
  secretWordToken: t.Optional(t.String()),
  securityRoles: t.Optional(t.Array(RoleSchema)),
  shouldEnterCondition: t.Optional(t.Boolean()),
  staffFeatures: t.Optional(t.Array(FeatureSchema)),
  staffRoles: t.Optional(t.Array(RoleSchema)),
  token: t.Optional(t.String()),
  user: t.Optional(UserSchema),
  userFeatures: t.Optional(t.Array(FeatureSchema)),
  userGroups: t.Optional(t.Array(BaseGroupSchema)),
})
