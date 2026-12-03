import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BadRequestSchema = v.pipe(
  v.partial(v.object({ message: v.string() })),
  v.metadata({ ref: 'BadRequest' }),
)

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const CredentialsSchema = v.pipe(
  v.partial(v.object({ district_username: v.string() })),
  v.metadata({ ref: 'Credentials' }),
)

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const DistrictSchema = v.pipe(
  v.partial(v.object({ id: v.string(), mdr_number: v.nullable(v.string()), name: v.string() })),
  v.metadata({ ref: 'District' }),
)

export type District = v.InferOutput<typeof DistrictSchema>

export const NameSchema = v.pipe(
  v.partial(
    v.object({
      first: v.nullable(v.string()),
      last: v.nullable(v.string()),
      middle: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DistrictAdminSchema = v.pipe(
  v.partial(
    v.object({
      district: v.string(),
      email: v.string(),
      id: v.string(),
      name: NameSchema,
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DistrictAdmin' }),
)

export type DistrictAdmin = v.InferOutput<typeof DistrictAdminSchema>

export const DistrictAdminResponseSchema = v.pipe(
  v.partial(v.object({ data: DistrictAdminSchema })),
  v.metadata({ ref: 'DistrictAdminResponse' }),
)

export type DistrictAdminResponse = v.InferOutput<typeof DistrictAdminResponseSchema>

export const DistrictAdminsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(DistrictAdminSchema) })),
  v.metadata({ ref: 'DistrictAdminsResponse' }),
)

export type DistrictAdminsResponse = v.InferOutput<typeof DistrictAdminsResponseSchema>

export const DistrictResponseSchema = v.pipe(
  v.partial(v.object({ data: DistrictSchema })),
  v.metadata({ ref: 'DistrictResponse' }),
)

export type DistrictResponse = v.InferOutput<typeof DistrictResponseSchema>

export const DistrictStatusSchema = v.pipe(
  v.partial(
    v.object({
      error: v.string(),
      id: v.string(),
      instant_login: v.boolean(),
      last_sync: v.nullable(v.string()),
      launch_date: v.string(),
      pause_end: v.nullable(v.string()),
      pause_start: v.nullable(v.string()),
      sis_type: v.string(),
      state: v.picklist(['running', 'pending', 'error', 'paused']),
    }),
  ),
  v.metadata({ ref: 'DistrictStatus' }),
)

export type DistrictStatus = v.InferOutput<typeof DistrictStatusSchema>

export const DistrictStatusResponseSchema = v.pipe(
  v.partial(v.object({ data: DistrictStatusSchema })),
  v.metadata({ ref: 'DistrictStatusResponse' }),
)

export type DistrictStatusResponse = v.InferOutput<typeof DistrictStatusResponseSchema>

export const DistrictStatusResponsesSchema = v.pipe(
  v.partial(v.object({ data: v.array(DistrictStatusResponseSchema) })),
  v.metadata({ ref: 'DistrictStatusResponses' }),
)

export type DistrictStatusResponses = v.InferOutput<typeof DistrictStatusResponsesSchema>

export const DistrictsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(DistrictResponseSchema) })),
  v.metadata({ ref: 'DistrictsResponse' }),
)

export type DistrictsResponse = v.InferOutput<typeof DistrictsResponseSchema>

export const GradeLevelsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(v.string()) })),
  v.metadata({ ref: 'GradeLevelsResponse' }),
)

export type GradeLevelsResponse = v.InferOutput<typeof GradeLevelsResponseSchema>

export const InternalErrorSchema = v.pipe(
  v.partial(v.object({ message: v.string() })),
  v.metadata({ ref: 'InternalError' }),
)

