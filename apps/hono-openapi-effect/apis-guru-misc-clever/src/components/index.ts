import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const BadRequestSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'BadRequest' })

export type BadRequest = Schema.Schema.Type<typeof BadRequestSchema>

export const CredentialsSchema = Schema.Struct({
  district_username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Credentials' })

export type Credentials = Schema.Schema.Type<typeof CredentialsSchema>

export const DistrictSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  mdr_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'District' })

export type District = Schema.Schema.Type<typeof DistrictSchema>

export const NameSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last: Schema.optionalKey(Schema.NullOr(Schema.String)),
  middle: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const DistrictAdminSchema = Schema.Struct({
  district: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(NameSchema),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'DistrictAdmin' })

export type DistrictAdmin = Schema.Schema.Type<typeof DistrictAdminSchema>

export const DistrictAdminResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DistrictAdminSchema),
}).annotate({ identifier: 'DistrictAdminResponse' })

export type DistrictAdminResponse = Schema.Schema.Type<typeof DistrictAdminResponseSchema>

export const DistrictAdminsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DistrictAdminSchema)),
}).annotate({ identifier: 'DistrictAdminsResponse' })

export type DistrictAdminsResponse = Schema.Schema.Type<typeof DistrictAdminsResponseSchema>

export const DistrictResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DistrictSchema),
}).annotate({ identifier: 'DistrictResponse' })

export type DistrictResponse = Schema.Schema.Type<typeof DistrictResponseSchema>

export const DistrictStatusSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  instant_login: Schema.optionalKey(Schema.Boolean),
  last_sync: Schema.optionalKey(Schema.NullOr(Schema.String)),
  launch_date: Schema.optionalKey(Schema.String),
  pause_end: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pause_start: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sis_type: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.Literals(['running', 'pending', 'error', 'paused'])),
}).annotate({ identifier: 'DistrictStatus' })

export type DistrictStatus = Schema.Schema.Type<typeof DistrictStatusSchema>

export const DistrictStatusResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DistrictStatusSchema),
}).annotate({ identifier: 'DistrictStatusResponse' })

export type DistrictStatusResponse = Schema.Schema.Type<typeof DistrictStatusResponseSchema>

export const DistrictStatusResponsesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DistrictStatusResponseSchema)),
}).annotate({ identifier: 'DistrictStatusResponses' })

export type DistrictStatusResponses = Schema.Schema.Type<typeof DistrictStatusResponsesSchema>

export const DistrictsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DistrictResponseSchema)),
}).annotate({ identifier: 'DistrictsResponse' })

export type DistrictsResponse = Schema.Schema.Type<typeof DistrictsResponseSchema>

export const GradeLevelsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'GradeLevelsResponse' })

export type GradeLevelsResponse = Schema.Schema.Type<typeof GradeLevelsResponseSchema>

export const InternalErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'InternalError' })

export type InternalError = Schema.Schema.Type<typeof InternalErrorSchema>

export const LocationSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  city: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lon: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
  zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const NotFoundSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NotFound' })

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const PrincipalSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Principal' })

export type Principal = Schema.Schema.Type<typeof PrincipalSchema>

export const SchoolSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  district: Schema.optionalKey(Schema.String),
  high_grade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        'PreKindergarten',
        'Kindergarten',
        'PostGraduate',
        'Other',
      ]),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  last_modified: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(LocationSchema),
  low_grade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        'PreKindergarten',
        'Kindergarten',
        'PostGraduate',
        'Other',
      ]),
    ),
  ),
  mdr_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  nces_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  principal: Schema.optionalKey(PrincipalSchema),
  school_number: Schema.optionalKey(Schema.String),
  sis_id: Schema.optionalKey(Schema.String),
  state_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'School' })

export type School = Schema.Schema.Type<typeof SchoolSchema>

export const SchoolAdminSchema = Schema.Struct({
  credentials: Schema.optionalKey(CredentialsSchema),
  district: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(NameSchema),
  schools: Schema.optionalKey(Schema.Array(Schema.String)),
  staff_id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'SchoolAdmin' })

export type SchoolAdmin = Schema.Schema.Type<typeof SchoolAdminSchema>

export const SchoolAdminResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SchoolAdminSchema),
}).annotate({ identifier: 'SchoolAdminResponse' })

export type SchoolAdminResponse = Schema.Schema.Type<typeof SchoolAdminResponseSchema>

export const SchoolAdminsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SchoolAdminResponseSchema)),
}).annotate({ identifier: 'SchoolAdminsResponse' })

export type SchoolAdminsResponse = Schema.Schema.Type<typeof SchoolAdminsResponseSchema>

export const SchoolResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SchoolSchema),
}).annotate({ identifier: 'SchoolResponse' })

export type SchoolResponse = Schema.Schema.Type<typeof SchoolResponseSchema>

export const SchoolsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SchoolResponseSchema)),
}).annotate({ identifier: 'SchoolsResponse' })

export type SchoolsResponse = Schema.Schema.Type<typeof SchoolsResponseSchema>

