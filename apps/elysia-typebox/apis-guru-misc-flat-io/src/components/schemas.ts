import { t } from 'elysia'

export const MediaScoreSharingModeSchema = t.UnionEnum(['read', 'write', 'copy', 'performance'], {
  description: 'The sharing mode of the score for classes post and assignments',
  default: 'read',
})

export const MediaAttachmentSchema = t.Object(
  {
    authorName: t.Optional(t.String({ description: 'The resolved author name of the attachment' })),
    authorUrl: t.Optional(t.String({ description: 'The resolved author url of the attachment' })),
    description: t.Optional(
      t.String({ description: 'The resolved description of the attachment' }),
    ),
    googleDriveFileId: t.Optional(t.String({ description: 'The ID of the Google Drive File' })),
    html: t.Optional(
      t.String({
        description:
          'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
      }),
    ),
    htmlHeight: t.Optional(
      t.String({ description: 'If the `html` is available, the height of the widget' }),
    ),
    htmlWidth: t.Optional(
      t.String({ description: 'If the `html` is available, the width of the widget' }),
    ),
    iconUrl: t.Optional(t.String({ description: 'The URL of the icon' })),
    lockScoreTemplate: t.Optional(
      t.Boolean({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'The mine type of the file' })),
    revision: t.Optional(t.String({ description: 'An unique revision identifier of a score' })),
    score: t.Optional(t.String({ description: 'An unique Flat score identifier' })),
    sharingMode: t.Optional(MediaScoreSharingModeSchema),
    thumbnailHeight: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
      }),
    ),
    thumbnailUrl: t.Optional(
      t.String({
        description:
          'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
      }),
    ),
    thumbnailWidth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
      }),
    ),
    title: t.Optional(t.String({ description: 'The resolved title of the attachment' })),
    track: t.Optional(t.String({ description: 'A unique track identifier' })),
    type: t.Optional(
      t.UnionEnum(
        ['rich', 'photo', 'video', 'link', 'flat', 'googleDrive', 'worksheet', 'performance'],
        {
          description:
            'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(t.String({ description: 'The url of the attachment' })),
    worksheet: t.Optional(t.String({ description: 'An unique worksheet identifier' })),
  },
  {
    example: {
      authorName: 'Flat',
      authorUrl: 'https://www.youtube.com/channel/UCEUIbEP9Rba_g0r4eeGhmXw',
      description: 'Discover Flat on https://flat.io',
      html: '<iframe width="560" height="315" src="https://www.youtube.com/embed/SNbRUiBZ4Uw" frameborder="0" allowfullscreen></iframe>',
      thumbnailHeight: 1052,
      thumbnailUrl: 'https://i.ytimg.com/vi/SNbRUiBZ4Uw/maxresdefault.jpg',
      thumbnailWidth: 1868,
      title: 'Flat - The online collaborative music notation software',
      type: 'video',
      url: 'https://www.youtube.com/watch?v=SNbRUiBZ4Uw',
    },
    description:
      'Media attachment. The API will automatically resolve the details, oEmbed,\nand media available if possible and return them in this object\n',
  },
)

export const GoogleClassroomCourseworkSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'Absolute link to this coursework in the Classroom web UI' }),
    ),
    id: t.Optional(t.String({ description: 'Identifier of the coursework assigned by Classroom' })),
    state: t.Optional(t.String({ description: 'State of the coursework' })),
    topicId: t.Optional(
      t.Union([
        t.String({ description: 'Identifier of the topic where the assignment is created' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
      id: '1235665432',
      state: 'draft',
    },
    description: 'A coursework on Google Classroom',
  },
)

export const MicrosoftGraphAssignmentSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'Absolute link to this assignement in the Microsoft Teams web UI' }),
    ),
    categories: t.Optional(
      t.Array(t.String({ description: 'A Microsoft Teams assignment category ID' }), {
        description: 'List of categories where this assignment is published under',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'Identifier of the assignement assigned by Microsoft Teams' }),
    ),
    state: t.Optional(t.String({ description: 'State of the assignment' })),
  },
  {
    example: {
      alternateLink: 'https://teams.microsoft.com/l/entity',
      categories: ['0a012acd-6e78-4cd0-89a9-80d296e48f82'],
      id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
      state: 'draft',
    },
    description: 'A Microsoft Teams asignment',
  },
)

export const GoogleClassroomSubmissionSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'Absolute link to this coursework in the Classroom web UI' }),
    ),
    id: t.Optional(
      t.String({ description: 'Identifier of the coursework submission assigned by Classroom' }),
    ),
    state: t.Optional(t.String({ description: 'State of the submission on Google Classroom' })),
  },
  {
    example: {
      alternateLink:
        'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
      id: 'CgsI-00000000000',
      state: 'turned_in',
    },
    description: 'A coursework submission on Google Classroom',
  },
)

export const MicrosoftGraphSubmissionSchema = t.Object(
  {
    alternateLink: t.Optional(
      t.String({ description: 'Absolute link to this submission in the Microsoft Teams web UI' }),
    ),
    id: t.Optional(
      t.String({ description: 'Identifier of the submission assigned by Microsoft Teams' }),
    ),
    state: t.Optional(t.String({ description: 'State of the submission' })),
  },
  {
    example: {
      alternateLink: 'https://teams.microsoft.com/l/entity',
      id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
      state: 'returned',
    },
    description: 'A Microsoft Teams submission',
  },
)

export const AssignmentSubmissionStateSchema = t.UnionEnum(['created', 'turnedIn', 'returned'], {
  description: 'State of the submission',
  default: undefined,
})

