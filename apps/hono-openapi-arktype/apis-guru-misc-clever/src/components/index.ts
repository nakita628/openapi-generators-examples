import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BadRequestSchema = type({ 'message?': 'string' }).configure({ ref: 'BadRequest' })

export type BadRequest = typeof BadRequestSchema.infer

export const CredentialsSchema = type({ 'district_username?': 'string' }).configure({
  ref: 'Credentials',
})

export type Credentials = typeof CredentialsSchema.infer

export const DistrictSchema = type({
  'id?': 'string',
  'mdr_number?': 'string | null',
  'name?': 'string',
}).configure({ ref: 'District' })

export type District = typeof DistrictSchema.infer

export const NameSchema = type({
  'first?': 'string | null',
  'last?': 'string | null',
  'middle?': 'string | null',
}).configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const DistrictAdminSchema = type({
  'district?': 'string',
  'email?': 'string',
  'id?': 'string',
  'name?': NameSchema,
  'title?': 'string | null',
}).configure({ ref: 'DistrictAdmin' })

export type DistrictAdmin = typeof DistrictAdminSchema.infer

export const DistrictAdminResponseSchema = type({ 'data?': DistrictAdminSchema }).configure({
  ref: 'DistrictAdminResponse',
})

export type DistrictAdminResponse = typeof DistrictAdminResponseSchema.infer

export const DistrictAdminsResponseSchema = type({
  'data?': type(DistrictAdminSchema).array(),
}).configure({ ref: 'DistrictAdminsResponse' })

export type DistrictAdminsResponse = typeof DistrictAdminsResponseSchema.infer

export const DistrictResponseSchema = type({ 'data?': DistrictSchema }).configure({
  ref: 'DistrictResponse',
})

export type DistrictResponse = typeof DistrictResponseSchema.infer

export const DistrictStatusSchema = type({
  'error?': 'string',
  'id?': 'string',
  'instant_login?': 'boolean',
  'last_sync?': 'string | null',
  'launch_date?': 'string',
  'pause_end?': 'string | null',
  'pause_start?': 'string | null',
  'sis_type?': 'string',
  'state?': "'running' | 'pending' | 'error' | 'paused'",
}).configure({ ref: 'DistrictStatus' })

export type DistrictStatus = typeof DistrictStatusSchema.infer

export const DistrictStatusResponseSchema = type({ 'data?': DistrictStatusSchema }).configure({
  ref: 'DistrictStatusResponse',
})

export type DistrictStatusResponse = typeof DistrictStatusResponseSchema.infer

export const DistrictStatusResponsesSchema = type({
  'data?': type(DistrictStatusResponseSchema).array(),
}).configure({ ref: 'DistrictStatusResponses' })

export type DistrictStatusResponses = typeof DistrictStatusResponsesSchema.infer

export const DistrictsResponseSchema = type({
  'data?': type(DistrictResponseSchema).array(),
}).configure({ ref: 'DistrictsResponse' })

export type DistrictsResponse = typeof DistrictsResponseSchema.infer

export const GradeLevelsResponseSchema = type({ 'data?': 'string[]' }).configure({
  ref: 'GradeLevelsResponse',
})

export type GradeLevelsResponse = typeof GradeLevelsResponseSchema.infer

export const InternalErrorSchema = type({ 'message?': 'string' }).configure({
  ref: 'InternalError',
})

export type InternalError = typeof InternalErrorSchema.infer

export const LocationSchema = type({
  'address?': 'string | null',
  'city?': 'string | null',
  'lat?': 'string | null',
  'lon?': 'string | null',
  'state?': 'string | null',
  'zip?': 'string | null',
}).configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const NotFoundSchema = type({ 'message?': 'string' }).configure({ ref: 'NotFound' })

export type NotFound = typeof NotFoundSchema.infer

export const PrincipalSchema = type({
  'email?': 'string | null',
  'name?': 'string | null',
}).configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const SchoolSchema = type({
  'created?': 'string',
  'district?': 'string',
  'high_grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'id?': 'string',
  'last_modified?': 'string',
  'location?': LocationSchema,
  'low_grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'mdr_number?': 'string | null',
  'name?': 'string',
  'nces_id?': 'string | null',
  'phone?': 'string | null',
  'principal?': PrincipalSchema,
  'school_number?': 'string',
  'sis_id?': 'string',
  'state_id?': 'string | null',
}).configure({ ref: 'School' })

export type School = typeof SchoolSchema.infer

export const SchoolAdminSchema = type({
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'email?': 'string',
  'id?': 'string',
  'name?': NameSchema,
  'schools?': 'string[]',
  'staff_id?': 'string',
  'title?': 'string | null',
}).configure({ ref: 'SchoolAdmin' })

export type SchoolAdmin = typeof SchoolAdminSchema.infer

export const SchoolAdminResponseSchema = type({ 'data?': SchoolAdminSchema }).configure({
  ref: 'SchoolAdminResponse',
})

export type SchoolAdminResponse = typeof SchoolAdminResponseSchema.infer

export const SchoolAdminsResponseSchema = type({
  'data?': type(SchoolAdminResponseSchema).array(),
}).configure({ ref: 'SchoolAdminsResponse' })

export type SchoolAdminsResponse = typeof SchoolAdminsResponseSchema.infer

export const SchoolResponseSchema = type({ 'data?': SchoolSchema }).configure({
  ref: 'SchoolResponse',
})

