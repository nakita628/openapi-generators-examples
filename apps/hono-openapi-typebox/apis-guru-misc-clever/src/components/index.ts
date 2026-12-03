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

export const BadRequestSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'BadRequest' },
)

export type BadRequest = Static<typeof BadRequestSchema>

export const CredentialsSchema = Type.Object(
  { district_username: Type.Optional(Type.String()) },
  { ref: 'Credentials' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const DistrictSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    mdr_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
  },
  { ref: 'District' },
)

export type District = Static<typeof DistrictSchema>

export const NameSchema = Type.Object(
  {
    first: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    middle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Name' },
)

export type Name = Static<typeof NameSchema>

export const DistrictAdminSchema = Type.Object(
  {
    district: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(NameSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DistrictAdmin' },
)

export type DistrictAdmin = Static<typeof DistrictAdminSchema>

export const DistrictAdminResponseSchema = Type.Object(
  { data: Type.Optional(DistrictAdminSchema) },
  { ref: 'DistrictAdminResponse' },
)

export type DistrictAdminResponse = Static<typeof DistrictAdminResponseSchema>

export const DistrictAdminsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(DistrictAdminSchema)) },
  { ref: 'DistrictAdminsResponse' },
)

export type DistrictAdminsResponse = Static<typeof DistrictAdminsResponseSchema>

export const DistrictResponseSchema = Type.Object(
  { data: Type.Optional(DistrictSchema) },
  { ref: 'DistrictResponse' },
)

export type DistrictResponse = Static<typeof DistrictResponseSchema>

export const DistrictStatusSchema = Type.Object(
  {
    error: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    instant_login: Type.Optional(Type.Boolean()),
    last_sync: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    launch_date: Type.Optional(Type.String()),
    pause_end: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pause_start: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sis_type: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Union([
        Type.Literal('running'),
        Type.Literal('pending'),
        Type.Literal('error'),
        Type.Literal('paused'),
      ]),
    ),
  },
  { ref: 'DistrictStatus' },
)

export type DistrictStatus = Static<typeof DistrictStatusSchema>

export const DistrictStatusResponseSchema = Type.Object(
  { data: Type.Optional(DistrictStatusSchema) },
  { ref: 'DistrictStatusResponse' },
)

export type DistrictStatusResponse = Static<typeof DistrictStatusResponseSchema>

export const DistrictStatusResponsesSchema = Type.Object(
  { data: Type.Optional(Type.Array(DistrictStatusResponseSchema)) },
  { ref: 'DistrictStatusResponses' },
)

export type DistrictStatusResponses = Static<typeof DistrictStatusResponsesSchema>

export const DistrictsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(DistrictResponseSchema)) },
  { ref: 'DistrictsResponse' },
)

export type DistrictsResponse = Static<typeof DistrictsResponseSchema>

export const GradeLevelsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.String())) },
  { ref: 'GradeLevelsResponse' },
)

export type GradeLevelsResponse = Static<typeof GradeLevelsResponseSchema>

export const InternalErrorSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'InternalError' },
)

export type InternalError = Static<typeof InternalErrorSchema>

export const LocationSchema = Type.Object(
  {
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const NotFoundSchema = Type.Object(
  { message: Type.Optional(Type.String()) },
  { ref: 'NotFound' },
)

export type NotFound = Static<typeof NotFoundSchema>

export const PrincipalSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Principal' },
)

export type Principal = Static<typeof PrincipalSchema>

export const SchoolSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    district: Type.Optional(Type.String()),
    high_grade: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('12'),
          Type.Literal('PreKindergarten'),
          Type.Literal('Kindergarten'),
          Type.Literal('PostGraduate'),
          Type.Literal('Other'),
        ]),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    last_modified: Type.Optional(Type.String()),
    location: Type.Optional(LocationSchema),
    low_grade: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('12'),
          Type.Literal('PreKindergarten'),
          Type.Literal('Kindergarten'),
          Type.Literal('PostGraduate'),
          Type.Literal('Other'),
        ]),
        Type.Null(),
      ]),
    ),
    mdr_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.String()),
    nces_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    principal: Type.Optional(PrincipalSchema),
    school_number: Type.Optional(Type.String()),
    sis_id: Type.Optional(Type.String()),
    state_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'School' },
)

export type School = Static<typeof SchoolSchema>

export const SchoolAdminSchema = Type.Object(
  {
    credentials: Type.Optional(CredentialsSchema),
    district: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(NameSchema),
    schools: Type.Optional(Type.Array(Type.String())),
    staff_id: Type.Optional(Type.String()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SchoolAdmin' },
)

export type SchoolAdmin = Static<typeof SchoolAdminSchema>

export const SchoolAdminResponseSchema = Type.Object(
  { data: Type.Optional(SchoolAdminSchema) },
  { ref: 'SchoolAdminResponse' },
)

export type SchoolAdminResponse = Static<typeof SchoolAdminResponseSchema>

export const SchoolAdminsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SchoolAdminResponseSchema)) },
  { ref: 'SchoolAdminsResponse' },
)

export type SchoolAdminsResponse = Static<typeof SchoolAdminsResponseSchema>

export const SchoolResponseSchema = Type.Object(
  { data: Type.Optional(SchoolSchema) },
  { ref: 'SchoolResponse' },
)

export type SchoolResponse = Static<typeof SchoolResponseSchema>

export const SchoolsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SchoolResponseSchema)) },
  { ref: 'SchoolsResponse' },
)

export type SchoolsResponse = Static<typeof SchoolsResponseSchema>

