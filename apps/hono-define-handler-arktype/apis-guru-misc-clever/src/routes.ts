import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BadRequestSchema = type({ 'message?': 'string' })

export type BadRequest = typeof BadRequestSchema.infer

export const CredentialsSchema = type({ 'district_username?': 'string' })

export type Credentials = typeof CredentialsSchema.infer

export const DistrictSchema = type({
  'id?': 'string',
  'mdr_number?': 'string | null',
  'name?': 'string',
})

export type District = typeof DistrictSchema.infer

export const NameSchema = type({
  'first?': 'string | null',
  'last?': 'string | null',
  'middle?': 'string | null',
})

export type Name = typeof NameSchema.infer

export const DistrictAdminSchema = type({
  'district?': 'string',
  'email?': 'string',
  'id?': 'string',
  'name?': NameSchema,
  'title?': 'string | null',
})

export type DistrictAdmin = typeof DistrictAdminSchema.infer

export const DistrictAdminResponseSchema = type({ 'data?': DistrictAdminSchema })

export type DistrictAdminResponse = typeof DistrictAdminResponseSchema.infer

export const DistrictAdminsResponseSchema = type({ 'data?': type(DistrictAdminSchema).array() })

export type DistrictAdminsResponse = typeof DistrictAdminsResponseSchema.infer

export const DistrictResponseSchema = type({ 'data?': DistrictSchema })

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
})

export type DistrictStatus = typeof DistrictStatusSchema.infer

export const DistrictStatusResponseSchema = type({ 'data?': DistrictStatusSchema })

export type DistrictStatusResponse = typeof DistrictStatusResponseSchema.infer

export const DistrictStatusResponsesSchema = type({
  'data?': type(DistrictStatusResponseSchema).array(),
})

export type DistrictStatusResponses = typeof DistrictStatusResponsesSchema.infer

export const DistrictsResponseSchema = type({ 'data?': type(DistrictResponseSchema).array() })

export type DistrictsResponse = typeof DistrictsResponseSchema.infer

export const GradeLevelsResponseSchema = type({ 'data?': 'string[]' })

export type GradeLevelsResponse = typeof GradeLevelsResponseSchema.infer

export const InternalErrorSchema = type({ 'message?': 'string' })

export type InternalError = typeof InternalErrorSchema.infer

export const LocationSchema = type({
  'address?': 'string | null',
  'city?': 'string | null',
  'lat?': 'string | null',
  'lon?': 'string | null',
  'state?': 'string | null',
  'zip?': 'string | null',
})

export type Location = typeof LocationSchema.infer

export const NotFoundSchema = type({ 'message?': 'string' })

export type NotFound = typeof NotFoundSchema.infer

export const PrincipalSchema = type({ 'email?': 'string | null', 'name?': 'string | null' })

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
})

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
})

export type SchoolAdmin = typeof SchoolAdminSchema.infer

export const SchoolAdminResponseSchema = type({ 'data?': SchoolAdminSchema })

export type SchoolAdminResponse = typeof SchoolAdminResponseSchema.infer

export const SchoolAdminsResponseSchema = type({ 'data?': type(SchoolAdminResponseSchema).array() })

export type SchoolAdminsResponse = typeof SchoolAdminsResponseSchema.infer

export const SchoolResponseSchema = type({ 'data?': SchoolSchema })

export type SchoolResponse = typeof SchoolResponseSchema.infer

export const SchoolsResponseSchema = type({ 'data?': type(SchoolResponseSchema).array() })

export type SchoolsResponse = typeof SchoolsResponseSchema.infer

export const TermSchema = type({
  'end_date?': 'string | null',
  'name?': 'string | null',
  'start_date?': 'string | null',
})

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
})

export type Section = typeof SectionSchema.infer

export const SectionResponseSchema = type({ 'data?': SectionSchema })

export type SectionResponse = typeof SectionResponseSchema.infer

export const SectionsResponseSchema = type({ 'data?': type(SectionResponseSchema).array() })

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
})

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
})

export type StudentContact = typeof StudentContactSchema.infer

export const StudentContactResponseSchema = type({ 'data?': StudentContactSchema })

export type StudentContactResponse = typeof StudentContactResponseSchema.infer

export const StudentContactsForStudentResponseSchema = type({
  'data?': type(StudentContactSchema).array(),
})

export type StudentContactsForStudentResponse = typeof StudentContactsForStudentResponseSchema.infer

export const StudentContactsResponseSchema = type({
  'data?': type(StudentContactResponseSchema).array(),
})

export type StudentContactsResponse = typeof StudentContactsResponseSchema.infer