export const TermSchema = Schema.Struct({
  end_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  start_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Term' })

export type Term = Schema.Schema.Type<typeof TermSchema>

export const SectionSchema = Schema.Struct({
  course_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  course_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  course_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created: Schema.optionalKey(Schema.String),
  district: Schema.optionalKey(Schema.String),
  grade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        'PreKindergarten',
        'Kindergarten',
        'PostGraduate',
        'Other',
      ]),
    ),
  ),
  id: Schema.optionalKey(Schema.String),
  last_modified: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  school: Schema.optionalKey(Schema.String),
  section_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sis_id: Schema.optionalKey(Schema.String),
  students: Schema.optionalKey(Schema.Array(Schema.String)),
  subject: Schema.optionalKey(
    Schema.Literals([
      'english/language arts',
      'math',
      'science',
      'social studies',
      'language',
      'homeroom/advisory',
      'interventions/online learning',
      'technology and engineering',
      'PE and health',
      'arts and music',
      'other',
    ]),
  ),
  teacher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  teachers: Schema.optionalKey(Schema.Array(Schema.String)),
  term: Schema.optionalKey(TermSchema),
}).annotate({ identifier: 'Section' })

export type Section = Schema.Schema.Type<typeof SectionSchema>

export const SectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SectionSchema),
}).annotate({ identifier: 'SectionResponse' })

export type SectionResponse = Schema.Schema.Type<typeof SectionResponseSchema>

export const SectionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SectionResponseSchema)),
}).annotate({ identifier: 'SectionsResponse' })

export type SectionsResponse = Schema.Schema.Type<typeof SectionsResponseSchema>

export const StudentSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  credentials: Schema.optionalKey(CredentialsSchema),
  district: Schema.optionalKey(Schema.String),
  dob: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/(?:[0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})/)),
    ),
  ),
  ell_status: Schema.optionalKey(Schema.NullOr(Schema.Literals(['Y', 'N', '']))),
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  gender: Schema.optionalKey(Schema.NullOr(Schema.Literals(['M', 'F', '']))),
  grade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        '1',
        '2',
        '3',
        '4',
        '5',
        '6',
        '7',
        '8',
        '9',
        '10',
        '11',
        '12',
        'PreKindergarten',
        'Kindergarten',
        'PostGraduate',
        'Other',
      ]),
    ),
  ),
  graduation_year: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hispanic_ethnicity: Schema.optionalKey(Schema.NullOr(Schema.Literals(['Y', 'N', '']))),
  id: Schema.optionalKey(Schema.String),
  last_modified: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(LocationSchema),
  name: Schema.optionalKey(NameSchema),
  race: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'Caucasian',
        'Asian',
        'Black or African American',
        'American Indian',
        'Hawaiian or Other Pacific Islander',
        'Two or More Races',
        'Unknown',
        '',
      ]),
    ),
  ),
  school: Schema.optionalKey(Schema.String),
  schools: Schema.optionalKey(Schema.Array(Schema.String)),
  sis_id: Schema.optionalKey(Schema.String),
  state_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  student_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Student' })

export type Student = Schema.Schema.Type<typeof StudentSchema>

export const StudentContactSchema = Schema.Struct({
  district: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  phone_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  relationship: Schema.optionalKey(Schema.NullOr(Schema.String)),
  sis_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  student: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StudentContact' })

export type StudentContact = Schema.Schema.Type<typeof StudentContactSchema>

export const StudentContactResponseSchema = Schema.Struct({
  data: Schema.optionalKey(StudentContactSchema),
}).annotate({ identifier: 'StudentContactResponse' })

export type StudentContactResponse = Schema.Schema.Type<typeof StudentContactResponseSchema>

export const StudentContactsForStudentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(StudentContactSchema)),
}).annotate({ identifier: 'StudentContactsForStudentResponse' })

export type StudentContactsForStudentResponse = Schema.Schema.Type<
  typeof StudentContactsForStudentResponseSchema
>

export const StudentContactsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(StudentContactResponseSchema)),
}).annotate({ identifier: 'StudentContactsResponse' })

export type StudentContactsResponse = Schema.Schema.Type<typeof StudentContactsResponseSchema>

export const StudentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(StudentSchema),
}).annotate({ identifier: 'StudentResponse' })

export type StudentResponse = Schema.Schema.Type<typeof StudentResponseSchema>

export const StudentsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(StudentResponseSchema)),
}).annotate({ identifier: 'StudentsResponse' })

export type StudentsResponse = Schema.Schema.Type<typeof StudentsResponseSchema>

export const TeacherSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  credentials: Schema.optionalKey(CredentialsSchema),
  district: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  last_modified: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(NameSchema),
  school: Schema.optionalKey(Schema.String),
  schools: Schema.optionalKey(Schema.Array(Schema.String)),
  sis_id: Schema.optionalKey(Schema.String),
  state_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  teacher_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  title: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Teacher' })

export type Teacher = Schema.Schema.Type<typeof TeacherSchema>

export const TeacherResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TeacherSchema),
}).annotate({ identifier: 'TeacherResponse' })

export type TeacherResponse = Schema.Schema.Type<typeof TeacherResponseSchema>

export const TeachersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TeacherResponseSchema)),
}).annotate({ identifier: 'TeachersResponse' })

export type TeachersResponse = Schema.Schema.Type<typeof TeachersResponseSchema>

export const OauthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://clever.com/oauth/authorize',
      scopes: {},
      tokenUrl: 'https://clever.com/oauth/tokens',
    },
  },
  type: 'oauth2',
}

export const BadRequestResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
  },
  description: 'Bad Request',
}
export const InternalErrorResponse = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InternalErrorSchema)) },
  },
  description: 'Internal Error',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) } },
  description: 'Entity Not Found',
}