export const TermSchema = Type.Object(
  {
    end_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    start_date: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Term' },
)

export type Term = Static<typeof TermSchema>

export const SectionSchema = Type.Object(
  {
    course_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    course_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    course_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.Optional(Type.String()),
    district: Type.Optional(Type.String()),
    grade: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('12'),
          Type.Literal('PreKindergarten'),
          Type.Literal('Kindergarten'),
          Type.Literal('PostGraduate'),
          Type.Literal('Other'),
        ]),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    last_modified: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    school: Type.Optional(Type.String()),
    section_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sis_id: Type.Optional(Type.String()),
    students: Type.Optional(Type.Array(Type.String())),
    subject: Type.Optional(
      Type.Union([
        Type.Literal('english/language arts'),
        Type.Literal('math'),
        Type.Literal('science'),
        Type.Literal('social studies'),
        Type.Literal('language'),
        Type.Literal('homeroom/advisory'),
        Type.Literal('interventions/online learning'),
        Type.Literal('technology and engineering'),
        Type.Literal('PE and health'),
        Type.Literal('arts and music'),
        Type.Literal('other'),
      ]),
    ),
    teacher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teachers: Type.Optional(Type.Array(Type.String())),
    term: Type.Optional(TermSchema),
  },
  { ref: 'Section' },
)

export type Section = Static<typeof SectionSchema>

export const SectionResponseSchema = Type.Object(
  { data: Type.Optional(SectionSchema) },
  { ref: 'SectionResponse' },
)

export type SectionResponse = Static<typeof SectionResponseSchema>

export const SectionsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SectionResponseSchema)) },
  { ref: 'SectionsResponse' },
)

export type SectionsResponse = Static<typeof SectionsResponseSchema>

export const StudentSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    credentials: Type.Optional(CredentialsSchema),
    district: Type.Optional(Type.String()),
    dob: Type.Optional(
      Type.Union([Type.String({ pattern: '(?:[0-9]{1,2})/([0-9]{1,2})/([0-9]{4})' }), Type.Null()]),
    ),
    ell_status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')]),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    gender: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('M'), Type.Literal('F'), Type.Literal('')]),
        Type.Null(),
      ]),
    ),
    grade: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
          Type.Literal('8'),
          Type.Literal('9'),
          Type.Literal('10'),
          Type.Literal('11'),
          Type.Literal('12'),
          Type.Literal('PreKindergarten'),
          Type.Literal('Kindergarten'),
          Type.Literal('PostGraduate'),
          Type.Literal('Other'),
        ]),
        Type.Null(),
      ]),
    ),
    graduation_year: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hispanic_ethnicity: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')]),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String()),
    last_modified: Type.Optional(Type.String()),
    location: Type.Optional(LocationSchema),
    name: Type.Optional(NameSchema),
    race: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('Caucasian'),
          Type.Literal('Asian'),
          Type.Literal('Black or African American'),
          Type.Literal('American Indian'),
          Type.Literal('Hawaiian or Other Pacific Islander'),
          Type.Literal('Two or More Races'),
          Type.Literal('Unknown'),
          Type.Literal(''),
        ]),
        Type.Null(),
      ]),
    ),
    school: Type.Optional(Type.String()),
    schools: Type.Optional(Type.Array(Type.String())),
    sis_id: Type.Optional(Type.String()),
    state_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    student_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Student' },
)

export type Student = Static<typeof StudentSchema>

export const StudentContactSchema = Type.Object(
  {
    district: Type.Optional(Type.String()),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    phone_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relationship: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sis_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    student: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'StudentContact' },
)

export type StudentContact = Static<typeof StudentContactSchema>

export const StudentContactResponseSchema = Type.Object(
  { data: Type.Optional(StudentContactSchema) },
  { ref: 'StudentContactResponse' },
)

export type StudentContactResponse = Static<typeof StudentContactResponseSchema>

export const StudentContactsForStudentResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(StudentContactSchema)) },
  { ref: 'StudentContactsForStudentResponse' },
)

export type StudentContactsForStudentResponse = Static<
  typeof StudentContactsForStudentResponseSchema
>

export const StudentContactsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(StudentContactResponseSchema)) },
  { ref: 'StudentContactsResponse' },
)

export type StudentContactsResponse = Static<typeof StudentContactsResponseSchema>

export const StudentResponseSchema = Type.Object(
  { data: Type.Optional(StudentSchema) },
  { ref: 'StudentResponse' },
)

export type StudentResponse = Static<typeof StudentResponseSchema>

export const StudentsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(StudentResponseSchema)) },
  { ref: 'StudentsResponse' },
)

export type StudentsResponse = Static<typeof StudentsResponseSchema>

export const TeacherSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    credentials: Type.Optional(CredentialsSchema),
    district: Type.Optional(Type.String()),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.String()),
    last_modified: Type.Optional(Type.String()),
    name: Type.Optional(NameSchema),
    school: Type.Optional(Type.String()),
    schools: Type.Optional(Type.Array(Type.String())),
    sis_id: Type.Optional(Type.String()),
    state_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    teacher_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Teacher' },
)

export type Teacher = Static<typeof TeacherSchema>

export const TeacherResponseSchema = Type.Object(
  { data: Type.Optional(TeacherSchema) },
  { ref: 'TeacherResponse' },
)

export type TeacherResponse = Static<typeof TeacherResponseSchema>

export const TeachersResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(TeacherResponseSchema)) },
  { ref: 'TeachersResponse' },
)

export type TeachersResponse = Static<typeof TeachersResponseSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) } },
  description: 'Bad Request',
}
export const InternalErrorResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InternalErrorSchema)) } },
  description: 'Internal Error',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
  description: 'Entity Not Found',
}