export const AssignmentSubmissionSchema = t.Object(
  {
    assignment: t.Optional(t.String({ description: 'Unique identifier of the assignment' })),
    attachments: t.Optional(t.Array(MediaAttachmentSchema)),
    classroom: t.Optional(
      t.String({
        description: 'Unique identifier of the classroom where the assignment was posted\n',
      }),
    ),
    creationDate: t.Optional(t.String({ description: 'The date when the submission was created' })),
    creator: t.Optional(
      t.String({ description: 'The User identifier of the student who created the submission' }),
    ),
    draftGrade: t.Optional(
      t.Union([
        t.Number({
          description:
            'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        }),
        t.Null(),
      ]),
    ),
    googleClassroom: t.Optional(GoogleClassroomSubmissionSchema),
    grade: t.Optional(
      t.Union([t.Number({ description: 'Optional grade. If unset, no grade was set.' }), t.Null()]),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier of the submission' })),
    maxPoints: t.Optional(
      t.Number({
        description:
          'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
      }),
    ),
    microsoftGraph: t.Optional(MicrosoftGraphSubmissionSchema),
    returnCreator: t.Optional(
      t.String({
        description: 'The User unique identifier of the teacher who returned the submission\n',
      }),
    ),
    returnDate: t.Optional(
      t.String({ description: 'The date when the teacher returned the work' }),
    ),
    state: t.Optional(AssignmentSubmissionStateSchema),
    submissionDate: t.Optional(
      t.String({ description: 'The date when the student submitted his work' }),
    ),
  },
  {
    example: {
      assignment: '58c49068524c03ec576ca43c',
      attachments: [{ score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' }],
      classroom: '58c4725345cd836264f0b29e',
      creationDate: '2020-08-12T00:25:00.748000Z',
      creator: '559eb5c7f0d4d5e46d03781d',
      draftGrade: 82,
      googleClassroom: {
        alternateLink:
          'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
        id: 'CgsI-00000000000',
        state: 'turned_in',
      },
      grade: 80,
      id: '58c4955c226ffff257211a90',
      returnCreator: '559eb5c7f0d4d5e46d000000',
      returnDate: '2020-08-15T00:25:00.748000Z',
      submissionDate: '2020-08-12T00:45:22.748000Z',
    },
    description: 'Assignment Submission',
  },
)

export const AssignmentTypeSchema = t.UnionEnum(
  ['none', 'newScore', 'scoreTemplate', 'sharedWriting', 'worksheet', 'performance'],
  { description: 'Type of the assignment', default: undefined },
)

export const AssignmentSchema = t.Object(
  {
    attachments: t.Optional(t.Array(MediaAttachmentSchema)),
    canvas: t.Optional(
      t.Object(
        {
          alternateLink: t.Optional(t.String({ description: 'Link to Canvas assignment' })),
          id: t.Optional(
            t.String({ description: 'Unique identifier of the course on Canvas assignment' }),
          ),
        },
        { description: 'A Canvas LMS assignment' },
      ),
    ),
    classroom: t.Optional(
      t.String({
        description: 'The unique identifier of the class where this assignment was posted',
      }),
    ),
    cover: t.Optional(t.String({ description: 'The URL of the cover to display' })),
    coverFile: t.Optional(t.String({ description: 'The id of the cover to display' })),
    creationDate: t.Optional(t.Date({ description: 'The creation date of this assignment' })),
    creator: t.Optional(
      t.String({ description: 'The User unique identifier of the creator of this assignment\n' }),
    ),
    description: t.Optional(t.String({ description: 'Description and content of the assignment' })),
    dueDate: t.Optional(
      t.Date({
        description:
          'The due date of this assignment, late submissions will be marked as\npaste due.\n',
      }),
    ),
    googleClassroom: t.Optional(GoogleClassroomCourseworkSchema),
    lti: t.Optional(
      t.Object(
        { id: t.Optional(t.String({ description: 'Resource ID in the LMS' })) },
        { description: 'An LTI assignment' },
      ),
    ),
    maxPoints: t.Optional(
      t.Number({ description: 'If set, the grading will be enabled for the assignement\n' }),
    ),
    mfc: t.Optional(
      t.Object(
        {
          alternateLink: t.Optional(t.String({ description: 'Link to MusicFirst Classroom task' })),
          id: t.Optional(
            t.String({ description: 'Unique identifier of the course on MusicFirst Task' }),
          ),
        },
        { description: 'A MusicFirst Classroom assignment' },
      ),
    ),
    microsoftGraph: t.Optional(MicrosoftGraphAssignmentSchema),
    scheduledDate: t.Optional(
      t.Date({
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'active', 'archived'], {
        description: 'State of the assignment',
        default: undefined,
      }),
    ),
    submissions: t.Optional(t.Array(AssignmentSubmissionSchema)),
    title: t.Optional(t.String({ description: 'Title of the assignment' })),
    type: t.Optional(AssignmentTypeSchema),
  },
  {
    example: {
      attachments: [
        { score: '0000000000000000', type: 'flat' },
        { type: 'link', url: 'https://flat.io/developers' },
        {
          authorName: 'Flat',
          authorUrl: 'https://www.youtube.com/channel/UCEUIbEP9Rba_g0r4eeGhmXw',
          description: 'Discover Flat on https://flat.io',
          html: '<iframe width="560" height="315" src="https://www.youtube.com/embed/SNbRUiBZ4Uw" frameborder="0" allowfullscreen></iframe>',
          thumbnailHeight: 1052,
          thumbnailUrl: 'https://i.ytimg.com/vi/SNbRUiBZ4Uw/maxresdefault.jpg',
          thumbnailWidth: 1868,
          title: 'Flat - The online collaborative music notation software',
          type: 'video',
          url: 'https://www.youtube.com/watch?v=SNbRUiBZ4Uw',
        },
      ],
      canvas: {
        alternateLink: 'https://canvas.instructure.com/courses/00000/assignments/12345',
        id: '12345',
      },
      classroom: '58c4725345cd836264f0b29e',
      creationDate: '2017-06-12T13:56:19.613000Z',
      creator: '5832bf149995c4024bd6de7d',
      description: 'Get started with Flat',
      dueDate: '2017-07-12T13:56:19.613000Z',
      googleClassroom: {
        alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
        id: '1235665432',
      },
      lti: { id: '12345' },
      maxPoints: 100,
      scheduledDate: '2017-06-18T13:56:19.613000Z',
      state: 'active',
      submissions: [
        {
          assignment: '58c49068524c03ec576ca43c',
          attachments: [
            { score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' },
          ],
          classroom: '58c4725345cd836264f0b29e',
          creationDate: '2017-03-12T00:25:00.748000Z',
          creator: '559eb5c7f0d4d5e46d03781d',
          googleClassroom: {
            alternateLink:
              'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
            id: 'CgsI-00000000000',
            state: 'turned_in',
          },
          id: '58c4955c226ffff257211a90',
          submissionDate: '2017-03-12T00:25:22.748000Z',
        },
      ],
      title: 'My first assignment',
    },
    description: 'Assignment details',
  },
)

export const AssignmentCopySchema = t.Object(
  {
    assignment: t.Optional(
      t.String({
        description:
          'An optional destination assignment where the original assignement will be copied. Must be a draft.',
      }),
    ),
    classroom: t.Optional(
      t.String({ description: 'The destination classroom where the assignment will be copied' }),
    ),
    scheduledDate: t.Optional(
      t.Date({
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
      }),
    ),
  },
  { example: { classroom: '0000000000000000' }, description: 'Assignment copy operation' },
)

export const ClassAttachmentCreationSchema = t.Object(
  {
    googleDriveFileId: t.Optional(t.String({ description: 'The ID of the Google Drive File' })),
    lockScoreTemplate: t.Optional(
      t.Boolean({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      }),
    ),
    score: t.Optional(
      t.String({
        description:
          'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
      }),
    ),
    sharingMode: t.Optional(MediaScoreSharingModeSchema),
    type: t.Optional(
      t.UnionEnum(['flat', 'link', 'googleDrive', 'worksheet'], {
        description: 'The type of the attachment posted',
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL of the attachment.' })),
    worksheet: t.Optional(t.String({ description: 'An unique worksheet identifier' })),
  },
  {
    example: { score: '000000000000000001', sharingMode: 'copy', type: 'flat' },
    description:
      'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
  },
)

export const AssignmentCreationSchema = t.Object(
  {
    assignedStudents: t.Optional(
      t.Array(t.String(), {
        description: 'Identifiers for the students that have access to the assignment',
      }),
    ),
    assigneeMode: t.Optional(
      t.UnionEnum(['everyone', 'selected'], {
        description: 'Possible modes of assigning assignments',
        default: undefined,
      }),
    ),
    attachments: t.Optional(t.Array(ClassAttachmentCreationSchema)),
    cover: t.Optional(
      t.Union([t.String({ description: 'The URL of the cover to display' }), t.Null()]),
    ),
    coverFile: t.Optional(
      t.Union([t.String({ description: 'The id of the cover to display' }), t.Null()]),
    ),
    description: t.Optional(t.String({ description: 'Description and content of the assignment' })),
    dueDate: t.Optional(
      t.Union([
        t.Date({
          description:
            "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
        }),
        t.Null(),
      ]),
    ),
    googleClassroom: t.Optional(
      t.Object(
        {
          topicId: t.Optional(
            t.Union([
              t.String({ description: 'Identifier of the topic where the assignment is created' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Google Classroom options for this assignment' },
      ),
    ),
    maxPoints: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 100,
          description:
            'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
        }),
        t.Null(),
      ]),
    ),
    microsoftGraph: t.Optional(
      t.Object(
        {
          categories: t.Optional(
            t.Union([
              t.Array(t.String(), { description: 'List of categories this assignment belongs to' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Microsoft Graph options for this assignment' },
      ),
    ),
    nbPlaybackAuthorized: t.Optional(
      t.Union([
        t.Number({
          description: 'The number of playback authorized on the scores of the assignment.',
        }),
        t.Null(),
      ]),
    ),
    scheduledDate: t.Optional(
      t.Union([
        t.Date({
          description:
            'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.UnionEnum(['draft', 'active'], {
        description: 'State of the assignment',
        default: undefined,
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the assignment' })),
    toolset: t.Optional(
      t.Union([t.String({ description: 'The id of the associated toolset' }), t.Null()]),
    ),
    type: t.Optional(AssignmentTypeSchema),
  },
  {
    example: {
      attachments: [
        { score: '0000000000000000', type: 'flat' },
        { type: 'link', url: 'https://flat.io/developers' },
      ],
      description: 'Get started with Flat',
      dueDate: '2017-07-12T13:56:19.613000Z',
      maxPoints: 100,
      scheduledDate: '2017-06-20T13:56:19.613000Z',
      title: 'First assignment',
    },
    description: 'Assignment creation details',
  },
)

export const AssignmentSubmissionCommentSchema = t.Object(
  {
    comment: t.Optional(t.String({ description: 'The comment text' })),
    date: t.Optional(t.Date({ description: 'The date when the comment was posted' })),
    id: t.Optional(t.String({ description: 'The comment unique identifier' })),
    modificationDate: t.Optional(
      t.Date({ description: 'The date of the last comment modification' }),
    ),
    submission: t.Optional(t.String({ description: 'The submission unique identifier' })),
    unread: t.Optional(
      t.Boolean({ description: 'True if the comment is unread by the current user' }),
    ),
    user: t.Optional(t.String({ description: 'The author unique identifier' })),
  },
  { description: 'Feedback comment added to an assignment submission' },
)

export const AssignmentSubmissionCommentCreationSchema = t.Object(
  { comment: t.String({ description: 'The comment text' }) },
  { description: 'Creation of a assignment submission comment' },
)

export const AssignmentSubmissionHistorySchema = t.Object(
  {
    attachment: t.Optional(
      t.Object({
        revision: t.Optional(t.String({ description: 'The revision identifier that changed' })),
        score: t.Optional(t.String({ description: 'The score identifier that changed' })),
      }),
    ),
    date: t.Optional(t.Date({ description: 'The date when the submission was changed' })),
    draftGrade: t.Optional(
      t.Number({
        description: 'The numerator of the grade at this time in the submission grade history',
      }),
    ),
    grade: t.Optional(
      t.Number({
        description: 'The numerator of the grade at this time in the submission grade history',
      }),
    ),
    maxPoints: t.Optional(
      t.Number({
        description: 'The denominator of the grade at this time in the submission grade history',
      }),
    ),
    state: t.Optional(AssignmentSubmissionStateSchema),
    users: t.Optional(
      t.Array(t.String(), { description: 'The user(s) unique identifier(s) who made the change' }),
    ),
  },
  { description: 'History item of the submission' },
)

export const AssignmentSubmissionUpdateSchema = t.Object(
  {
    attachments: t.Optional(t.Array(ClassAttachmentCreationSchema)),
    comments: t.Optional(
      t.Object({
        total: t.Optional(
          t.Number({ description: 'The total number of comments added to the submission' }),
        ),
        unread: t.Optional(
          t.Number({ description: 'The number of unread comments for the current user' }),
        ),
      }),
    ),
    draftGrade: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 100,
          description:
            'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        }),
        t.Null(),
      ]),
    ),
    grade: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          maximum: 100,
          description: 'Optional grade. If unset, no grade was set.',
        }),
        t.Null(),
      ]),
    ),
    return: t.Optional(
      t.Boolean({ description: 'If `true`, the submission will be marked as done' }),
    ),
    submit: t.Optional(
      t.Boolean({ description: 'If `true`, the submission will be marked as done' }),
    ),
  },
  {
    example: {
      attachments: [{ score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' }],
      submit: true,
    },
    description: 'Assignment Submission creation',
  },
)

export const ClassCreationSchema = t.Object(
  {
    name: t.String({ maxLength: 255, description: 'The name of the new class' }),
    section: t.Optional(t.String({ maxLength: 255, description: 'The section of the new class' })),
  },
  {
    example: { name: 'Music Theory Course', section: 'Music Theory 101' },
    description: 'Creation of a classroom',
  },
)

export const ClassStateSchema = t.UnionEnum(['active', 'inactive', 'archived'], {
  description: 'The state of a classroom',
  default: undefined,
})

export const GroupTypeSchema = t.UnionEnum(['generic', 'classTeachers', 'classStudents'], {
  description: 'The type of the group',
  default: undefined,
})

export const GroupDetailsSchema = t.Object(
  {
    creationDate: t.Optional(t.Date({ description: 'The date when the group was create' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the group' })),
    name: t.Optional(t.String({ description: 'The displayable name of the group' })),
    organization: t.Optional(
      t.String({ description: 'The unique identifier of the Organization owning the group' }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description: '`true` if the properties and members of this group are in in read-only\n',
      }),
    ),
    type: t.Optional(GroupTypeSchema),
    usersCount: t.Optional(t.Number({ description: 'The number of students in this group' })),
  },
  {
    example: {
      creationDate: '2017-07-02T15:02:40.207000Z',
      id: '58c4955c226ffff257211a00',
      name: '5th Grade - Teachers',
      organization: '0000000000000000000000042',
      readOnly: false,
      type: 'classTeachers',
      usersCount: 2,
    },
    description: 'The details of a group',
  },
)

export const ClassDetailsSchema = t.Object(
  {
    assignmentsCount: t.Optional(
      t.Number({ description: 'The number of assignments created in the class' }),
    ),
    canvas: t.Optional(
      t.Object(
        {
          domain: t.Optional(
            t.String({ description: 'Canvas instance domain (e.g. "canvas.instructure.com")' }),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the course on Canvas' })),
        },
        { description: 'Meta information provided by Canvs LMS' },
      ),
    ),
    clever: t.Optional(
      t.Object(
        {
          creationDate: t.Optional(
            t.Date({ description: 'The creation date of the section on clever' }),
          ),
          id: t.Optional(t.String({ description: 'Clever section unique identifier' })),
          modificationDate: t.Optional(
            t.Date({ description: 'The last modification date of the section on clever' }),
          ),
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
              { description: 'Normalized subject of the course', default: undefined },
            ),
          ),
          termEndDate: t.Optional(t.Date({ description: 'End date of the term' })),
          termName: t.Optional(
            t.String({ description: 'Name of the term when this course happens' }),
          ),
          termStartDate: t.Optional(t.Date({ description: 'Beginning date of the term' })),
        },
        { description: 'Clever.com section-related information' },
      ),
    ),
    creationDate: t.Optional(t.Date({ description: 'The date when the class was create' })),
    description: t.Optional(t.String({ description: 'An optionnal description for this class' })),
    enrollmentCode: t.Optional(
      t.String({
        description:
          '[Teachers only] The enrollment code that can be used by the students to join the class\n',
      }),
    ),
    googleClassroom: t.Optional(
      t.Object(
        {
          alternateLink: t.Optional(
            t.String({ description: 'Absolute link to this course in the Classroom web UI' }),
          ),
          id: t.Optional(t.String({ description: 'The course identifier on Google Classroom' })),
        },
        { description: 'Google Classroom course-related information' },
      ),
    ),
    googleDrive: t.Optional(
      t.Object(
        {
          teacherFolderAlternateLink: t.Optional(
            t.String({ description: "[Teachers only] The Drive URL of the teachers' folder\n" }),
          ),
          teacherFolderId: t.Optional(
            t.String({
              description:
                "[Teachers only] The Drive directory identifier of the teachers' folder\n",
            }),
          ),
        },
        { description: 'Google Drive course-related information provided by Google Classroom' },
      ),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the class' })),
    issues: t.Optional(
      t.Object(
        {
          sync: t.Optional(
            t.Array(
              t.Object(
                {
                  email: t.Optional(
                    t.String({
                      description: 'The email address of the user concerned by this sync issue',
                    }),
                  ),
                  id: t.Optional(t.String({ description: 'The account user identifier' })),
                  reason: t.Optional(
                    t.UnionEnum(['otherOrgnanization', 'personalSubscription'], {
                      description: 'The reason why the account cannot be synced',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'A sync issue' },
              ),
              { description: 'Synchronization issues for the class' },
            ),
          ),
        },
        { description: 'Detected issues for this class' },
      ),
    ),
    lti: t.Optional(
      t.Object(
        {
          contextId: t.Optional(t.String({ description: 'Unique context identifier provided' })),
          contextLabel: t.Optional(t.String({ description: 'Context label' })),
          contextTitle: t.Optional(t.String({ description: 'Context title' })),
        },
        { description: 'Meta information provided by the LTI consumer' },
      ),
    ),
    mfc: t.Optional(
      t.Object(
        {
          alternateLink: t.Optional(
            t.String({ description: 'Link to MusicFirst Classroom class' }),
          ),
          id: t.Optional(
            t.String({ description: 'Unique identifier of the course on MusicFirst Classroom' }),
          ),
        },
        { description: 'Meta information provided by Canvs LMS' },
      ),
    ),
    microsoftGraph: t.Optional(
      t.Object({
        id: t.Optional(t.String({ description: 'The course identifier on Microsoft Graph' })),
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the class' })),
    organization: t.Optional(
      t.String({ description: 'The unique identifier of the Organization owning this class' }),
    ),
    owner: t.Optional(
      t.String({ description: 'The unique identifier of the User owning this class' }),
    ),
    section: t.Optional(t.String({ description: 'The section of the class' })),
    state: t.Optional(ClassStateSchema),
    studentsGroup: t.Optional(GroupDetailsSchema),
    teachersGroup: t.Optional(GroupDetailsSchema),
    theme: t.Optional(
      t.String({ description: 'The theme identifier using in Flat User Interface' }),
    ),
  },
  {
    example: {
      assignmentsCount: 10,
      canvas: { id: '000000000' },
      creationTime: '2017-01-25T09:47:34.544000Z',
      enrollmentCode: 'jm447ear',
      googleClassroom: {
        alternateLink: 'http://classroom.google.com/c/music-theory',
        id: '00000000',
      },
      googleDrive: {
        teacherFolderAlternateLink: 'https://drive.google.com/drive/folders/0B-0000000000000000',
        teacherFolderId: '0B-0000000000000000',
      },
      id: '100000000000000000000001',
      lti: { contextId: '042', contextLabel: 'MUSIC', contextTitle: 'Music Theory 101' },
      microsoftGraph: { id: '00000000-0000-0000-0000-000000000000' },
      name: 'Music Theory 101',
      organization: '100000000000000000000002',
      owner: '100000000000000000000003',
      section: 'Music Theory 101',
      state: 'active',
      theme: 'blue-8',
    },
    description: 'A classroom',
  },
)

export const ClassRolesSchema = t.UnionEnum(['teacher', 'student'], {
  description: "User's Class Role (for Edu users only)",
  default: undefined,
})

export const ClassUpdateSchema = t.Object(
  {
    name: t.Optional(t.String({ maxLength: 255, description: 'The name of the class' })),
    section: t.Optional(t.String({ maxLength: 255, description: 'The section of the class' })),
  },
  {
    example: { name: 'Music Theory Course', section: 'Music Theory 101' },
    description: 'Update of a classroom',
  },
)

export const ResourceRightsSchema = t.Object(
  {
    aclAdmin: t.Optional(
      t.Boolean({
        description:
          '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
        default: false,
      }),
    ),
    aclRead: t.Optional(
      t.Boolean({
        description: '`True` if the current user can read the current document\n',
        default: false,
      }),
    ),
    aclWrite: t.Optional(
      t.Boolean({
        description:
          '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
        default: false,
      }),
    ),
    isCollaborator: t.Optional(
      t.Boolean({
        description:
          '`True` if the current user is a collaborator of the current document (direct or via group).\n',
        default: false,
      }),
    ),
  },
  {
    example: { aclAdmin: true, aclRead: true, aclWrite: true, isCollaborator: true },
    description: 'The rights of the current user on a score or collection',
  },
)

export const GroupSchema = t.Object(
  {
    creationDate: t.Optional(t.Date({ description: 'The creation date of the group' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the group' })),
    name: t.Optional(t.String({ description: 'The display name of the group' })),
    organization: t.Optional(
      t.String({
        description:
          'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
      }),
    ),
    readOnly: t.Optional(t.Boolean({ description: '`True` if the group is set in read-only\n' })),
    type: t.Optional(
      t.UnionEnum(['generic', 'classTeachers', 'classStudents'], {
        description:
          'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
        default: undefined,
      }),
    ),
    usersCount: t.Optional(t.Number({ description: 'The number of users in this group' })),
  },
  {
    example: {
      creationDate: '2015-01-19T00:22:02.387000Z',
      id: '0000000000000000000000043',
      name: '5th grade',
      organization: '0000000000000000000000042',
      readOnly: true,
      type: 'classTeachers',
      userCount: 24,
    },
    description: 'A group of users',
  },
)

export const UserBasicsSchema = t.Object(
  {
    firstname: t.Optional(t.String({ description: 'Firstname of the user (for education users)' })),
    id: t.Optional(t.String({ description: 'The user unique identifier' })),
    isFlatTeam: t.Optional(
      t.Boolean({ description: "Will be 'true' if user is part of the Flat Team" }),
    ),
    isPowerUser: t.Optional(
      t.Boolean({ description: "User license status. 'true' if user is an individual Power user" }),
    ),
    lastname: t.Optional(t.String({ description: 'Lastname of the user (for education users)' })),
    name: t.Optional(
      t.String({ description: 'A displayable name for the user (for consumer users)' }),
    ),
    picture: t.Optional(
      t.Union([t.String({ description: 'The URL of the picture to display' }), t.Null()]),
    ),
    printableName: t.Optional(
      t.String({
        description:
          'The name that can be directly printed (name, firstname & lastname, or username)',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['user', 'guest'], {
        description: 'The type of user account',
        default: undefined,
      }),
    ),
    username: t.Optional(t.String({ description: 'The user name (unique for the organization)' })),
  },
  {
    example: {
      id: '000000000000000000000001',
      isFlatTeam: true,
      isPowerUser: true,
      name: 'Flat Team',
      picture: 'https://flat.io/img/logo_flat.svg',
      printableName: 'Flat Team',
      username: 'flat',
    },
  },
)

export const OrganizationRolesSchema = t.UnionEnum(['admin', 'billing', 'teacher', 'user'], {
  description: "User's Organization Role (for Edu users only)",
  default: undefined,
})

export const UserPublicSummarySchema = t.Intersect(
  [
    UserBasicsSchema,
    t.Object({
      classRole: t.Optional(ClassRolesSchema),
      htmlUrl: t.Optional(
        t.String({ description: 'Link to user profile (for Indiv. users only)' }),
      ),
      organization: t.Optional(t.String({ description: 'Organization ID (for Edu users only)' })),
      organizationRole: t.Optional(OrganizationRolesSchema),
    }),
  ],
  { description: 'Public User details summary' },
)

export const UserPublicSchema = t.Intersect(
  [
    UserPublicSummarySchema,
    t.Object({
      bio: t.Optional(t.String({ description: "User's biography" })),
      coverPicture: t.Optional(
        t.String({ description: 'Cover picture (backgroud) for the profile' }),
      ),
      followersCount: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Number of followers the user have' }),
      ),
      followingCount: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Number of people the user follow' }),
      ),
      instruments: t.Optional(
        t.Array(t.String(), {
          description:
            'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
        }),
      ),
      likedScoresCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of the scores liked by the user',
        }),
      ),
      ownedPublicScoresCount: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of public scores the user have',
        }),
      ),
      profileTheme: t.Optional(t.String({ description: 'Theme (background) for the profile' })),
      registrationDate: t.Optional(t.Date({ description: 'Date the user signed up' })),
    }),
  ],
  { description: 'Public User details' },
)

export const ResourceCollaboratorSchema = t.Intersect(
  [
    ResourceRightsSchema,
    t.Object({
      collection: t.Optional(
        t.String({
          description:
            'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
        }),
      ),
      group: t.Optional(GroupSchema),
      id: t.Optional(t.String({ description: 'The unique identifier of the permission' })),
      invited: t.Optional(
        t.Boolean({
          description: 'If this property is `true`, this is still a pending invitation\n',
        }),
      ),
      score: t.Optional(
        t.String({
          description:
            'If this object is a permission of a score, this property will contain the unique identifier of the score',
        }),
      ),
      user: t.Optional(UserPublicSchema),
      userEmail: t.Optional(
        t.String({
          description:
            'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
        }),
      ),
    }),
  ],
  {
    description:
      'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
  },
)

export const CollectionPrivacySchema = t.Literal('private', {
  description:
    'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
})

export const CollectionTypeSchema = t.UnionEnum(
  ['root', 'regular', 'sharedWithMe', 'sharedWithGroup', 'trash'],
  {
    description:
      'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
    default: undefined,
  },
)

export const CollectionSchema = t.Object(
  {
    app: t.Optional(
      t.String({
        description: 'If this directory is dedicated to an app, the unique idenfier of this app',
      }),
    ),
    capabilities: t.Optional(
      t.Object(
        {
          canAddScores: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
            }),
          ),
          canDelete: t.Optional(
            t.Boolean({ description: 'Whether the current user can delete the collection\n' }),
          ),
          canDeleteScores: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
            }),
          ),
          canEdit: t.Optional(
            t.Boolean({
              description: 'Whether the current user can modify the metadata for the collection\n',
            }),
          ),
          canShare: t.Optional(
            t.Boolean({
              description:
                'Whether the current user can modify the sharing settings for the collection\n',
            }),
          ),
        },
        {
          description:
            'Capabilities the current user has on this collection. Each capability corresponds to a fine-grained action that a user may take.',
        },
      ),
    ),
    collaborators: t.Optional(
      t.Array(ResourceCollaboratorSchema, {
        description: 'The list of the collaborators of the collection',
      }),
    ),
    collections: t.Optional(
      t.Array(t.String(), {
        description:
          'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
      }),
    ),
    creationDate: t.Optional(t.Date({ description: 'The date when the collection was created' })),
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        description: 'The url where the collection can be viewed in a web browser',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier of the collection' })),
    privacy: t.Optional(CollectionPrivacySchema),
    rights: t.Optional(ResourceRightsSchema),
    sharingKey: t.Optional(
      t.String({
        description:
          'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the collection' })),
    type: t.Optional(CollectionTypeSchema),
    user: t.Optional(UserPublicSummarySchema),
  },
  { description: 'Collection of scores' },
)

export const CollectionCreationSchema = t.Object(
  {
    privacy: CollectionPrivacySchema,
    title: t.String({ minLength: 1, maxLength: 300, description: 'The title of the collection' }),
  },
  { example: { privacy: 'private', title: 'Jazz scores' } },
)

export const CollectionModificationSchema = t.Object(
  {
    privacy: t.Optional(CollectionPrivacySchema),
    title: t.Optional(
      t.String({ minLength: 1, maxLength: 300, description: 'The title of the collection' }),
    ),
  },
  { description: 'Edit the collection metadata' },
)

export const FlatErrorResponseSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'A corresponding code for this error' })),
    id: t.Optional(
      t.String({ description: 'An unique error identifier generated for the request' }),
    ),
    message: t.Optional(t.String({ description: 'A printable message for this message' })),
    param: t.Optional(t.String({ description: 'The related parameter that caused the error' })),
  },
  {
    example: { code: 'CLIENT_ERROR', id: '123456789', message: 'Invalid request' },
    description: 'An API Error response',
  },
)

export const FlatLocalesSchema = t.UnionEnum(
  [
    'en',
    'en-GB',
    'es',
    'fr',
    'de',
    'it',
    'ja',
    'ko',
    'nl',
    'pl',
    'pt',
    'pt-BR',
    'ro',
    'ru',
    'sv',
    'tr',
    'zh-Hans',
  ],
  { description: 'The user language', default: 'en' },
)

export const LicenseModeSchema = t.UnionEnum(['credit', 'site'], {
  description: 'Mode of the license',
  default: undefined,
})

export const LicenseSourcesSchema = t.UnionEnum(
  ['order', 'trial', 'voucher', 'distributor', 'subscription', 'appStore'],
  { description: 'Source of the license', default: 'order' },
)

export const LmsNameSchema = t.UnionEnum(
  ['canvas', 'moodle', 'schoology', 'blackboard', 'desire2learn', 'sakai', 'schoolbox', 'other'],
  { description: 'LMS name', default: undefined },
)

export const LtiCredentialsSchema = t.Object(
  {
    consumerKey: t.Optional(t.String({ description: 'OAuth 1 Consumer Key' })),
    consumerSecret: t.Optional(t.String({ description: 'OAuth 1 Consumer Secret' })),
    creationDate: t.Optional(t.Date({ description: 'The creation date of thse credentials' })),
    creator: t.Optional(
      t.String({ description: 'Unique identifier of the user who created these credentials' }),
    ),
    id: t.Optional(
      t.String({ description: 'The unique identifier of this couple of credentials' }),
    ),
    lastUsage: t.Optional(t.Date({ description: 'The last time these credentials were used' })),
    lms: t.Optional(LmsNameSchema),
    name: t.Optional(t.String({ description: 'Name of the couple of credentials' })),
    organization: t.Optional(
      t.String({
        description: 'The unique identifier of the Organization associated to these credentials',
      }),
    ),
  },
  {
    example: {
      consumerKey: '200082F5-FAFD-4C6E-BB19-7DAB5D6264D4',
      consumerSecret: '168b6181c05eae14298176a274273e4ebef0d15555fe3e80c6a98ccd57d0c3b6',
      creationDate: '2017-06-06T11:03:01.955000Z',
      creator: '5832bf149995c4024bd6de7d',
      id: '59368be5c66caf895ee02387',
      lastUsage: '2017-06-13T16:02:34.324000Z',
      lms: 'canvas',
      name: 'My couple of credentials for Canvas',
      organization: '5832c801a4bedc05f4fb4993',
    },
    description: 'A couple of LTI 1.x OAuth credentials',
  },
)

export const LtiCredentialsCreationSchema = t.Object(
  {
    lms: LmsNameSchema,
    name: t.String({ maxLength: 300, description: 'Name of the couple of credentials' }),
  },
  {
    example: { lms: 'canvas', name: 'My couple of credentials for Canvas' },
    description: 'Creation of a couple of LTI 1.x OAuth credentials',
  },
)

export const OrganizationInvitationSchema = t.Object(
  {
    customCode: t.Optional(
      t.String({ description: 'Enrollment code to use when joining this organization' }),
    ),
    email: t.Optional(t.String({ description: 'The email address this invitation was sent to' })),
    id: t.Optional(t.String({ description: 'The invitation unique identifier' })),
    invitedBy: t.Optional(
      t.String({ description: 'The unique identifier of the User who created this invitation' }),
    ),
    organization: t.Optional(
      t.String({ description: 'The unique identifier of the Organization owning this class' }),
    ),
    organizationRole: t.Optional(OrganizationRolesSchema),
    usedBy: t.Optional(
      t.String({ description: 'The unique identifier of the User who used this invitation' }),
    ),
  },
  {
    example: {
      creationDate: '2017-07-02T15:05:15.576000Z',
      customCode: 'u5raQ7pZ',
      email: 'edu@flat.io',
      id: '59590bab53b1af260610000',
      invitedBy: '55b8d8f395c8db031ed00000',
      organization: '55df29a6694e4a3953100000',
      organizationRole: 'teacher',
    },
    description: 'Details of an invitation to join an organization',
  },
)

export const OrganizationInvitationCreationSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email address you want to send the invitation to' }),
    ),
    organizationRole: t.Optional(OrganizationRolesSchema),
  },
  {
    example: { email: 'edu@flat.io', organizationRole: 'teacher' },
    description: 'The parameters to create an organization invitation',
  },
)

export const ResourceCollaboratorCreationSchema = t.Object(
  {
    aclAdmin: t.Optional(
      t.Boolean({
        description:
          '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
        default: false,
      }),
    ),
    aclRead: t.Optional(
      t.Boolean({
        description:
          '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
        default: true,
      }),
    ),
    aclWrite: t.Optional(
      t.Boolean({
        description: '`True` if the related user can modify the score.\n',
        default: false,
      }),
    ),
    group: t.Optional(t.String({ description: 'The unique identifier of a Flat group' })),
    user: t.Optional(t.String({ description: 'The unique identifier of a Flat user' })),
    userEmail: t.Optional(
      t.String({ description: 'Fill this field to invite an individual user by email.\n' }),
    ),
    userToken: t.Optional(
      t.String({ description: 'Token received in an invitation to join the score.\n' }),
    ),
  },
  {
    example: { aclAdmin: false, aclRead: true, aclWrite: true, userEmail: 'jdoe@flat.io' },
    description: 'Add a collaborator to a resource.',
  },
)

export const ScoreCommentContextSchema = t.Object(
  {
    measureUuids: t.Array(t.String(), { description: 'The list of measure UUIds' }),
    partUuid: t.String({ description: 'The unique identifier (UUID) of the score part' }),
    staffIdx: t.Optional(
      t.Number({ description: '(Deprecated, use `staffUuid`) The identififer of the staff' }),
    ),
    staffUuid: t.Optional(t.String({ description: 'The unique identififer (UUID) of the staff' })),
    startDpq: t.Number(),
    startTimePos: t.Number(),
    stopDpq: t.Number(),
    stopTimePos: t.Number(),
  },
  {
    example: {
      measureUuids: [
        'e6a6a60b-8710-f819-9a49-e907b19c6f1f',
        'da83d93c-e3a6-3c73-1bbe-15e5131d6437',
        '056ec5eb-9213-df56-6ae8-d9b99673dc48',
      ],
      partUuid: '91982db7-2e6d-285e-7a19-76b4bd005b8b',
      staffUuid: '9395d8f3-f42b-47b6-8c5d-6ba704961ec0',
      startDpq: 1,
      startTimePos: 2,
      stopDpq: 1,
      stopTimePos: 3,
    },
    description:
      'The context of the comment (for inline/contextualized comments). A context will include all the information related to the location of the comment (i.e. score parts, range of measure, time position).\n',
  },
)

export const ScoreCommentSchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        description:
          'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
      }),
    ),
    context: t.Optional(ScoreCommentContextSchema),
    date: t.Optional(t.Date({ description: 'The date when the comment was posted' })),
    id: t.Optional(t.String({ description: 'The comment unique identifier' })),
    mentions: t.Optional(
      t.Array(t.String(), { description: 'The list of user identifier mentioned on the score' }),
    ),
    modificationDate: t.Optional(
      t.Date({ description: 'The date of the last comment modification' }),
    ),
    rawComment: t.Optional(
      t.String({
        description:
          'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
      }),
    ),
    replyTo: t.Optional(
      t.String({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      }),
    ),
    resolved: t.Optional(
      t.Boolean({
        description:
          'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
      }),
    ),
    resolvedBy: t.Optional(
      t.String({
        description:
          'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
      }),
    ),
    revision: t.Optional(
      t.String({ description: 'The unique identifier of revision the comment was posted' }),
    ),
    score: t.Optional(
      t.String({ description: 'The unique identifier of the score where the comment was posted' }),
    ),
    spam: t.Optional(
      t.Boolean({
        description:
          '`true  if the message has been detected as spam and hidden from other users\n',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['document', 'inline'], {
        description: 'The type of the comment',
        default: undefined,
      }),
    ),
    user: t.Optional(t.String({ description: 'The author unique identifier' })),
  },
  {
    example: {
      comment: '@[000000000000000000000000:flat] Great work!',
      context: {
        measureUuids: [
          'e6a6a60b-8710-f819-9a49-e907b19c6f1f',
          'da83d93c-e3a6-3c73-1bbe-15e5131d6437',
          '056ec5eb-9213-df56-6ae8-d9b99673dc48',
        ],
        partUuid: '91982db7-2e6d-285e-7a19-76b4bd005b8b',
        staffUuid: '9395d8f3-f42b-47b6-8c5d-6ba704961ec0',
        startDpq: 1,
        startTimePos: 2,
        stopDpq: 1,
        stopTimePos: 3,
      },
      date: '2017-01-26T20:29:10.622000Z',
      id: '000000000000000000000010',
      mentions: ['000000000000000000000000'],
      modificationDate: '2017-01-26T21:29:10.622000Z',
      rawComment: '@flat: Great work!',
      replyTo: '000000000000000000000000',
      resolved: true,
      resolvedBy: '000000000000000000000000',
      revision: '000000000000000000000011',
      score: '000000000000000000000042',
      spam: false,
      type: 'inline',
      user: '000000000000000000000001',
    },
    description: 'Comment added on a sheet music',
  },
)

export const ScoreCommentCreationSchema = t.Object(
  {
    comment: t.String({
      description:
        'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
    }),
    context: t.Optional(ScoreCommentContextSchema),
    mentions: t.Optional(
      t.Array(t.String(), {
        description: 'The list of user identifiers mentioned in this comment',
      }),
    ),
    rawComment: t.Optional(
      t.String({
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      }),
    ),
    replyTo: t.Optional(
      t.String({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      }),
    ),
    revision: t.Optional(
      t.String({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      }),
    ),
  },
  {
    example: {
      comment: '@[000000000000000000000000:flat] Great work!',
      context: {
        measureUuids: [
          'e6a6a60b-8710-f819-9a49-e907b19c6f1f',
          'da83d93c-e3a6-3c73-1bbe-15e5131d6437',
          '056ec5eb-9213-df56-6ae8-d9b99673dc48',
        ],
        partUuid: '91982db7-2e6d-285e-7a19-76b4bd005b8b',
        staffUuid: '9395d8f3-f42b-47b6-8c5d-6ba704961ec0',
        startDpq: 1,
        startTimePos: 2,
        stopDpq: 1,
        stopTimePos: 3,
      },
      mentions: ['000000000000000000000000'],
      rawComment: '@flat: Great work!',
      replyTo: '000000000000000000000000',
      revision: '000000000000000000000010',
    },
    description: 'Creation of a comment',
  },
)

export const ScoreCommentUpdateSchema = t.Object(
  {
    comment: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10000,
        description:
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      }),
    ),
    context: t.Optional(ScoreCommentContextSchema),
    rawComment: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 10000,
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      }),
    ),
    revision: t.Optional(
      t.String({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      }),
    ),
  },
  {
    example: {
      comment: '@[000000000000000000000000:flat] Great work!',
      context: {
        measureUuids: [
          'e6a6a60b-8710-f819-9a49-e907b19c6f1f',
          'da83d93c-e3a6-3c73-1bbe-15e5131d6437',
          '056ec5eb-9213-df56-6ae8-d9b99673dc48',
        ],
        partUuid: '91982db7-2e6d-285e-7a19-76b4bd005b8b',
        staffUuid: '9395d8f3-f42b-47b6-8c5d-6ba704961ec0',
        startDpq: 1,
        startTimePos: 2,
        stopDpq: 1,
        stopTimePos: 3,
      },
      mentions: ['000000000000000000000000'],
      rawComment: '@flat: Great work!',
      replyTo: '000000000000000000000000',
      revision: '000000000000000000000011',
    },
    description: 'Update of a comment',
  },
)

