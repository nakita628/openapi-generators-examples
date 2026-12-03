import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiKeySchema = z.object({
  expired: z.boolean().exactOptional(),
  expiryDate: z.iso.datetime({ offset: true }).exactOptional(),
  key: z.string().exactOptional(),
})

export type ApiKey = z.infer<typeof ApiKeySchema>

export const LookupTypeSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type LookupType = z.infer<typeof LookupTypeSchema>

export const LookupSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  descriptionFriendly: z.string().exactOptional(),
  displayOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  lookupType: LookupTypeSchema.exactOptional(),
  value: z.string().exactOptional(),
})

export type Lookup = z.infer<typeof LookupSchema>

export const BaseGroupSchema = z.object({
  code: z.string().exactOptional(),
  groupType: LookupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastImportDate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  parentCodes: z.array(z.string()).exactOptional(),
  shortName: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
  visibleToJoin: z.boolean().exactOptional(),
})

export type BaseGroup = z.infer<typeof BaseGroupSchema>

export const CategorySchema = z.object({
  friendlyDescription: z.string().exactOptional(),
  hidden: z.boolean().exactOptional(),
  icd10Description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  number: z.int32().exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const CodeCategorySchema = z.object({
  category: CategorySchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CodeCategory = z.infer<typeof CodeCategorySchema>

export const ExternalStandardSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type ExternalStandard = z.infer<typeof ExternalStandardSchema>

export const CodeExternalStandardSchema = z.object({
  codeString: z.string().exactOptional(),
  externalStandard: ExternalStandardSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CodeExternalStandard = z.infer<typeof CodeExternalStandardSchema>

export const LinkSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayOrder: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  link: z.string().exactOptional(),
  linkType: LookupSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const CodeSchema = z.object({
  code: z.string().exactOptional(),
  codeCategories: z
    .array(CodeCategorySchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  codeType: LookupSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  displayOrder: z.int32().exactOptional(),
  externalStandards: z
    .array(CodeExternalStandardSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  fullDescription: z.string().exactOptional(),
  hideFromPatients: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  links: z
    .array(LinkSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  patientFriendlyName: z.string().exactOptional(),
  removedExternally: z.boolean().exactOptional(),
  sourceType: z.enum(['PATIENTVIEW', 'NHS_CHOICES']).exactOptional(),
  standardType: LookupSchema.exactOptional(),
})

export type Code = z.infer<typeof CodeSchema>

export const ContactPointTypeSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lookupType: LookupTypeSchema.exactOptional(),
  value: z
    .enum([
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
    ])
    .exactOptional(),
})

export type ContactPointType = z.infer<typeof ContactPointTypeSchema>

export const ContactPointSchema = z.object({
  contactPointType: ContactPointTypeSchema.exactOptional(),
  content: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ContactPoint = z.infer<typeof ContactPointSchema>

export const CredentialsSchema = z.object({
  apiKey: z.string().exactOptional(),
  password: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type Credentials = z.infer<typeof CredentialsSchema>

export const FeatureSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
})

export type Feature = z.infer<typeof FeatureSchema>

export const GroupFeatureSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  feature: FeatureSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type GroupFeature = z.infer<typeof GroupFeatureSchema>

export const LocationSchema = z.object({
  address: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  email: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  web: z.string().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

type GroupType = {
  address1?: string
  address2?: string
  address3?: string
  childGroups?: GroupType[]
  code?: string
  contactPoints?: z.infer<typeof ContactPointSchema>[]
  created?: string
  fhirResourceId?: string
  groupFeatures?: z.infer<typeof GroupFeatureSchema>[]
  groupType?: z.infer<typeof LookupSchema>
  id?: number
  lastImportDate?: string
  lastUpdate?: string
  links?: z.infer<typeof LinkSchema>[]
  locations?: z.infer<typeof LocationSchema>[]
  name?: string
  parentGroups?: GroupType[]
  postcode?: string
  sftpUser?: string
  shortName?: string
  visible?: boolean
  visibleToJoin?: boolean
}

export const GroupSchema: z.ZodType<GroupType> = z.object({
  address1: z.string().exactOptional(),
  address2: z.string().exactOptional(),
  address3: z.string().exactOptional(),
  childGroups: z.array(z.lazy(() => GroupSchema)).exactOptional(),
  code: z.string().exactOptional(),
  contactPoints: z
    .array(ContactPointSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  fhirResourceId: z.uuid().exactOptional(),
  groupFeatures: z
    .array(GroupFeatureSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  groupType: LookupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastImportDate: z.iso.datetime({ offset: true }).exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  links: z
    .array(LinkSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  locations: z
    .array(LocationSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  name: z.string().exactOptional(),
  parentGroups: z.array(z.lazy(() => GroupSchema)).exactOptional(),
  postcode: z.string().exactOptional(),
  sftpUser: z.string().exactOptional(),
  shortName: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
  visibleToJoin: z.boolean().exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const FhirObservationSchema = z.object({
  applies: z.iso.datetime({ offset: true }).exactOptional(),
  bodySite: z.string().exactOptional(),
  comments: z.string().exactOptional(),
  comparator: z.string().exactOptional(),
  diagram: z.string().exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifier: z.string().exactOptional(),
  location: z.string().exactOptional(),
  name: z.string().exactOptional(),
  temporaryUuid: z.string().exactOptional(),
  units: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type FhirObservation = z.infer<typeof FhirObservationSchema>

export const EntryStringListFhirObservationSchema = z.object({
  key: z.array(FhirObservationSchema).exactOptional(),
})

export type EntryStringListFhirObservation = z.infer<typeof EntryStringListFhirObservationSchema>

export const EntryLongMapStringListFhirObservationSchema = z.object({
  key: z.array(EntryStringListFhirObservationSchema).exactOptional(),
})

export type EntryLongMapStringListFhirObservation = z.infer<
  typeof EntryLongMapStringListFhirObservationSchema
>

export const FhirAllergySchema = z.object({
  confidenceLevel: z.string().exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifier: z.string().exactOptional(),
  infoSource: z.string().exactOptional(),
  reaction: z.string().exactOptional(),
  recordedDate: z.iso.datetime({ offset: true }).exactOptional(),
  status: z.string().exactOptional(),
  substance: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type FhirAllergy = z.infer<typeof FhirAllergySchema>

export const FhirConditionSchema = z.object({
  asserter: z.string().exactOptional(),
  category: z.string().exactOptional(),
  code: z.string().exactOptional(),
  date: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().exactOptional(),
  fullDescription: z.string().exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifier: z.string().exactOptional(),
  links: z
    .array(LinkSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  notes: z.string().exactOptional(),
  severity: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type FhirCondition = z.infer<typeof FhirConditionSchema>

export const FhirContactSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  system: z.string().exactOptional(),
  use: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type FhirContact = z.infer<typeof FhirContactSchema>

export const FhirProcedureSchema = z.object({
  bodySite: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().exactOptional(),
})

export type FhirProcedure = z.infer<typeof FhirProcedureSchema>

export const FhirEncounterSchema = z.object({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  encounterType: z.string().exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifier: z.string().exactOptional(),
  links: z
    .array(LinkSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  observations: z
    .array(FhirObservationSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  procedures: z
    .array(FhirProcedureSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  status: z.string().exactOptional(),
})

export type FhirEncounter = z.infer<typeof FhirEncounterSchema>

export const FhirIdentifierSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type FhirIdentifier = z.infer<typeof FhirIdentifierSchema>

export const FhirObservationPageSchema = z.object({
  data: z.array(EntryLongMapStringListFhirObservationSchema).exactOptional(),
  totalElements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalPages: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FhirObservationPage = z.infer<typeof FhirObservationPageSchema>

export const FhirPractitionerSchema = z.object({
  address1: z.string().exactOptional(),
  address2: z.string().exactOptional(),
  address3: z.string().exactOptional(),
  address4: z.string().exactOptional(),
  allowInviteGp: z.boolean().exactOptional(),
  contacts: z.array(FhirContactSchema).exactOptional(),
  gender: z.string().exactOptional(),
  groupCode: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  inviteDate: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  postcode: z.string().exactOptional(),
  role: z.string().exactOptional(),
})

export type FhirPractitioner = z.infer<typeof FhirPractitionerSchema>

export const FhirPatientSchema = z.object({
  address1: z.string().exactOptional(),
  address2: z.string().exactOptional(),
  address3: z.string().exactOptional(),
  address4: z.string().exactOptional(),
  contacts: z.array(FhirContactSchema).exactOptional(),
  dateOfBirth: z.iso.datetime({ offset: true }).exactOptional(),
  dateOfBirthNoTime: z.string().exactOptional(),
  forename: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  group: GroupSchema.exactOptional(),
  groupCode: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  identifiers: z.array(FhirIdentifierSchema).exactOptional(),
  postcode: z.string().exactOptional(),
  practitioners: z.array(FhirPractitionerSchema).exactOptional(),
  surname: z.string().exactOptional(),
})

export type FhirPatient = z.infer<typeof FhirPatientSchema>

export const RoleSchema = z.object({
  description: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z
    .enum([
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
    ])
    .exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const GroupRoleSchema = z.object({
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  role: RoleSchema.exactOptional(),
})

export type GroupRole = z.infer<typeof GroupRoleSchema>

export const ObservationHeadingGroupSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  panel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  panelOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ObservationHeadingGroup = z.infer<typeof ObservationHeadingGroupSchema>

export const ObservationHeadingSchema = z.object({
  code: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  decimalPlaces: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultPanel: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultPanelOrder: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  heading: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  infoLink: z.string().exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  maxGraph: z.number().exactOptional(),
  minGraph: z.number().exactOptional(),
  name: z.string().exactOptional(),
  normalRange: z.string().exactOptional(),
  observationHeadingGroups: z
    .array(ObservationHeadingGroupSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  units: z.string().exactOptional(),
})

export type ObservationHeading = z.infer<typeof ObservationHeadingSchema>

export const PatientSchema = z.object({
  diagnosisCodes: z.array(CodeSchema).exactOptional(),
  fhirAllergies: z.array(FhirAllergySchema).exactOptional(),
  fhirConditions: z.array(FhirConditionSchema).exactOptional(),
  fhirEncounters: z.array(FhirEncounterSchema).exactOptional(),
  fhirObservations: z.array(FhirObservationSchema).exactOptional(),
  fhirPatient: FhirPatientSchema.exactOptional(),
  fhirPractitioners: z.array(FhirPractitionerSchema).exactOptional(),
  group: GroupSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Patient = z.infer<typeof PatientSchema>

export const PatientManagementSchema = z.object({
  condition: FhirConditionSchema.exactOptional(),
  encounters: z.array(FhirEncounterSchema).exactOptional(),
  groupCode: z.string().exactOptional(),
  identifier: z.string().exactOptional(),
  observations: z.array(FhirObservationSchema).exactOptional(),
  patient: FhirPatientSchema.exactOptional(),
  practitioners: z.array(FhirPractitionerSchema).exactOptional(),
})

export type PatientManagement = z.infer<typeof PatientManagementSchema>

export const RouteSchema = z.object({
  controller: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayOrder: z.int32().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lookup: LookupSchema.exactOptional(),
  templateUrl: z.string().exactOptional(),
  title: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Route = z.infer<typeof RouteSchema>

export const UUIDSchema = z.any()

export type UUID = z.infer<typeof UUIDSchema>

export const UserFeatureSchema = z.object({
  created: z.iso.datetime({ offset: true }).exactOptional(),
  feature: FeatureSchema.exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
  optInDate: z.iso.datetime({ offset: true }).exactOptional(),
  optInHidden: z.boolean().exactOptional(),
  optInStatus: z.boolean().exactOptional(),
  optOutHidden: z.boolean().exactOptional(),
})

export type UserFeature = z.infer<typeof UserFeatureSchema>

export const UserSchema = z.object({
  apiKey: ApiKeySchema.exactOptional(),
  canSwitchUser: z.boolean().exactOptional(),
  changePassword: z.boolean().exactOptional(),
  contactNumber: z.string().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  currentLogin: z.iso.datetime({ offset: true }).exactOptional(),
  currentLoginIpAddress: z.string().exactOptional(),
  dateOfBirth: z.iso.datetime({ offset: true }).exactOptional(),
  deleted: z.boolean().exactOptional(),
  dummy: z.boolean().exactOptional(),
  email: z.string().exactOptional(),
  emailVerified: z.boolean().exactOptional(),
  forename: z.string().exactOptional(),
  groupRoles: z
    .array(GroupRoleSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  hideSecretWordNotification: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  identifiers: z
    .array(z.object({}))
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  lastLogin: z.iso.datetime({ offset: true }).exactOptional(),
  lastLoginIpAddress: z.string().exactOptional(),
  latestDataReceivedBy: BaseGroupSchema.exactOptional(),
  latestDataReceivedDate: z.iso.datetime({ offset: true }).exactOptional(),
  locked: z.boolean().exactOptional(),
  picture: z.string().exactOptional(),
  roleDescription: z.string().exactOptional(),
  secretWordIsSet: z.boolean().exactOptional(),
  surname: z.string().exactOptional(),
  userFeatures: z
    .array(UserFeatureSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  username: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserTokenSchema = z.object({
  auditActions: z.array(z.string()).exactOptional(),
  checkSecretWord: z.boolean().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  expiration: z.iso.datetime({ offset: true }).exactOptional(),
  externalStandards: z.array(ExternalStandardSchema).exactOptional(),
  groupFeatures: z.array(FeatureSchema).exactOptional(),
  groupMessagingEnabled: z.boolean().exactOptional(),
  mustSetSecretWord: z.boolean().exactOptional(),
  patientFeatures: z.array(FeatureSchema).exactOptional(),
  patientMessagingFeatureTypes: z.array(z.string()).exactOptional(),
  patientRoles: z.array(RoleSchema).exactOptional(),
  routes: z
    .array(RouteSchema)
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  secretWord: z.string().exactOptional(),
  secretWordChoices: z.object({}).exactOptional(),
  secretWordIndexes: z.array(z.string()).exactOptional(),
  secretWordSalt: z.string().exactOptional(),
  secretWordToken: z.string().exactOptional(),
  securityRoles: z.array(RoleSchema).exactOptional(),
  shouldEnterCondition: z.boolean().exactOptional(),
  staffFeatures: z.array(FeatureSchema).exactOptional(),
  staffRoles: z.array(RoleSchema).exactOptional(),
  token: z.string().exactOptional(),
  user: UserSchema.exactOptional(),
  userFeatures: z.array(FeatureSchema).exactOptional(),
  userGroups: z.array(BaseGroupSchema).exactOptional(),
})

export type UserToken = z.infer<typeof UserTokenSchema>

export const PatientManagementRequestBody = {
  content: { 'application/json': { schema: PatientManagementSchema } },
  description: 'patientManagement',
}

export const postAuthLoginHandler = defineHandler({ json: CredentialsSchema })

export const deleteAuthLogoutTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getAuthTokenBasicuserinformationHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getPatientUserIdBasicHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
})

export const getPatientmanagementDiagnosesHandler = defineHandler({ response: z.array(CodeSchema) })

export const getPatientmanagementLookuptypesHandler = defineHandler({
  response: z.array(LookupTypeSchema),
})

export const postPatientmanagementValidateHandler = defineHandler({ json: PatientManagementSchema })

export const getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler = defineHandler({
  param: z.object({
    userId: z.coerce.bigint().pipe(z.int64()),
    groupId: z.coerce.bigint().pipe(z.int64()),
    identifierId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: PatientManagementSchema,
})

export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdHandler = defineHandler({
  param: z.object({
    userId: z.coerce.bigint().pipe(z.int64()),
    groupId: z.coerce.bigint().pipe(z.int64()),
    identifierId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: PatientManagementSchema,
})

export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesHandler =
  defineHandler({
    param: z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      groupId: z.coerce.bigint().pipe(z.int64()),
      identifierId: z.coerce.bigint().pipe(z.int64()),
    }),
    json: PatientManagementSchema,
  })

export const getUserUserIdAvailableobservationheadingsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(ObservationHeadingSchema),
})

export const getUserUserIdObservationsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    code: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    limit: z.coerce.bigint().pipe(z.int64()),
    offset: z.coerce.bigint().pipe(z.int64()),
    orderDirection: z.string(),
  }),
})

export const getUserUserIdObservationsCodeHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() }),
})

export const getUserUserIdObservationsCodePatiententeredHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() }),
})

export const getUserUserIdPatiententeredobservationheadingsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(ObservationHeadingSchema),
})
