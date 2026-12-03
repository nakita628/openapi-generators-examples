import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BadRequestSchema = v.partial(v.object({ message: v.string() }))

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const CredentialsSchema = v.partial(v.object({ district_username: v.string() }))

export type Credentials = v.InferOutput<typeof CredentialsSchema>

export const DistrictSchema = v.partial(
  v.object({ id: v.string(), mdr_number: v.nullable(v.string()), name: v.string() }),
)

export type District = v.InferOutput<typeof DistrictSchema>

export const NameSchema = v.partial(
  v.object({
    first: v.nullable(v.string()),
    last: v.nullable(v.string()),
    middle: v.nullable(v.string()),
  }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DistrictAdminSchema = v.partial(
  v.object({
    district: v.string(),
    email: v.string(),
    id: v.string(),
    name: NameSchema,
    title: v.nullable(v.string()),
  }),
)

export type DistrictAdmin = v.InferOutput<typeof DistrictAdminSchema>

export const DistrictAdminResponseSchema = v.partial(v.object({ data: DistrictAdminSchema }))

export type DistrictAdminResponse = v.InferOutput<typeof DistrictAdminResponseSchema>

export const DistrictAdminsResponseSchema = v.partial(
  v.object({ data: v.array(DistrictAdminSchema) }),
)

export type DistrictAdminsResponse = v.InferOutput<typeof DistrictAdminsResponseSchema>

export const DistrictResponseSchema = v.partial(v.object({ data: DistrictSchema }))

export type DistrictResponse = v.InferOutput<typeof DistrictResponseSchema>

export const DistrictStatusSchema = v.partial(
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
)

export type DistrictStatus = v.InferOutput<typeof DistrictStatusSchema>

export const DistrictStatusResponseSchema = v.partial(v.object({ data: DistrictStatusSchema }))

export type DistrictStatusResponse = v.InferOutput<typeof DistrictStatusResponseSchema>

export const DistrictStatusResponsesSchema = v.partial(
  v.object({ data: v.array(DistrictStatusResponseSchema) }),
)

export type DistrictStatusResponses = v.InferOutput<typeof DistrictStatusResponsesSchema>

export const DistrictsResponseSchema = v.partial(
  v.object({ data: v.array(DistrictResponseSchema) }),
)

export type DistrictsResponse = v.InferOutput<typeof DistrictsResponseSchema>

export const GradeLevelsResponseSchema = v.partial(v.object({ data: v.array(v.string()) }))

export type GradeLevelsResponse = v.InferOutput<typeof GradeLevelsResponseSchema>

export const InternalErrorSchema = v.partial(v.object({ message: v.string() }))

export type InternalError = v.InferOutput<typeof InternalErrorSchema>

export const LocationSchema = v.partial(
  v.object({
    address: v.nullable(v.string()),
    city: v.nullable(v.string()),
    lat: v.nullable(v.string()),
    lon: v.nullable(v.string()),
    state: v.nullable(v.string()),
    zip: v.nullable(v.string()),
  }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const NotFoundSchema = v.partial(v.object({ message: v.string() }))

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const PrincipalSchema = v.partial(
  v.object({ email: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const SchoolSchema = v.partial(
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
)

export type School = v.InferOutput<typeof SchoolSchema>

export const SchoolAdminSchema = v.partial(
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
)

export type SchoolAdmin = v.InferOutput<typeof SchoolAdminSchema>

export const SchoolAdminResponseSchema = v.partial(v.object({ data: SchoolAdminSchema }))

export type SchoolAdminResponse = v.InferOutput<typeof SchoolAdminResponseSchema>

export const SchoolAdminsResponseSchema = v.partial(
  v.object({ data: v.array(SchoolAdminResponseSchema) }),
)

export type SchoolAdminsResponse = v.InferOutput<typeof SchoolAdminsResponseSchema>

export const SchoolResponseSchema = v.partial(v.object({ data: SchoolSchema }))

export type SchoolResponse = v.InferOutput<typeof SchoolResponseSchema>

export const SchoolsResponseSchema = v.partial(v.object({ data: v.array(SchoolResponseSchema) }))

export type SchoolsResponse = v.InferOutput<typeof SchoolsResponseSchema>

export const TermSchema = v.partial(
  v.object({
    end_date: v.nullable(v.string()),
    name: v.nullable(v.string()),
    start_date: v.nullable(v.string()),
  }),
)

export type Term = v.InferOutput<typeof TermSchema>

export const SectionSchema = v.partial(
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
)

export type Section = v.InferOutput<typeof SectionSchema>

export const SectionResponseSchema = v.partial(v.object({ data: SectionSchema }))

export type SectionResponse = v.InferOutput<typeof SectionResponseSchema>

export const SectionsResponseSchema = v.partial(v.object({ data: v.array(SectionResponseSchema) }))

export type SectionsResponse = v.InferOutput<typeof SectionsResponseSchema>

export const StudentSchema = v.partial(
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
)

export type Student = v.InferOutput<typeof StudentSchema>

export const StudentContactSchema = v.partial(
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
)

export type StudentContact = v.InferOutput<typeof StudentContactSchema>

export const StudentContactResponseSchema = v.partial(v.object({ data: StudentContactSchema }))

export type StudentContactResponse = v.InferOutput<typeof StudentContactResponseSchema>

export const StudentContactsForStudentResponseSchema = v.partial(
  v.object({ data: v.array(StudentContactSchema) }),
)

export type StudentContactsForStudentResponse = v.InferOutput<
  typeof StudentContactsForStudentResponseSchema
>

export const StudentContactsResponseSchema = v.partial(
  v.object({ data: v.array(StudentContactResponseSchema) }),
)

export type StudentContactsResponse = v.InferOutput<typeof StudentContactsResponseSchema>

export const StudentResponseSchema = v.partial(v.object({ data: StudentSchema }))

export type StudentResponse = v.InferOutput<typeof StudentResponseSchema>

export const StudentsResponseSchema = v.partial(v.object({ data: v.array(StudentResponseSchema) }))

export type StudentsResponse = v.InferOutput<typeof StudentsResponseSchema>

export const TeacherSchema = v.partial(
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
)

export type Teacher = v.InferOutput<typeof TeacherSchema>

export const TeacherResponseSchema = v.partial(v.object({ data: TeacherSchema }))

export type TeacherResponse = v.InferOutput<typeof TeacherResponseSchema>

export const TeachersResponseSchema = v.partial(v.object({ data: v.array(TeacherResponseSchema) }))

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
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: StudentContactsResponseSchema,
})

export const getContactsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StudentContactResponseSchema,
})

export const getContactsIdDistrictHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictResponseSchema,
})

export const getContactsIdStudentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StudentResponseSchema,
})