export const ScoreCommentsCountsSchema = t.Object(
  {
    monthly: t.Optional(
      t.Number({ description: 'The monthly unique number of comments added to the score' }),
    ),
    total: t.Optional(t.Number({ description: 'The total number of comments added to the score' })),
    unique: t.Optional(
      t.Number({ description: 'The unique (1/user) number of comments added to the score' }),
    ),
    weekly: t.Optional(
      t.Number({ description: 'The weekly unique number of comments added to the score' }),
    ),
  },
  {
    example: { monthly: 30, total: 42, unique: 35, weekly: 10 },
    description:
      "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
  },
)

export const ScorePrivacySchema = t.UnionEnum(
  ['public', 'private', 'organizationPublic', 'privateLink'],
  {
    description:
      'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
    default: undefined,
  },
)

export const ScoreSourceSchema = t.Object(
  {
    googleDrive: t.Optional(
      t.String({
        description:
          'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
      }),
    ),
  },
  { example: { googleDrive: '0B-0000000000000001' } },
)

export const ScoreCreationSchema = t.Object(
  {
    collection: t.Optional(
      t.String({
        description:
          'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      }),
    ),
    data: t.Optional(
      t.String({
        example: '<score-partwise version="3.0"></score-partwise>',
        description:
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
      }),
    ),
    dataEncoding: t.Optional(
      t.Literal('base64', {
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      }),
    ),
    filename: t.Optional(t.String({ description: 'If this is an imported file, its filename' })),
    googleDriveFolder: t.Optional(
      t.String({
        description:
          'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
      }),
    ),
    privacy: ScorePrivacySchema,
    source: t.Optional(ScoreSourceSchema),
    title: t.Optional(
      t.String({
        description:
          'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
      }),
    ),
  },
  {
    example: {
      data: '<score-partwise version="3.0"></score-partwise>',
      googleDriveFolder: '0B-0000000000000000',
      privacy: 'private',
      title: 'My new score',
    },
    description: 'A new created score',
  },
)

export const ScoreCreationTypeSchema = t.UnionEnum(['original', 'arrangement', 'other'], {
  description: 'The type of creation (an orginal, an arrangement)',
  default: undefined,
})

export const ScoreSummarySchema = t.Object(
  {
    htmlUrl: t.Optional(
      t.String({
        format: 'url',
        description: 'The url where the score can be viewed in a web browser',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the score' })),
    privacy: t.Optional(ScorePrivacySchema),
    sharingKey: t.Optional(
      t.String({
        description:
          'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the score' })),
    user: t.Optional(UserPublicSummarySchema),
  },
  {
    example: {
      htmlUrl: 'https://flat.io/score/000000000000000000000000',
      id: '000000000000000000000000',
      privacy: 'private',
      title: 'My score',
      user: {
        id: '000000000000000000000001',
        name: 'Flat Team',
        picture: 'https://flat.io/img/logo_flat.svg',
        printableName: 'Flat Team',
        username: 'flat',
      },
    },
    description: 'A summary of the score details',
  },
)

export const ScoreLicenseSchema = t.UnionEnum(
  ['copyright', 'cc0', 'cc-by', 'cc-by-sa', 'cc-by-nd', 'cc-by-nc', 'cc-by-nc-sa', 'cc-by-nc-nd'],
  {
    description:
      'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
    default: undefined,
  },
)

export const ScoreLikesCountsSchema = t.Object(
  {
    monthly: t.Optional(t.Number({ description: 'The number of new likes during the last month' })),
    total: t.Optional(t.Number({ description: 'The total number of likes of the score' })),
    weekly: t.Optional(t.Number({ description: 'The number of new likes during the last week' })),
  },
  {
    example: { monthly: 30, total: 42, weekly: 10 },
    description:
      'A computed version of the weekly, monthly and total of number of likes\nfor a score\n',
  },
)

export const ScorePlaysCountsSchema = t.Object(
  {
    monthly: t.Optional(t.Number({ description: 'The monthly number of plays of the score' })),
    total: t.Optional(t.Number({ description: 'The total number of plays of the score' })),
    weekly: t.Optional(t.Number({ description: 'The weekly number of plays of the score' })),
  },
  {
    example: { monthly: 30, total: 42, weekly: 10 },
    description:
      'A computed version of the total, weekly, and monthly number of plays of\nthe score\n',
  },
)

export const ScoreViewsCountsSchema = t.Object(
  {
    monthly: t.Optional(t.Number({ description: 'The monthly number of views of the score' })),
    total: t.Optional(t.Number({ description: 'The total number of views of the score' })),
    weekly: t.Optional(t.Number({ description: 'The weekly number of views of the score' })),
  },
  {
    example: { monthly: 30, total: 42, weekly: 10 },
    description:
      'A computed version of the total, weekly, and monthly number of views of\nthe score\n',
  },
)

export const ScoreDetailsSchema = t.Intersect(
  [
    ScoreSummarySchema,
    t.Object({
      arranger: t.Optional(t.String({ description: 'Arranger of the score' })),
      collaborators: t.Optional(
        t.Array(ResourceCollaboratorSchema, {
          description: 'The list of the collaborators of the score',
        }),
      ),
      collections: t.Optional(
        t.Array(t.String(), {
          description:
            'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
        }),
      ),
      comments: t.Optional(ScoreCommentsCountsSchema),
      composer: t.Optional(t.String({ description: 'Composer of the score' })),
      creationDate: t.Optional(t.Date({ description: 'The date when the score was created' })),
      creationType: t.Optional(ScoreCreationTypeSchema),
      description: t.Optional(t.String({ description: 'Description of the creation' })),
      durationTime: t.Optional(
        t.Number({ description: 'In seconds, an approximative duration of the score' }),
      ),
      googleDriveFileId: t.Optional(
        t.String({
          description:
            'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
        }),
      ),
      instruments: t.Optional(
        t.Array(t.String(), {
          description:
            "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
        }),
      ),
      license: t.Optional(ScoreLicenseSchema),
      licenseText: t.Optional(
        t.String({ description: 'Additional license text written on the exported/printed score' }),
      ),
      likes: t.Optional(ScoreLikesCountsSchema),
      lyricist: t.Optional(t.String({ description: 'Lyricist of the score' })),
      mainTempoQpm: t.Optional(t.Number({ description: 'The main tempo of the score (in QPM)' })),
      modificationDate: t.Optional(
        t.Date({ description: 'The date of the last revision of the score' }),
      ),
      numberMeasures: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of measures in the score',
        }),
      ),
      organization: t.Optional(
        t.String({
          description:
            'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
        }),
      ),
      parentScore: t.Optional(
        t.String({
          description: 'If the score has been forked, the unique identifier of the parent score.\n',
        }),
      ),
      plays: t.Optional(ScorePlaysCountsSchema),
      publicationDate: t.Optional(
        t.Date({ description: 'The date when the score was published on Flat' }),
      ),
      rights: t.Optional(ResourceRightsSchema),
      samples: t.Optional(
        t.Array(t.String(), {
          description:
            'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
        }),
      ),
      subtitle: t.Optional(t.String({ description: 'Subtitle of the score' })),
      tags: t.Optional(
        t.Array(t.String({ pattern: '^[a-zA-Z0-9]{1,30}$' }), {
          description: 'Tags describing the score',
        }),
      ),
      views: t.Optional(ScoreViewsCountsSchema),
    }),
  ],
  { description: 'The score and all its details' },
)

export const ScoreForkSchema = t.Object(
  {
    collection: t.Optional(
      t.String({
        description:
          'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
        default: 'root',
      }),
    ),
  },
  { description: 'Options to fork the score' },
)

export const ScoreModificationSchema = t.Object(
  {
    arranger: t.Optional(t.String({ description: 'The arranger of the score' })),
    composer: t.Optional(t.String({ description: 'The composer of the score' })),
    creationType: t.Optional(ScoreCreationTypeSchema),
    description: t.Optional(
      t.String({ maxLength: 2000, description: 'Description of the creation' }),
    ),
    license: t.Optional(ScoreLicenseSchema),
    licenseText: t.Optional(t.String({ description: 'The rights info written on the score' })),
    lyricist: t.Optional(t.String({ description: 'The lyricist of the score' })),
    privacy: t.Optional(ScorePrivacySchema),
    sharingKey: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{128}$',
        description:
          'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'The subtitle of the score' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags describing the score' })),
    title: t.Optional(t.String({ description: 'The title of the score' })),
  },
  { example: { privacy: 'private' }, description: 'Edit the score metadata' },
)