export const StudentResponseSchema = type({ 'data?': StudentSchema })

export type StudentResponse = typeof StudentResponseSchema.infer

export const StudentsResponseSchema = type({ 'data?': type(StudentResponseSchema).array() })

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
})

export type Teacher = typeof TeacherSchema.infer

export const TeacherResponseSchema = type({ 'data?': TeacherSchema })

export type TeacherResponse = typeof TeacherResponseSchema.infer

export const TeachersResponseSchema = type({ 'data?': type(TeacherResponseSchema).array() })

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
  content: { 'application/json': { schema: BadRequestSchema } },
  description: 'Bad Request',
}
export const InternalErrorResponse = {
  content: { 'application/json': { schema: InternalErrorSchema } },
  description: 'Internal Error',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: NotFoundSchema } },
  description: 'Entity Not Found',
}

export const getContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentContactsResponseSchema['~standard'] },
})

export const getContactsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StudentContactResponseSchema['~standard'] },
})

export const getContactsIdDistrictHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getContactsIdStudentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StudentResponseSchema['~standard'] },
})

export const getDistrictAdminsHandler = defineHandler({
  query: {
    '~standard': type({
      'starting_after?': 'string',
      'ending_before?': 'string',
      'show_links?': 'string',
    })['~standard'],
  },
  response: { '~standard': DistrictAdminsResponseSchema['~standard'] },
})

export const getDistrictAdminsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictAdminResponseSchema['~standard'] },
})

export const getDistrictsHandler = defineHandler({
  response: { '~standard': DistrictsResponseSchema['~standard'] },
})

export const getDistrictsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getDistrictsIdAdminsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictAdminsResponseSchema['~standard'] },
})

export const getDistrictsIdSchoolsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SchoolsResponseSchema['~standard'] },
})

export const getDistrictsIdSectionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SectionsResponseSchema['~standard'] },
})

export const getDistrictsIdStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictStatusResponsesSchema['~standard'] },
})

export const getDistrictsIdStudentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentsResponseSchema['~standard'] },
})

export const getDistrictsIdTeachersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeachersResponseSchema['~standard'] },
})

export const getSchoolAdminsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SchoolAdminsResponseSchema['~standard'] },
})

export const getSchoolAdminsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': SchoolAdminResponseSchema['~standard'] },
})

export const getSchoolAdminsIdSchoolsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': SchoolsResponseSchema['~standard'] },
})

export const getSchoolsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SchoolsResponseSchema['~standard'] },
})

export const getSchoolsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SchoolResponseSchema['~standard'] },
})

export const getSchoolsIdDistrictHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getSchoolsIdSectionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SectionsResponseSchema['~standard'] },
})

export const getSchoolsIdStudentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentsResponseSchema['~standard'] },
})

export const getSchoolsIdTeachersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeachersResponseSchema['~standard'] },
})

export const getSectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': SectionsResponseSchema['~standard'] },
})

export const getSectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SectionResponseSchema['~standard'] },
})

export const getSectionsIdDistrictHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getSectionsIdSchoolHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SchoolResponseSchema['~standard'] },
})

export const getSectionsIdStudentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentsResponseSchema['~standard'] },
})

export const getSectionsIdTeacherHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TeacherResponseSchema['~standard'] },
})

export const getSectionsIdTeachersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeachersResponseSchema['~standard'] },
})

export const getStudentsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentsResponseSchema['~standard'] },
})

export const getStudentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': StudentResponseSchema['~standard'] },
})

export const getStudentsIdContactsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': StudentContactsForStudentResponseSchema['~standard'] },
})

export const getStudentsIdDistrictHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getStudentsIdSchoolHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SchoolResponseSchema['~standard'] },
})

export const getStudentsIdSectionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': SectionsResponseSchema['~standard'] },
})

export const getStudentsIdTeachersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeachersResponseSchema['~standard'] },
})

export const getTeachersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
      'where?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeachersResponseSchema['~standard'] },
})

export const getTeachersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': TeacherResponseSchema['~standard'] },
})

export const getTeachersIdDistrictHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DistrictResponseSchema['~standard'] },
})

export const getTeachersIdGradeLevelsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GradeLevelsResponseSchema['~standard'] },
})

export const getTeachersIdSchoolHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SchoolResponseSchema['~standard'] },
})

export const getTeachersIdSectionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': SectionsResponseSchema['~standard'] },
})

export const getTeachersIdStudentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': 'string',
      'ending_before?': 'string',
    })['~standard'],
  },
  response: { '~standard': StudentsResponseSchema['~standard'] },
})