export const getDistrictAdminsHandler = defineHandler({
  query: v.partial(
    v.object({ starting_after: v.string(), ending_before: v.string(), show_links: v.string() }),
  ),
  response: DistrictAdminsResponseSchema,
})

export const getDistrictAdminsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictAdminResponseSchema,
})

export const getDistrictsHandler = defineHandler({ response: DistrictsResponseSchema })

export const getDistrictsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  response: DistrictResponseSchema,
})

export const getDistrictsIdAdminsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictAdminsResponseSchema,
})

export const getDistrictsIdSchoolsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SchoolsResponseSchema,
})

export const getDistrictsIdSectionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SectionsResponseSchema,
})

export const getDistrictsIdStatusHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictStatusResponsesSchema,
})

export const getDistrictsIdStudentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: StudentsResponseSchema,
})

export const getDistrictsIdTeachersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: TeachersResponseSchema,
})

export const getSchoolAdminsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SchoolAdminsResponseSchema,
})

export const getSchoolAdminsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  response: SchoolAdminResponseSchema,
})

export const getSchoolAdminsIdSchoolsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: SchoolsResponseSchema,
})

export const getSchoolsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SchoolsResponseSchema,
})

export const getSchoolsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SchoolResponseSchema,
})

export const getSchoolsIdDistrictHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictResponseSchema,
})

export const getSchoolsIdSectionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SectionsResponseSchema,
})

export const getSchoolsIdStudentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: StudentsResponseSchema,
})

export const getSchoolsIdTeachersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: TeachersResponseSchema,
})

export const getSectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: SectionsResponseSchema,
})

export const getSectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SectionResponseSchema,
})

export const getSectionsIdDistrictHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictResponseSchema,
})

export const getSectionsIdSchoolHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SchoolResponseSchema,
})

export const getSectionsIdStudentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: StudentsResponseSchema,
})

export const getSectionsIdTeacherHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TeacherResponseSchema,
})

export const getSectionsIdTeachersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: TeachersResponseSchema,
})

export const getStudentsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: StudentsResponseSchema,
})

export const getStudentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  response: StudentResponseSchema,
})

export const getStudentsIdContactsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: StudentContactsForStudentResponseSchema,
})

export const getStudentsIdDistrictHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictResponseSchema,
})

export const getStudentsIdSchoolHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SchoolResponseSchema,
})

export const getStudentsIdSectionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: SectionsResponseSchema,
})

export const getStudentsIdTeachersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: TeachersResponseSchema,
})

export const getTeachersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
      where: v.string(),
    }),
  ),
  response: TeachersResponseSchema,
})

export const getTeachersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ include: v.string() })),
  response: TeacherResponseSchema,
})

export const getTeachersIdDistrictHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DistrictResponseSchema,
})

export const getTeachersIdGradeLevelsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GradeLevelsResponseSchema,
})

export const getTeachersIdSchoolHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SchoolResponseSchema,
})

export const getTeachersIdSectionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: SectionsResponseSchema,
})

export const getTeachersIdStudentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      starting_after: v.string(),
      ending_before: v.string(),
    }),
  ),
  response: StudentsResponseSchema,
})