export type SchoolResponse = typeof SchoolResponseSchema.infer

export const SchoolsResponseSchema = type({
  'data?': type(SchoolResponseSchema).array(),
}).configure({ ref: 'SchoolsResponse' })

export type SchoolsResponse = typeof SchoolsResponseSchema.infer

export const TermSchema = type({
  'end_date?': 'string | null',
  'name?': 'string | null',
  'start_date?': 'string | null',
}).configure({ ref: 'Term' })

export type Term = typeof TermSchema.infer

export const SectionSchema = type({
  'course_description?': 'string | null',
  'course_name?': 'string | null',
  'course_number?': 'string | null',
  'created?': 'string',
  'district?': 'string',
  'grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'id?': 'string',
  'last_modified?': 'string',
  'name?': 'string',
  'period?': 'string | null',
  'school?': 'string',
  'section_number?': 'string | null',
  'sis_id?': 'string',
  'students?': 'string[]',
  'subject?':
    "'english/language arts' | 'math' | 'science' | 'social studies' | 'language' | 'homeroom/advisory' | 'interventions/online learning' | 'technology and engineering' | 'PE and health' | 'arts and music' | 'other'",
  'teacher?': 'string | null',
  'teachers?': 'string[]',
  'term?': TermSchema,
}).configure({ ref: 'Section' })

export type Section = typeof SectionSchema.infer

export const SectionResponseSchema = type({ 'data?': SectionSchema }).configure({
  ref: 'SectionResponse',
})

export type SectionResponse = typeof SectionResponseSchema.infer

export const SectionsResponseSchema = type({
  'data?': type(SectionResponseSchema).array(),
}).configure({ ref: 'SectionsResponse' })

export type SectionsResponse = typeof SectionsResponseSchema.infer

export const StudentSchema = type({
  'created?': 'string',
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'dob?': type(type('string').and(/(?:[0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})/)).or('null'),
  'ell_status?': "'Y' | 'N' | '' | null",
  'email?': 'string | null',
  'gender?': "'M' | 'F' | '' | null",
  'grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'graduation_year?': 'string | null',
  'hispanic_ethnicity?': "'Y' | 'N' | '' | null",
  'id?': 'string',
  'last_modified?': 'string',
  'location?': LocationSchema,
  'name?': NameSchema,
  'race?':
    "'Caucasian' | 'Asian' | 'Black or African American' | 'American Indian' | 'Hawaiian or Other Pacific Islander' | 'Two or More Races' | 'Unknown' | '' | null",
  'school?': 'string',
  'schools?': 'string[]',
  'sis_id?': 'string',
  'state_id?': 'string | null',
  'student_number?': 'string | null',
}).configure({ ref: 'Student' })

export type Student = typeof StudentSchema.infer

export const StudentContactSchema = type({
  'district?': 'string',
  'email?': 'string | null',
  'id?': 'string',
  'name?': 'string',
  'phone?': 'string | null',
  'phone_type?': 'string | null',
  'relationship?': 'string | null',
  'sis_id?': 'string | null',
  'student?': 'string',
  'type?': 'string',
}).configure({ ref: 'StudentContact' })

export type StudentContact = typeof StudentContactSchema.infer

export const StudentContactResponseSchema = type({ 'data?': StudentContactSchema }).configure({
  ref: 'StudentContactResponse',
})

export type StudentContactResponse = typeof StudentContactResponseSchema.infer

export const StudentContactsForStudentResponseSchema = type({
  'data?': type(StudentContactSchema).array(),
}).configure({ ref: 'StudentContactsForStudentResponse' })

export type StudentContactsForStudentResponse = typeof StudentContactsForStudentResponseSchema.infer

export const StudentContactsResponseSchema = type({
  'data?': type(StudentContactResponseSchema).array(),
}).configure({ ref: 'StudentContactsResponse' })

export type StudentContactsResponse = typeof StudentContactsResponseSchema.infer

export const StudentResponseSchema = type({ 'data?': StudentSchema }).configure({
  ref: 'StudentResponse',
})

export type StudentResponse = typeof StudentResponseSchema.infer

export const StudentsResponseSchema = type({
  'data?': type(StudentResponseSchema).array(),
}).configure({ ref: 'StudentsResponse' })

export type StudentsResponse = typeof StudentsResponseSchema.infer

export const TeacherSchema = type({
  'created?': 'string',
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'email?': 'string | null',
  'id?': 'string',
  'last_modified?': 'string',
  'name?': NameSchema,
  'school?': 'string',
  'schools?': 'string[]',
  'sis_id?': 'string',
  'state_id?': 'string | null',
  'teacher_number?': 'string | null',
  'title?': 'string | null',
}).configure({ ref: 'Teacher' })

export type Teacher = typeof TeacherSchema.infer

export const TeacherResponseSchema = type({ 'data?': TeacherSchema }).configure({
  ref: 'TeacherResponse',
})

export type TeacherResponse = typeof TeacherResponseSchema.infer

export const TeachersResponseSchema = type({
  'data?': type(TeacherResponseSchema).array(),
}).configure({ ref: 'TeachersResponse' })

export type TeachersResponse = typeof TeachersResponseSchema.infer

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
  content: { 'application/json': { schema: resolver(BadRequestSchema) } },
  description: 'Bad Request',
}
export const InternalErrorResponse = {
  content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
  description: 'Internal Error',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(NotFoundSchema) } },
  description: 'Entity Not Found',
}
