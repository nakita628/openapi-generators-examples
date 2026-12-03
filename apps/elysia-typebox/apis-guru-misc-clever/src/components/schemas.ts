import { t } from 'elysia'

export const BadRequestSchema = t.Object({ message: t.Optional(t.String()) })

export const CredentialsSchema = t.Object({ district_username: t.Optional(t.String()) })

export const DistrictSchema = t.Object({
  id: t.Optional(t.String()),
  mdr_number: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String()),
})

export const NameSchema = t.Object({
  first: t.Optional(t.Union([t.String(), t.Null()])),
  last: t.Optional(t.Union([t.String(), t.Null()])),
  middle: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DistrictAdminSchema = t.Object({
  district: t.Optional(t.String()),
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(NameSchema),
  title: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DistrictAdminResponseSchema = t.Object({ data: t.Optional(DistrictAdminSchema) })

export const DistrictAdminsResponseSchema = t.Object({
  data: t.Optional(t.Array(DistrictAdminSchema)),
})

export const DistrictResponseSchema = t.Object({ data: t.Optional(DistrictSchema) })

export const DistrictStatusSchema = t.Object({
  error: t.Optional(t.String()),
  id: t.Optional(t.String()),
  instant_login: t.Optional(t.Boolean()),
  last_sync: t.Optional(t.Union([t.String(), t.Null()])),
  launch_date: t.Optional(t.String()),
  pause_end: t.Optional(t.Union([t.String(), t.Null()])),
  pause_start: t.Optional(t.Union([t.String(), t.Null()])),
  sis_type: t.Optional(t.String()),
  state: t.Optional(t.UnionEnum(['running', 'pending', 'error', 'paused'], { default: undefined })),
})

export const DistrictStatusResponseSchema = t.Object({ data: t.Optional(DistrictStatusSchema) })

export const DistrictStatusResponsesSchema = t.Object({
  data: t.Optional(t.Array(DistrictStatusResponseSchema)),
})

export const DistrictsResponseSchema = t.Object({
  data: t.Optional(t.Array(DistrictResponseSchema)),
})

export const GradeLevelsResponseSchema = t.Object({ data: t.Optional(t.Array(t.String())) })

export const InternalErrorSchema = t.Object({ message: t.Optional(t.String()) })

export const LocationSchema = t.Object({
  address: t.Optional(t.Union([t.String(), t.Null()])),
  city: t.Optional(t.Union([t.String(), t.Null()])),
  lat: t.Optional(t.Union([t.String(), t.Null()])),
  lon: t.Optional(t.Union([t.String(), t.Null()])),
  state: t.Optional(t.Union([t.String(), t.Null()])),
  zip: t.Optional(t.Union([t.String(), t.Null()])),
})

export const NotFoundSchema = t.Object({ message: t.Optional(t.String()) })

export const PrincipalSchema = t.Object({
  email: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SchoolSchema = t.Object({
  created: t.Optional(t.String()),
  district: t.Optional(t.String()),
  high_grade: t.Optional(
    t.Union([
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.String()),
  last_modified: t.Optional(t.String()),
  location: t.Optional(LocationSchema),
  low_grade: t.Optional(
    t.Union([
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      t.Null(),
    ]),
  ),
  mdr_number: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.String()),
  nces_id: t.Optional(t.Union([t.String(), t.Null()])),
  phone: t.Optional(t.Union([t.String(), t.Null()])),
  principal: t.Optional(PrincipalSchema),
  school_number: t.Optional(t.String()),
  sis_id: t.Optional(t.String()),
  state_id: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SchoolAdminSchema = t.Object({
  credentials: t.Optional(CredentialsSchema),
  district: t.Optional(t.String()),
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(NameSchema),
  schools: t.Optional(t.Array(t.String())),
  staff_id: t.Optional(t.String()),
  title: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SchoolAdminResponseSchema = t.Object({ data: t.Optional(SchoolAdminSchema) })

export const SchoolAdminsResponseSchema = t.Object({
  data: t.Optional(t.Array(SchoolAdminResponseSchema)),
})

export const SchoolResponseSchema = t.Object({ data: t.Optional(SchoolSchema) })

export const SchoolsResponseSchema = t.Object({ data: t.Optional(t.Array(SchoolResponseSchema)) })

export const TermSchema = t.Object({
  end_date: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  start_date: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SectionSchema = t.Object({
  course_description: t.Optional(t.Union([t.String(), t.Null()])),
  course_name: t.Optional(t.Union([t.String(), t.Null()])),
  course_number: t.Optional(t.Union([t.String(), t.Null()])),
  created: t.Optional(t.String()),
  district: t.Optional(t.String()),
  grade: t.Optional(
    t.Union([
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.String()),
  last_modified: t.Optional(t.String()),
  name: t.Optional(t.String()),
  period: t.Optional(t.Union([t.String(), t.Null()])),
  school: t.Optional(t.String()),
  section_number: t.Optional(t.Union([t.String(), t.Null()])),
  sis_id: t.Optional(t.String()),
  students: t.Optional(t.Array(t.String())),
  subject: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  teacher: t.Optional(t.Union([t.String(), t.Null()])),
  teachers: t.Optional(t.Array(t.String())),
  term: t.Optional(TermSchema),
})

export const SectionResponseSchema = t.Object({ data: t.Optional(SectionSchema) })

export const SectionsResponseSchema = t.Object({ data: t.Optional(t.Array(SectionResponseSchema)) })

export const StudentSchema = t.Object({
  created: t.Optional(t.String()),
  credentials: t.Optional(CredentialsSchema),
  district: t.Optional(t.String()),
  dob: t.Optional(
    t.Union([t.String({ pattern: '(?:[0-9]{1,2})/([0-9]{1,2})/([0-9]{4})' }), t.Null()]),
  ),
  ell_status: t.Optional(t.Union([t.UnionEnum(['Y', 'N', ''], { default: undefined }), t.Null()])),
  email: t.Optional(t.Union([t.String(), t.Null()])),
  gender: t.Optional(t.Union([t.UnionEnum(['M', 'F', ''], { default: undefined }), t.Null()])),
  grade: t.Optional(
    t.Union([
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      t.Null(),
    ]),
  ),
  graduation_year: t.Optional(t.Union([t.String(), t.Null()])),
  hispanic_ethnicity: t.Optional(
    t.Union([t.UnionEnum(['Y', 'N', ''], { default: undefined }), t.Null()]),
  ),
  id: t.Optional(t.String()),
  last_modified: t.Optional(t.String()),
  location: t.Optional(LocationSchema),
  name: t.Optional(NameSchema),
  race: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'Caucasian',
          'Asian',
          'Black or African American',
          'American Indian',
          'Hawaiian or Other Pacific Islander',
          'Two or More Races',
          'Unknown',
          '',
        ],
        { default: undefined },
      ),
      t.Null(),
    ]),
  ),
  school: t.Optional(t.String()),
  schools: t.Optional(t.Array(t.String())),
  sis_id: t.Optional(t.String()),
  state_id: t.Optional(t.Union([t.String(), t.Null()])),
  student_number: t.Optional(t.Union([t.String(), t.Null()])),
})

export const StudentContactSchema = t.Object({
  district: t.Optional(t.String()),
  email: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  phone: t.Optional(t.Union([t.String(), t.Null()])),
  phone_type: t.Optional(t.Union([t.String(), t.Null()])),
  relationship: t.Optional(t.Union([t.String(), t.Null()])),
  sis_id: t.Optional(t.Union([t.String(), t.Null()])),
  student: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const StudentContactResponseSchema = t.Object({ data: t.Optional(StudentContactSchema) })

export const StudentContactsForStudentResponseSchema = t.Object({
  data: t.Optional(t.Array(StudentContactSchema)),
})

export const StudentContactsResponseSchema = t.Object({
  data: t.Optional(t.Array(StudentContactResponseSchema)),
})

export const StudentResponseSchema = t.Object({ data: t.Optional(StudentSchema) })

export const StudentsResponseSchema = t.Object({ data: t.Optional(t.Array(StudentResponseSchema)) })

export const TeacherSchema = t.Object({
  created: t.Optional(t.String()),
  credentials: t.Optional(CredentialsSchema),
  district: t.Optional(t.String()),
  email: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.String()),
  last_modified: t.Optional(t.String()),
  name: t.Optional(NameSchema),
  school: t.Optional(t.String()),
  schools: t.Optional(t.Array(t.String())),
  sis_id: t.Optional(t.String()),
  state_id: t.Optional(t.Union([t.String(), t.Null()])),
  teacher_number: t.Optional(t.Union([t.String(), t.Null()])),
  title: t.Optional(t.Union([t.String(), t.Null()])),
})

export const TeacherResponseSchema = t.Object({ data: t.Optional(TeacherSchema) })

export const TeachersResponseSchema = t.Object({ data: t.Optional(t.Array(TeacherResponseSchema)) })