export const ScoreRevisionStatisticsSchema = t.Object(
  {
    additions: t.Optional(
      t.Number({ description: 'The number of additions operations in the last revision' }),
    ),
    deletions: t.Optional(
      t.Number({ description: 'The number of deletions operations in the last revision' }),
    ),
  },
  {
    example: { additions: 24, deletions: 5 },
    description: 'The statistics related to the score revision (additions and deletions)\n',
  },
)

export const ScoreRevisionSchema = t.Object(
  {
    autosave: t.Optional(
      t.Boolean({
        description:
          'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
      }),
    ),
    collaborators: t.Optional(
      t.Array(
        t.String({
          description:
            'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
        }),
      ),
    ),
    creationDate: t.Optional(t.Date({ description: 'The date when this revision was created' })),
    description: t.Optional(t.String({ description: 'A description associated to the revision' })),
    event: t.Optional(t.String({ description: 'The last event (action id) of the revision' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the revision.' })),
    statistics: t.Optional(ScoreRevisionStatisticsSchema),
    user: t.Optional(t.String({ description: 'The user identifier who created the revision' })),
  },
  {
    example: {
      autosave: true,
      collaborators: ['000000000000000000000010', '000000000000000000000020'],
      creationDate: '2017-01-26T20:29:10.622000Z',
      description: 'New revision',
      user: '000000000000000000000020',
    },
    description: 'A score revision metadata',
  },
)

export const ScoreRevisionCreationSchema = t.Object(
  {
    autosave: t.Optional(
      t.Boolean({
        description: 'Must be set to `true` if the revision was created automatically.\n',
      }),
    ),
    data: t.String({
      example: '<score-partwise version="3.0"></score-partwise>',
      description:
        'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
    }),
    dataEncoding: t.Optional(
      t.Literal('base64', {
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A description associated to the revision' })),
  },
  {
    example: {
      autosave: true,
      data: '<score-partwise version="3.0"></score-partwise>',
      description: 'New revision',
      history: [
        {
          args: {
            measureUuid: '0be9f739-3213-f312-bb0a-00ad0c787ef7',
            previousUuid: '888cb742-2110-a050-ba71-28300ba6d61f',
          },
          fnc: 'action.AddMeasure',
          id: 'b278ad43-2e99-4e60-a782-ac119b294ab8',
          userId: '000000000000000000000010',
        },
      ],
    },
    description: 'A new created revision',
  },
)

export const ScoreTrackStateSchema = t.UnionEnum(['draft', 'completed', 'deleted'], {
  description: 'State of the track',
  default: 'draft',
})

export const ScoreTrackPointSchema = t.Object(
  {
    measureUuid: t.Optional(
      t.String({ format: 'uuid', description: 'The measure unique identifier' }),
    ),
    time: t.Number({ description: 'The corresponding time in seconds' }),
    type: t.UnionEnum(['measure', 'end'], {
      description:
        'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
      default: undefined,
    }),
  },
  {
    example: { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
    description: 'A track synchronization point',
  },
)

export const ScoreTrackTypeSchema = t.UnionEnum(['audio', 'soundcloud', 'youtube', 'vimeo'], {
  description: 'The type of an audio track',
  default: undefined,
})

export const ScoreTrackSchema = t.Object(
  {
    creationDate: t.Optional(t.Date({ description: 'The creation date of the track' })),
    creator: t.Optional(t.String({ description: 'The unique identifier of the track creator' })),
    default: t.Optional(
      t.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the score track' })),
    mediaId: t.Optional(
      t.String({
        description:
          'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
      }),
    ),
    modificationDate: t.Optional(t.Date({ description: 'The modification date of the track' })),
    score: t.Optional(t.String({ description: 'The unique identifier of the score' })),
    state: t.Optional(ScoreTrackStateSchema),
    synchronizationPoints: t.Optional(t.Array(ScoreTrackPointSchema)),
    title: t.Optional(t.String({ description: 'Title of the track' })),
    type: t.Optional(ScoreTrackTypeSchema),
    url: t.Optional(t.String({ description: 'The URL of the track' })),
  },
  {
    example: {
      creationDate: '2017-10-22T14:58:22.753000Z',
      creator: '5815d4b53269d90d2c80b71c',
      default: true,
      id: '59ecb20e563736b1e1f75dce',
      mediaId: 'dQw4w9WgXcQ',
      modificationDate: '2017-10-22T14:58:33.424000Z',
      score: '59a29d96f35a6411d7508bdd',
      state: 'completed',
      synchronizationPoints: [
        { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
        { time: 213, type: 'end' },
      ],
      title: 'Rick Astley - Never Gonna Give You Up',
      type: 'youtube',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    description: 'An audio track for a score',
  },
)

export const ScoreTrackCreationSchema = t.Object(
  {
    default: t.Optional(
      t.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    state: t.Optional(ScoreTrackStateSchema),
    synchronizationPoints: t.Optional(t.Array(ScoreTrackPointSchema)),
    title: t.Optional(t.String({ description: 'Title of the track' })),
    url: t.Optional(t.String({ description: 'The URL of the track' })),
  },
  {
    example: {
      default: true,
      state: 'draft',
      synchronizationPoints: [
        { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
        { time: 213, type: 'end' },
      ],
      title: 'Rick Astley - Never Gonna Give You Up',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    description:
      'Creation of a new track. This one must contain the URL of the track or the corresponding file\n',
  },
)

export const ScoreTrackUpdateSchema = t.Object(
  {
    default: t.Optional(
      t.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    state: t.Optional(ScoreTrackStateSchema),
    synchronizationPoints: t.Optional(t.Array(ScoreTrackPointSchema)),
    title: t.Optional(t.String({ description: 'Title of the track' })),
  },
  {
    example: {
      default: true,
      state: 'draft',
      synchronizationPoints: [
        { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
        { time: 213, type: 'end' },
      ],
      title: 'Rick Astley - Never Gonna Give You Up',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    description: 'Update an existing track.\n',
  },
)

export const UserAdminUpdateSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email', description: 'Email of the account' })),
    firstname: t.Optional(t.String({ maxLength: 60, description: 'First name of the user' })),
    lastname: t.Optional(t.String({ maxLength: 60, description: 'Last name of the user' })),
    organizationRole: t.Optional(OrganizationRolesSchema),
    password: t.Optional(
      t.String({ minLength: 6, maxLength: 1000, description: 'Password of the account' }),
    ),
    username: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 30,
        description: 'Username of the account',
      }),
    ),
  },
  { description: 'User update as an organization admin' },
)

export const UserCreationSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email', description: 'Email of the new account' })),
    firstname: t.Optional(t.String({ maxLength: 60, description: 'First name of the user' })),
    lastname: t.Optional(t.String({ maxLength: 60, description: 'Last name of the user' })),
    locale: t.Optional(FlatLocalesSchema),
    password: t.String({
      minLength: 6,
      maxLength: 1000,
      description: 'Password of the new account',
    }),
    username: t.String({
      pattern: '^[A-Za-z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 30,
      description: 'Username of the new account',
    }),
  },
  { description: 'User creation' },
)

export const UserDetailsSchema = t.Intersect(
  [
    UserPublicSchema,
    t.Object({
      coverPictureFile: t.Optional(
        t.Union([t.String({ description: 'The ID of the user profile cover picture' }), t.Null()]),
      ),
      id: t.Optional(t.String({ description: 'Identifier of the user' })),
      locale: t.Optional(FlatLocalesSchema),
      pictureFile: t.Optional(
        t.Union([t.String({ description: 'The ID of the user profile picture' }), t.Null()]),
      ),
      privateProfile: t.Optional(
        t.Boolean({
          description: 'Tell either this user profile is private or not (individual accounts only)',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['user', 'guest'], { description: 'The type of account', default: undefined }),
      ),
    }),
  ],
  { description: 'User details' },
)

export const UserDetailsAdminSchema = t.Intersect(
  [
    UserPublicSummarySchema,
    t.Object({
      email: t.Optional(t.String({ format: 'email', description: 'Email of the user' })),
      lastActivityDate: t.Optional(t.Date({ description: 'Date of the last user activity' })),
      license: t.Optional(
        t.Object(
          {
            active: t.Optional(t.Boolean({ description: 'ID of the current license' })),
            expirationDate: t.Optional(t.Date({ description: 'Date when the license expires' })),
            id: t.Optional(t.String({ description: 'ID of the current license' })),
            mode: t.Optional(LicenseModeSchema),
            source: t.Optional(LicenseSourcesSchema),
          },
          { description: 'Current active license of the user' },
        ),
      ),
    }),
  ],
  { description: 'User details (view for organization teacher / admin)' },
)
