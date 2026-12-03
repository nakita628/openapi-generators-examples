import * as z from 'zod'

export const BadRequestSchema = z.object({ message: z.string().exactOptional() })

export type BadRequest = z.infer<typeof BadRequestSchema>

export const CredentialsSchema = z.object({ district_username: z.string().exactOptional() })

export type Credentials = z.infer<typeof CredentialsSchema>

export const DistrictSchema = z.object({
  id: z.string().exactOptional(),
  mdr_number: z.string().nullable().exactOptional(),
  name: z.string().exactOptional(),
})

export type District = z.infer<typeof DistrictSchema>

export const NameSchema = z.object({
  first: z.string().nullable().exactOptional(),
  last: z.string().nullable().exactOptional(),
  middle: z.string().nullable().exactOptional(),
})

export type Name = z.infer<typeof NameSchema>

export const DistrictAdminSchema = z.object({
  district: z.string().exactOptional(),
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: NameSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type DistrictAdmin = z.infer<typeof DistrictAdminSchema>

export const DistrictAdminResponseSchema = z.object({ data: DistrictAdminSchema.exactOptional() })

export type DistrictAdminResponse = z.infer<typeof DistrictAdminResponseSchema>

export const DistrictAdminsResponseSchema = z.object({
  data: z.array(DistrictAdminSchema).exactOptional(),
})

export type DistrictAdminsResponse = z.infer<typeof DistrictAdminsResponseSchema>

export const DistrictResponseSchema = z.object({ data: DistrictSchema.exactOptional() })

export type DistrictResponse = z.infer<typeof DistrictResponseSchema>

export const DistrictStatusSchema = z.object({
  error: z.string().exactOptional(),
  id: z.string().exactOptional(),
  instant_login: z.boolean().exactOptional(),
  last_sync: z.string().nullable().exactOptional(),
  launch_date: z.string().exactOptional(),
  pause_end: z.string().nullable().exactOptional(),
  pause_start: z.string().nullable().exactOptional(),
  sis_type: z.string().exactOptional(),
  state: z.enum(['running', 'pending', 'error', 'paused']).exactOptional(),
})

export type DistrictStatus = z.infer<typeof DistrictStatusSchema>

export const DistrictStatusResponseSchema = z.object({ data: DistrictStatusSchema.exactOptional() })

export type DistrictStatusResponse = z.infer<typeof DistrictStatusResponseSchema>

export const DistrictStatusResponsesSchema = z.object({
  data: z.array(DistrictStatusResponseSchema).exactOptional(),
})

export type DistrictStatusResponses = z.infer<typeof DistrictStatusResponsesSchema>

export const DistrictsResponseSchema = z.object({
  data: z.array(DistrictResponseSchema).exactOptional(),
})

export type DistrictsResponse = z.infer<typeof DistrictsResponseSchema>

export const GradeLevelsResponseSchema = z.object({ data: z.array(z.string()).exactOptional() })

export type GradeLevelsResponse = z.infer<typeof GradeLevelsResponseSchema>

export const InternalErrorSchema = z.object({ message: z.string().exactOptional() })

export type InternalError = z.infer<typeof InternalErrorSchema>

export const LocationSchema = z.object({
  address: z.string().nullable().exactOptional(),
  city: z.string().nullable().exactOptional(),
  lat: z.string().nullable().exactOptional(),
  lon: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  zip: z.string().nullable().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const NotFoundSchema = z.object({ message: z.string().exactOptional() })

export type NotFound = z.infer<typeof NotFoundSchema>

export const PrincipalSchema = z.object({
  email: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Principal = z.infer<typeof PrincipalSchema>

export const SchoolSchema = z.object({
  created: z.string().exactOptional(),
  district: z.string().exactOptional(),
  high_grade: z
    .enum([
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
    ])
    .nullable()
    .exactOptional(),
  id: z.string().exactOptional(),
  last_modified: z.string().exactOptional(),
  location: LocationSchema.exactOptional(),
  low_grade: z
    .enum([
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
    ])
    .nullable()
    .exactOptional(),
  mdr_number: z.string().nullable().exactOptional(),
  name: z.string().exactOptional(),
  nces_id: z.string().nullable().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  principal: PrincipalSchema.exactOptional(),
  school_number: z.string().exactOptional(),
  sis_id: z.string().exactOptional(),
  state_id: z.string().nullable().exactOptional(),
})

export type School = z.infer<typeof SchoolSchema>

export const SchoolAdminSchema = z.object({
  credentials: CredentialsSchema.exactOptional(),
  district: z.string().exactOptional(),
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: NameSchema.exactOptional(),
  schools: z.array(z.string()).exactOptional(),
  staff_id: z.string().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type SchoolAdmin = z.infer<typeof SchoolAdminSchema>

export const SchoolAdminResponseSchema = z.object({ data: SchoolAdminSchema.exactOptional() })

export type SchoolAdminResponse = z.infer<typeof SchoolAdminResponseSchema>

export const SchoolAdminsResponseSchema = z.object({
  data: z.array(SchoolAdminResponseSchema).exactOptional(),
})

export type SchoolAdminsResponse = z.infer<typeof SchoolAdminsResponseSchema>

export const SchoolResponseSchema = z.object({ data: SchoolSchema.exactOptional() })

export type SchoolResponse = z.infer<typeof SchoolResponseSchema>

export const SchoolsResponseSchema = z.object({
  data: z.array(SchoolResponseSchema).exactOptional(),
})

export type SchoolsResponse = z.infer<typeof SchoolsResponseSchema>

export const TermSchema = z.object({
  end_date: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  start_date: z.string().nullable().exactOptional(),
})

export type Term = z.infer<typeof TermSchema>

export const SectionSchema = z.object({
  course_description: z.string().nullable().exactOptional(),
  course_name: z.string().nullable().exactOptional(),
  course_number: z.string().nullable().exactOptional(),
  created: z.string().exactOptional(),
  district: z.string().exactOptional(),
  grade: z
    .enum([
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
    ])
    .nullable()
    .exactOptional(),
  id: z.string().exactOptional(),
  last_modified: z.string().exactOptional(),
  name: z.string().exactOptional(),
  period: z.string().nullable().exactOptional(),
  school: z.string().exactOptional(),
  section_number: z.string().nullable().exactOptional(),
  sis_id: z.string().exactOptional(),
  students: z.array(z.string()).exactOptional(),
  subject: z
    .enum([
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
    ])
    .exactOptional(),
  teacher: z.string().nullable().exactOptional(),
  teachers: z.array(z.string()).exactOptional(),
  term: TermSchema.exactOptional(),
})

export type Section = z.infer<typeof SectionSchema>

export const SectionResponseSchema = z.object({ data: SectionSchema.exactOptional() })

export type SectionResponse = z.infer<typeof SectionResponseSchema>

export const SectionsResponseSchema = z.object({
  data: z.array(SectionResponseSchema).exactOptional(),
})

export type SectionsResponse = z.infer<typeof SectionsResponseSchema>

export const StudentSchema = z.object({
  created: z.string().exactOptional(),
  credentials: CredentialsSchema.exactOptional(),
  district: z.string().exactOptional(),
  dob: z
    .string()
    .regex(/(?:[0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})/)
    .nullable()
    .exactOptional(),
  ell_status: z.enum(['Y', 'N', '']).nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  gender: z.enum(['M', 'F', '']).nullable().exactOptional(),
  grade: z
    .enum([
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
    ])
    .nullable()
    .exactOptional(),
  graduation_year: z.string().nullable().exactOptional(),
  hispanic_ethnicity: z.enum(['Y', 'N', '']).nullable().exactOptional(),
  id: z.string().exactOptional(),
  last_modified: z.string().exactOptional(),
  location: LocationSchema.exactOptional(),
  name: NameSchema.exactOptional(),
  race: z
    .enum([
      'Caucasian',
      'Asian',
      'Black or African American',
      'American Indian',
      'Hawaiian or Other Pacific Islander',
      'Two or More Races',
      'Unknown',
      '',
    ])
    .nullable()
    .exactOptional(),
  school: z.string().exactOptional(),
  schools: z.array(z.string()).exactOptional(),
  sis_id: z.string().exactOptional(),
  state_id: z.string().nullable().exactOptional(),
  student_number: z.string().nullable().exactOptional(),
})

export type Student = z.infer<typeof StudentSchema>

export const StudentContactSchema = z.object({
  district: z.string().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  phone: z.string().nullable().exactOptional(),
  phone_type: z.string().nullable().exactOptional(),
  relationship: z.string().nullable().exactOptional(),
  sis_id: z.string().nullable().exactOptional(),
  student: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type StudentContact = z.infer<typeof StudentContactSchema>

export const StudentContactResponseSchema = z.object({ data: StudentContactSchema.exactOptional() })

export type StudentContactResponse = z.infer<typeof StudentContactResponseSchema>

export const StudentContactsForStudentResponseSchema = z.object({
  data: z.array(StudentContactSchema).exactOptional(),
})

export type StudentContactsForStudentResponse = z.infer<
  typeof StudentContactsForStudentResponseSchema
>

export const StudentContactsResponseSchema = z.object({
  data: z.array(StudentContactResponseSchema).exactOptional(),
})

export type StudentContactsResponse = z.infer<typeof StudentContactsResponseSchema>

export const StudentResponseSchema = z.object({ data: StudentSchema.exactOptional() })

export type StudentResponse = z.infer<typeof StudentResponseSchema>

export const StudentsResponseSchema = z.object({
  data: z.array(StudentResponseSchema).exactOptional(),
})

export type StudentsResponse = z.infer<typeof StudentsResponseSchema>

export const TeacherSchema = z.object({
  created: z.string().exactOptional(),
  credentials: CredentialsSchema.exactOptional(),
  district: z.string().exactOptional(),
  email: z.string().nullable().exactOptional(),
  id: z.string().exactOptional(),
  last_modified: z.string().exactOptional(),
  name: NameSchema.exactOptional(),
  school: z.string().exactOptional(),
  schools: z.array(z.string()).exactOptional(),
  sis_id: z.string().exactOptional(),
  state_id: z.string().nullable().exactOptional(),
  teacher_number: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type Teacher = z.infer<typeof TeacherSchema>

export const TeacherResponseSchema = z.object({ data: TeacherSchema.exactOptional() })

export type TeacherResponse = z.infer<typeof TeacherResponseSchema>

export const TeachersResponseSchema = z.object({
  data: z.array(TeacherResponseSchema).exactOptional(),
})

export type TeachersResponse = z.infer<typeof TeachersResponseSchema>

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