export type InternalError = v.InferOutput<typeof InternalErrorSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      address: v.nullable(v.string()),
      city: v.nullable(v.string()),
      lat: v.nullable(v.string()),
      lon: v.nullable(v.string()),
      state: v.nullable(v.string()),
      zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const NotFoundSchema = v.pipe(
  v.partial(v.object({ message: v.string() })),
  v.metadata({ ref: 'NotFound' }),
)

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const PrincipalSchema = v.pipe(
  v.partial(v.object({ email: v.nullable(v.string()), name: v.nullable(v.string()) })),
  v.metadata({ ref: 'Principal' }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const SchoolSchema = v.pipe(
  v.partial(
    v.object({
      created: v.string(),
      district: v.string(),
      high_grade: v.nullable(
        v.picklist([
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
      id: v.string(),
      last_modified: v.string(),
      location: LocationSchema,
      low_grade: v.nullable(
        v.picklist([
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
      mdr_number: v.nullable(v.string()),
      name: v.string(),
      nces_id: v.nullable(v.string()),
      phone: v.nullable(v.string()),
      principal: PrincipalSchema,
      school_number: v.string(),
      sis_id: v.string(),
      state_id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'School' }),
)

export type School = v.InferOutput<typeof SchoolSchema>

export const SchoolAdminSchema = v.pipe(
  v.partial(
    v.object({
      credentials: CredentialsSchema,
      district: v.string(),
      email: v.string(),
      id: v.string(),
      name: NameSchema,
      schools: v.array(v.string()),
      staff_id: v.string(),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SchoolAdmin' }),
)

export type SchoolAdmin = v.InferOutput<typeof SchoolAdminSchema>

export const SchoolAdminResponseSchema = v.pipe(
  v.partial(v.object({ data: SchoolAdminSchema })),
  v.metadata({ ref: 'SchoolAdminResponse' }),
)

export type SchoolAdminResponse = v.InferOutput<typeof SchoolAdminResponseSchema>

export const SchoolAdminsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(SchoolAdminResponseSchema) })),
  v.metadata({ ref: 'SchoolAdminsResponse' }),
)

export type SchoolAdminsResponse = v.InferOutput<typeof SchoolAdminsResponseSchema>

export const SchoolResponseSchema = v.pipe(
  v.partial(v.object({ data: SchoolSchema })),
  v.metadata({ ref: 'SchoolResponse' }),
)

export type SchoolResponse = v.InferOutput<typeof SchoolResponseSchema>

export const SchoolsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(SchoolResponseSchema) })),
  v.metadata({ ref: 'SchoolsResponse' }),
)

export type SchoolsResponse = v.InferOutput<typeof SchoolsResponseSchema>

export const TermSchema = v.pipe(
  v.partial(
    v.object({
      end_date: v.nullable(v.string()),
      name: v.nullable(v.string()),
      start_date: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Term' }),
)

export type Term = v.InferOutput<typeof TermSchema>

export const SectionSchema = v.pipe(
  v.partial(
    v.object({
      course_description: v.nullable(v.string()),
      course_name: v.nullable(v.string()),
      course_number: v.nullable(v.string()),
      created: v.string(),
      district: v.string(),
      grade: v.nullable(
        v.picklist([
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
      id: v.string(),
      last_modified: v.string(),
      name: v.string(),
      period: v.nullable(v.string()),
      school: v.string(),
      section_number: v.nullable(v.string()),
      sis_id: v.string(),
      students: v.array(v.string()),
      subject: v.picklist([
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
      teacher: v.nullable(v.string()),
      teachers: v.array(v.string()),
      term: TermSchema,
    }),
  ),
  v.metadata({ ref: 'Section' }),
)

export type Section = v.InferOutput<typeof SectionSchema>

export const SectionResponseSchema = v.pipe(
  v.partial(v.object({ data: SectionSchema })),
  v.metadata({ ref: 'SectionResponse' }),
)

export type SectionResponse = v.InferOutput<typeof SectionResponseSchema>

export const SectionsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(SectionResponseSchema) })),
  v.metadata({ ref: 'SectionsResponse' }),
)

export type SectionsResponse = v.InferOutput<typeof SectionsResponseSchema>

export const StudentSchema = v.pipe(
  v.partial(
    v.object({
      created: v.string(),
      credentials: CredentialsSchema,
      district: v.string(),
      dob: v.nullable(v.pipe(v.string(), v.regex(/(?:[0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})/))),
      ell_status: v.nullable(v.picklist(['Y', 'N', ''])),
      email: v.nullable(v.string()),
      gender: v.nullable(v.picklist(['M', 'F', ''])),
      grade: v.nullable(
        v.picklist([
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
      graduation_year: v.nullable(v.string()),
      hispanic_ethnicity: v.nullable(v.picklist(['Y', 'N', ''])),
      id: v.string(),
      last_modified: v.string(),
      location: LocationSchema,
      name: NameSchema,
      race: v.nullable(
        v.picklist([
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
      school: v.string(),
      schools: v.array(v.string()),
      sis_id: v.string(),
      state_id: v.nullable(v.string()),
      student_number: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Student' }),
)

export type Student = v.InferOutput<typeof StudentSchema>

export const StudentContactSchema = v.pipe(
  v.partial(
    v.object({
      district: v.string(),
      email: v.nullable(v.string()),
      id: v.string(),
      name: v.string(),
      phone: v.nullable(v.string()),
      phone_type: v.nullable(v.string()),
      relationship: v.nullable(v.string()),
      sis_id: v.nullable(v.string()),
      student: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'StudentContact' }),
)

export type StudentContact = v.InferOutput<typeof StudentContactSchema>

export const StudentContactResponseSchema = v.pipe(
  v.partial(v.object({ data: StudentContactSchema })),
  v.metadata({ ref: 'StudentContactResponse' }),
)

export type StudentContactResponse = v.InferOutput<typeof StudentContactResponseSchema>

export const StudentContactsForStudentResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(StudentContactSchema) })),
  v.metadata({ ref: 'StudentContactsForStudentResponse' }),
)

export type StudentContactsForStudentResponse = v.InferOutput<
  typeof StudentContactsForStudentResponseSchema
>

export const StudentContactsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(StudentContactResponseSchema) })),
  v.metadata({ ref: 'StudentContactsResponse' }),
)

export type StudentContactsResponse = v.InferOutput<typeof StudentContactsResponseSchema>

export const StudentResponseSchema = v.pipe(
  v.partial(v.object({ data: StudentSchema })),
  v.metadata({ ref: 'StudentResponse' }),
)

export type StudentResponse = v.InferOutput<typeof StudentResponseSchema>

export const StudentsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(StudentResponseSchema) })),
  v.metadata({ ref: 'StudentsResponse' }),
)

export type StudentsResponse = v.InferOutput<typeof StudentsResponseSchema>

export const TeacherSchema = v.pipe(
  v.partial(
    v.object({
      created: v.string(),
      credentials: CredentialsSchema,
      district: v.string(),
      email: v.nullable(v.string()),
      id: v.string(),
      last_modified: v.string(),
      name: NameSchema,
      school: v.string(),
      schools: v.array(v.string()),
      sis_id: v.string(),
      state_id: v.nullable(v.string()),
      teacher_number: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Teacher' }),
)

export type Teacher = v.InferOutput<typeof TeacherSchema>

export const TeacherResponseSchema = v.pipe(
  v.partial(v.object({ data: TeacherSchema })),
  v.metadata({ ref: 'TeacherResponse' }),
)

export type TeacherResponse = v.InferOutput<typeof TeacherResponseSchema>

export const TeachersResponseSchema = v.pipe(
  v.partial(v.object({ data: v.array(TeacherResponseSchema) })),
  v.metadata({ ref: 'TeachersResponse' }),
)

export type TeachersResponse = v.InferOutput<typeof TeachersResponseSchema>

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
