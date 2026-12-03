import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const MediaScoreSharingModeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('read'),
      Type.Literal('write'),
      Type.Literal('copy'),
      Type.Literal('performance'),
    ],
    {
      ref: 'MediaScoreSharingMode',
      description: 'The sharing mode of the score for classes post and assignments',
      default: 'read',
    },
  ),
)

export type MediaScoreSharingMode = Static<typeof MediaScoreSharingModeSchema>

export const MediaAttachmentSchema = Type.Object(
  {
    authorName: Type.Optional(
      Type.String({ description: 'The resolved author name of the attachment' }),
    ),
    authorUrl: Type.Optional(
      Type.String({ description: 'The resolved author url of the attachment' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The resolved description of the attachment' }),
    ),
    googleDriveFileId: Type.Optional(
      Type.String({ description: 'The ID of the Google Drive File' }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
      }),
    ),
    htmlHeight: Type.Optional(
      Type.String({ description: 'If the `html` is available, the height of the widget' }),
    ),
    htmlWidth: Type.Optional(
      Type.String({ description: 'If the `html` is available, the width of the widget' }),
    ),
    iconUrl: Type.Optional(Type.String({ description: 'The URL of the icon' })),
    lockScoreTemplate: Type.Optional(
      Type.Boolean({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The mine type of the file' })),
    revision: Type.Optional(
      Type.String({ description: 'An unique revision identifier of a score' }),
    ),
    score: Type.Optional(Type.String({ description: 'An unique Flat score identifier' })),
    sharingMode: Type.Optional(MediaScoreSharingModeSchema),
    thumbnailHeight: Type.Optional(
      Type.Integer({
        description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
      }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({
        description:
          'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
      }),
    ),
    thumbnailWidth: Type.Optional(
      Type.Integer({
        description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The resolved title of the attachment' })),
    track: Type.Optional(Type.String({ description: 'A unique track identifier' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('rich'),
          Type.Literal('photo'),
          Type.Literal('video'),
          Type.Literal('link'),
          Type.Literal('flat'),
          Type.Literal('googleDrive'),
          Type.Literal('worksheet'),
          Type.Literal('performance'),
        ],
        {
          description:
            'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
        },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'The url of the attachment' })),
    worksheet: Type.Optional(Type.String({ description: 'An unique worksheet identifier' })),
  },
  {
    ref: 'MediaAttachment',
    description:
      'Media attachment. The API will automatically resolve the details, oEmbed,\nand media available if possible and return them in this object\n',
    examples: [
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
  },
)

export type MediaAttachment = Static<typeof MediaAttachmentSchema>

export const GoogleClassroomCourseworkSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({ description: 'Absolute link to this coursework in the Classroom web UI' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifier of the coursework assigned by Classroom' }),
    ),
    state: Type.Optional(Type.String({ description: 'State of the coursework' })),
    topicId: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the topic where the assignment is created' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GoogleClassroomCoursework',
    description: 'A coursework on Google Classroom',
    examples: [
      {
        alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
        id: '1235665432',
        state: 'draft',
      },
    ],
  },
)

export type GoogleClassroomCoursework = Static<typeof GoogleClassroomCourseworkSchema>

export const MicrosoftGraphAssignmentSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description: 'Absolute link to this assignement in the Microsoft Teams web UI',
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String({ description: 'A Microsoft Teams assignment category ID' }), {
        description: 'List of categories where this assignment is published under',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifier of the assignement assigned by Microsoft Teams' }),
    ),
    state: Type.Optional(Type.String({ description: 'State of the assignment' })),
  },
  {
    ref: 'MicrosoftGraphAssignment',
    description: 'A Microsoft Teams asignment',
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        categories: ['0a012acd-6e78-4cd0-89a9-80d296e48f82'],
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'draft',
      },
    ],
  },
)

export type MicrosoftGraphAssignment = Static<typeof MicrosoftGraphAssignmentSchema>

export const GoogleClassroomSubmissionSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({ description: 'Absolute link to this coursework in the Classroom web UI' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifier of the coursework submission assigned by Classroom' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State of the submission on Google Classroom' }),
    ),
  },
  {
    ref: 'GoogleClassroomSubmission',
    description: 'A coursework submission on Google Classroom',
    examples: [
      {
        alternateLink:
          'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
        id: 'CgsI-00000000000',
        state: 'turned_in',
      },
    ],
  },
)

export type GoogleClassroomSubmission = Static<typeof GoogleClassroomSubmissionSchema>

export const MicrosoftGraphSubmissionSchema = Type.Object(
  {
    alternateLink: Type.Optional(
      Type.String({
        description: 'Absolute link to this submission in the Microsoft Teams web UI',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Identifier of the submission assigned by Microsoft Teams' }),
    ),
    state: Type.Optional(Type.String({ description: 'State of the submission' })),
  },
  {
    ref: 'MicrosoftGraphSubmission',
    description: 'A Microsoft Teams submission',
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'returned',
      },
    ],
  },
)

export type MicrosoftGraphSubmission = Static<typeof MicrosoftGraphSubmissionSchema>

export const AssignmentSubmissionStateSchema = Type.Union(
  [Type.Literal('created'), Type.Literal('turnedIn'), Type.Literal('returned')],
  { ref: 'AssignmentSubmissionState', description: 'State of the submission' },
)

export type AssignmentSubmissionState = Static<typeof AssignmentSubmissionStateSchema>

export const AssignmentSubmissionSchema = Type.Object(
  {
    assignment: Type.Optional(Type.String({ description: 'Unique identifier of the assignment' })),
    attachments: Type.Optional(Type.Array(MediaAttachmentSchema)),
    classroom: Type.Optional(
      Type.String({
        description: 'Unique identifier of the classroom where the assignment was posted\n',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({ description: 'The date when the submission was created' }),
    ),
    creator: Type.Optional(
      Type.String({ description: 'The User identifier of the student who created the submission' }),
    ),
    draftGrade: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        }),
        Type.Null(),
      ]),
    ),
    googleClassroom: Type.Optional(GoogleClassroomSubmissionSchema),
    grade: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Optional grade. If unset, no grade was set.' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier of the submission' })),
    maxPoints: Type.Optional(
      Type.Number({
        description:
          'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
      }),
    ),
    microsoftGraph: Type.Optional(MicrosoftGraphSubmissionSchema),
    returnCreator: Type.Optional(
      Type.String({
        description: 'The User unique identifier of the teacher who returned the submission\n',
      }),
    ),
    returnDate: Type.Optional(
      Type.String({ description: 'The date when the teacher returned the work' }),
    ),
    state: Type.Optional(AssignmentSubmissionStateSchema),
    submissionDate: Type.Optional(
      Type.String({ description: 'The date when the student submitted his work' }),
    ),
  },
  {
    ref: 'AssignmentSubmission',
    description: 'Assignment Submission',
    examples: [
      {
        assignment: '58c49068524c03ec576ca43c',
        attachments: [
          { score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' },
        ],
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
    ],
  },
)

export type AssignmentSubmission = Static<typeof AssignmentSubmissionSchema>

export const AssignmentTypeSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('newScore'),
    Type.Literal('scoreTemplate'),
    Type.Literal('sharedWriting'),
    Type.Literal('worksheet'),
    Type.Literal('performance'),
  ],
  { ref: 'AssignmentType', description: 'Type of the assignment' },
)

export type AssignmentType = Static<typeof AssignmentTypeSchema>

export const AssignmentSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(MediaAttachmentSchema)),
    canvas: Type.Optional(
      Type.Object(
        {
          alternateLink: Type.Optional(Type.String({ description: 'Link to Canvas assignment' })),
          id: Type.Optional(
            Type.String({ description: 'Unique identifier of the course on Canvas assignment' }),
          ),
        },
        { description: 'A Canvas LMS assignment' },
      ),
    ),
    classroom: Type.Optional(
      Type.String({
        description: 'The unique identifier of the class where this assignment was posted',
      }),
    ),
    cover: Type.Optional(Type.String({ description: 'The URL of the cover to display' })),
    coverFile: Type.Optional(Type.String({ description: 'The id of the cover to display' })),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of this assignment' }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'The User unique identifier of the creator of this assignment\n',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description and content of the assignment' }),
    ),
    dueDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The due date of this assignment, late submissions will be marked as\npaste due.\n',
      }),
    ),
    googleClassroom: Type.Optional(GoogleClassroomCourseworkSchema),
    lti: Type.Optional(
      Type.Object(
        { id: Type.Optional(Type.String({ description: 'Resource ID in the LMS' })) },
        { description: 'An LTI assignment' },
      ),
    ),
    maxPoints: Type.Optional(
      Type.Number({ description: 'If set, the grading will be enabled for the assignement\n' }),
    ),
    mfc: Type.Optional(
      Type.Object(
        {
          alternateLink: Type.Optional(
            Type.String({ description: 'Link to MusicFirst Classroom task' }),
          ),
          id: Type.Optional(
            Type.String({ description: 'Unique identifier of the course on MusicFirst Task' }),
          ),
        },
        { description: 'A MusicFirst Classroom assignment' },
      ),
    ),
    microsoftGraph: Type.Optional(MicrosoftGraphAssignmentSchema),
    scheduledDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('active'), Type.Literal('archived')], {
        description: 'State of the assignment',
      }),
    ),
    submissions: Type.Optional(Type.Array(AssignmentSubmissionSchema)),
    title: Type.Optional(Type.String({ description: 'Title of the assignment' })),
    type: Type.Optional(AssignmentTypeSchema),
  },
  {
    ref: 'Assignment',
    description: 'Assignment details',
    examples: [
      {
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
    ],
  },
)

export type Assignment = Static<typeof AssignmentSchema>

export const AssignmentCopySchema = Type.Object(
  {
    assignment: Type.Optional(
      Type.String({
        description:
          'An optional destination assignment where the original assignement will be copied. Must be a draft.',
      }),
    ),
    classroom: Type.Optional(
      Type.String({ description: 'The destination classroom where the assignment will be copied' }),
    ),
    scheduledDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
      }),
    ),
  },
  {
    ref: 'AssignmentCopy',
    description: 'Assignment copy operation',
    examples: [{ classroom: '0000000000000000' }],
  },
)

export type AssignmentCopy = Static<typeof AssignmentCopySchema>

export const ClassAttachmentCreationSchema = Type.Object(
  {
    googleDriveFileId: Type.Optional(
      Type.String({ description: 'The ID of the Google Drive File' }),
    ),
    lockScoreTemplate: Type.Optional(
      Type.Boolean({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      }),
    ),
    score: Type.Optional(
      Type.String({
        description:
          'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
      }),
    ),
    sharingMode: Type.Optional(MediaScoreSharingModeSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('flat'),
          Type.Literal('link'),
          Type.Literal('googleDrive'),
          Type.Literal('worksheet'),
        ],
        { description: 'The type of the attachment posted' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of the attachment.' })),
    worksheet: Type.Optional(Type.String({ description: 'An unique worksheet identifier' })),
  },
  {
    ref: 'ClassAttachmentCreation',
    description:
      'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
    examples: [{ score: '000000000000000001', sharingMode: 'copy', type: 'flat' }],
  },
)

export type ClassAttachmentCreation = Static<typeof ClassAttachmentCreationSchema>

export const AssignmentCreationSchema = Type.Object(
  {
    assignedStudents: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Identifiers for the students that have access to the assignment',
      }),
    ),
    assigneeMode: Type.Optional(
      Type.Union([Type.Literal('everyone'), Type.Literal('selected')], {
        description: 'Possible modes of assigning assignments',
      }),
    ),
    attachments: Type.Optional(Type.Array(ClassAttachmentCreationSchema)),
    cover: Type.Optional(
      Type.Union([Type.String({ description: 'The URL of the cover to display' }), Type.Null()]),
    ),
    coverFile: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the cover to display' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description and content of the assignment' }),
    ),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
        }),
        Type.Null(),
      ]),
    ),
    googleClassroom: Type.Optional(
      Type.Object(
        {
          topicId: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Identifier of the topic where the assignment is created',
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Google Classroom options for this assignment' },
      ),
    ),
    maxPoints: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description:
            'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
        }),
        Type.Null(),
      ]),
    ),
    microsoftGraph: Type.Optional(
      Type.Object(
        {
          categories: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'List of categories this assignment belongs to',
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Microsoft Graph options for this assignment' },
      ),
    ),
    nbPlaybackAuthorized: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The number of playback authorized on the scores of the assignment.',
        }),
        Type.Null(),
      ]),
    ),
    scheduledDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('active')], {
        description: 'State of the assignment',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the assignment' })),
    toolset: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the associated toolset' }), Type.Null()]),
    ),
    type: Type.Optional(AssignmentTypeSchema),
  },
  {
    ref: 'AssignmentCreation',
    description: 'Assignment creation details',
    examples: [
      {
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
    ],
  },
)

export type AssignmentCreation = Static<typeof AssignmentCreationSchema>

export const AssignmentSubmissionCommentSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ description: 'The comment text' })),
    date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the comment was posted' }),
    ),
    id: Type.Optional(Type.String({ description: 'The comment unique identifier' })),
    modificationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of the last comment modification',
      }),
    ),
    submission: Type.Optional(Type.String({ description: 'The submission unique identifier' })),
    unread: Type.Optional(
      Type.Boolean({ description: 'True if the comment is unread by the current user' }),
    ),
    user: Type.Optional(Type.String({ description: 'The author unique identifier' })),
  },
  {
    ref: 'AssignmentSubmissionComment',
    description: 'Feedback comment added to an assignment submission',
  },
)

export type AssignmentSubmissionComment = Static<typeof AssignmentSubmissionCommentSchema>

export const AssignmentSubmissionCommentCreationSchema = Type.Object(
  { comment: Type.String({ description: 'The comment text' }) },
  {
    ref: 'AssignmentSubmissionCommentCreation',
    description: 'Creation of a assignment submission comment',
  },
)

export type AssignmentSubmissionCommentCreation = Static<
  typeof AssignmentSubmissionCommentCreationSchema
>

export const AssignmentSubmissionHistorySchema = Type.Object(
  {
    attachment: Type.Optional(
      Type.Object({
        revision: Type.Optional(
          Type.String({ description: 'The revision identifier that changed' }),
        ),
        score: Type.Optional(Type.String({ description: 'The score identifier that changed' })),
      }),
    ),
    date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the submission was changed' }),
    ),
    draftGrade: Type.Optional(
      Type.Number({
        description: 'The numerator of the grade at this time in the submission grade history',
      }),
    ),
    grade: Type.Optional(
      Type.Number({
        description: 'The numerator of the grade at this time in the submission grade history',
      }),
    ),
    maxPoints: Type.Optional(
      Type.Number({
        description: 'The denominator of the grade at this time in the submission grade history',
      }),
    ),
    state: Type.Optional(AssignmentSubmissionStateSchema),
    users: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The user(s) unique identifier(s) who made the change',
      }),
    ),
  },
  { ref: 'AssignmentSubmissionHistory', description: 'History item of the submission' },
)

export type AssignmentSubmissionHistory = Static<typeof AssignmentSubmissionHistorySchema>

export const AssignmentSubmissionUpdateSchema = Type.Object(
  {
    attachments: Type.Optional(Type.Array(ClassAttachmentCreationSchema)),
    comments: Type.Optional(
      Type.Object({
        total: Type.Optional(
          Type.Number({ description: 'The total number of comments added to the submission' }),
        ),
        unread: Type.Optional(
          Type.Number({ description: 'The number of unread comments for the current user' }),
        ),
      }),
    ),
    draftGrade: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description:
            'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        }),
        Type.Null(),
      ]),
    ),
    grade: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description: 'Optional grade. If unset, no grade was set.',
        }),
        Type.Null(),
      ]),
    ),
    return: Type.Optional(
      Type.Boolean({ description: 'If `true`, the submission will be marked as done' }),
    ),
    submit: Type.Optional(
      Type.Boolean({ description: 'If `true`, the submission will be marked as done' }),
    ),
  },
  {
    ref: 'AssignmentSubmissionUpdate',
    description: 'Assignment Submission creation',
    examples: [
      {
        attachments: [
          { score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' },
        ],
        submit: true,
      },
    ],
  },
)

export type AssignmentSubmissionUpdate = Static<typeof AssignmentSubmissionUpdateSchema>

export const ClassCreationSchema = Type.Object(
  {
    name: Type.String({ maxLength: 255, description: 'The name of the new class' }),
    section: Type.Optional(
      Type.String({ maxLength: 255, description: 'The section of the new class' }),
    ),
  },
  {
    ref: 'ClassCreation',
    description: 'Creation of a classroom',
    examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
  },
)

export type ClassCreation = Static<typeof ClassCreationSchema>

export const ClassStateSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('archived')],
  { ref: 'ClassState', description: 'The state of a classroom' },
)

export type ClassState = Static<typeof ClassStateSchema>

export const GroupTypeSchema = Type.Union(
  [Type.Literal('generic'), Type.Literal('classTeachers'), Type.Literal('classStudents')],
  { ref: 'GroupType', description: 'The type of the group' },
)

export type GroupType = Static<typeof GroupTypeSchema>

export const GroupDetailsSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the group was create' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the group' })),
    name: Type.Optional(Type.String({ description: 'The displayable name of the group' })),
    organization: Type.Optional(
      Type.String({ description: 'The unique identifier of the Organization owning the group' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description: '`true` if the properties and members of this group are in in read-only\n',
      }),
    ),
    type: Type.Optional(GroupTypeSchema),
    usersCount: Type.Optional(Type.Number({ description: 'The number of students in this group' })),
  },
  {
    ref: 'GroupDetails',
    description: 'The details of a group',
    examples: [
      {
        creationDate: '2017-07-02T15:02:40.207000Z',
        id: '58c4955c226ffff257211a00',
        name: '5th Grade - Teachers',
        organization: '0000000000000000000000042',
        readOnly: false,
        type: 'classTeachers',
        usersCount: 2,
      },
    ],
  },
)

export type GroupDetails = Static<typeof GroupDetailsSchema>

export const ClassDetailsSchema = Type.Object(
  {
    assignmentsCount: Type.Optional(
      Type.Number({ description: 'The number of assignments created in the class' }),
    ),
    canvas: Type.Optional(
      Type.Object(
        {
          domain: Type.Optional(
            Type.String({ description: 'Canvas instance domain (e.g. "canvas.instructure.com")' }),
          ),
          id: Type.Optional(
            Type.String({ description: 'Unique identifier of the course on Canvas' }),
          ),
        },
        { description: 'Meta information provided by Canvs LMS' },
      ),
    ),
    clever: Type.Optional(
      Type.Object(
        {
          creationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The creation date of the section on clever',
            }),
          ),
          id: Type.Optional(Type.String({ description: 'Clever section unique identifier' })),
          modificationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The last modification date of the section on clever',
            }),
          ),
          subject: Type.Optional(
            Type.Union(
              [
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
              ],
              { description: 'Normalized subject of the course' },
            ),
          ),
          termEndDate: Type.Optional(
            Type.String({ format: 'date-time', description: 'End date of the term' }),
          ),
          termName: Type.Optional(
            Type.String({ description: 'Name of the term when this course happens' }),
          ),
          termStartDate: Type.Optional(
            Type.String({ format: 'date-time', description: 'Beginning date of the term' }),
          ),
        },
        { description: 'Clever.com section-related information' },
      ),
    ),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the class was create' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optionnal description for this class' }),
    ),
    enrollmentCode: Type.Optional(
      Type.String({
        description:
          '[Teachers only] The enrollment code that can be used by the students to join the class\n',
      }),
    ),
    googleClassroom: Type.Optional(
      Type.Object(
        {
          alternateLink: Type.Optional(
            Type.String({ description: 'Absolute link to this course in the Classroom web UI' }),
          ),
          id: Type.Optional(
            Type.String({ description: 'The course identifier on Google Classroom' }),
          ),
        },
        { description: 'Google Classroom course-related information' },
      ),
    ),
    googleDrive: Type.Optional(
      Type.Object(
        {
          teacherFolderAlternateLink: Type.Optional(
            Type.String({ description: "[Teachers only] The Drive URL of the teachers' folder\n" }),
          ),
          teacherFolderId: Type.Optional(
            Type.String({
              description:
                "[Teachers only] The Drive directory identifier of the teachers' folder\n",
            }),
          ),
        },
        { description: 'Google Drive course-related information provided by Google Classroom' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the class' })),
    issues: Type.Optional(
      Type.Object(
        {
          sync: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  email: Type.Optional(
                    Type.String({
                      description: 'The email address of the user concerned by this sync issue',
                    }),
                  ),
                  id: Type.Optional(Type.String({ description: 'The account user identifier' })),
                  reason: Type.Optional(
                    Type.Union(
                      [Type.Literal('otherOrgnanization'), Type.Literal('personalSubscription')],
                      { description: 'The reason why the account cannot be synced' },
                    ),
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
    lti: Type.Optional(
      Type.Object(
        {
          contextId: Type.Optional(
            Type.String({ description: 'Unique context identifier provided' }),
          ),
          contextLabel: Type.Optional(Type.String({ description: 'Context label' })),
          contextTitle: Type.Optional(Type.String({ description: 'Context title' })),
        },
        { description: 'Meta information provided by the LTI consumer' },
      ),
    ),
    mfc: Type.Optional(
      Type.Object(
        {
          alternateLink: Type.Optional(
            Type.String({ description: 'Link to MusicFirst Classroom class' }),
          ),
          id: Type.Optional(
            Type.String({ description: 'Unique identifier of the course on MusicFirst Classroom' }),
          ),
        },
        { description: 'Meta information provided by Canvs LMS' },
      ),
    ),
    microsoftGraph: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.String({ description: 'The course identifier on Microsoft Graph' })),
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the class' })),
    organization: Type.Optional(
      Type.String({ description: 'The unique identifier of the Organization owning this class' }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'The unique identifier of the User owning this class' }),
    ),
    section: Type.Optional(Type.String({ description: 'The section of the class' })),
    state: Type.Optional(ClassStateSchema),
    studentsGroup: Type.Optional(GroupDetailsSchema),
    teachersGroup: Type.Optional(GroupDetailsSchema),
    theme: Type.Optional(
      Type.String({ description: 'The theme identifier using in Flat User Interface' }),
    ),
  },
  {
    ref: 'ClassDetails',
    description: 'A classroom',
    examples: [
      {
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
    ],
  },
)

export type ClassDetails = Static<typeof ClassDetailsSchema>

export const ClassRolesSchema = Type.Union([Type.Literal('teacher'), Type.Literal('student')], {
  ref: 'ClassRoles',
  description: "User's Class Role (for Edu users only)",
})

export type ClassRoles = Static<typeof ClassRolesSchema>

export const ClassUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ maxLength: 255, description: 'The name of the class' })),
    section: Type.Optional(
      Type.String({ maxLength: 255, description: 'The section of the class' }),
    ),
  },
  {
    ref: 'ClassUpdate',
    description: 'Update of a classroom',
    examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
  },
)

export type ClassUpdate = Static<typeof ClassUpdateSchema>

export const ResourceRightsSchema = Type.Object(
  {
    aclAdmin: Type.Optional(
      Type.Boolean({
        description:
          '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
        default: false,
      }),
    ),
    aclRead: Type.Optional(
      Type.Boolean({
        description: '`True` if the current user can read the current document\n',
        default: false,
      }),
    ),
    aclWrite: Type.Optional(
      Type.Boolean({
        description:
          '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
        default: false,
      }),
    ),
    isCollaborator: Type.Optional(
      Type.Boolean({
        description:
          '`True` if the current user is a collaborator of the current document (direct or via group).\n',
        default: false,
      }),
    ),
  },
  {
    ref: 'ResourceRights',
    description: 'The rights of the current user on a score or collection',
    examples: [{ aclAdmin: true, aclRead: true, aclWrite: true, isCollaborator: true }],
  },
)

export type ResourceRights = Static<typeof ResourceRightsSchema>

export const GroupSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of the group' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the group' })),
    name: Type.Optional(Type.String({ description: 'The display name of the group' })),
    organization: Type.Optional(
      Type.String({
        description:
          'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({ description: '`True` if the group is set in read-only\n' }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('generic'), Type.Literal('classTeachers'), Type.Literal('classStudents')],
        {
          description:
            'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
        },
      ),
    ),
    usersCount: Type.Optional(Type.Number({ description: 'The number of users in this group' })),
  },
  {
    ref: 'Group',
    description: 'A group of users',
    examples: [
      {
        creationDate: '2015-01-19T00:22:02.387000Z',
        id: '0000000000000000000000043',
        name: '5th grade',
        organization: '0000000000000000000000042',
        readOnly: true,
        type: 'classTeachers',
        userCount: 24,
      },
    ],
  },
)

export type Group = Static<typeof GroupSchema>

export const UserBasicsSchema = Type.Object(
  {
    firstname: Type.Optional(
      Type.String({ description: 'Firstname of the user (for education users)' }),
    ),
    id: Type.Optional(Type.String({ description: 'The user unique identifier' })),
    isFlatTeam: Type.Optional(
      Type.Boolean({ description: "Will be 'true' if user is part of the Flat Team" }),
    ),
    isPowerUser: Type.Optional(
      Type.Boolean({
        description: "User license status. 'true' if user is an individual Power user",
      }),
    ),
    lastname: Type.Optional(
      Type.String({ description: 'Lastname of the user (for education users)' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A displayable name for the user (for consumer users)' }),
    ),
    picture: Type.Optional(
      Type.Union([Type.String({ description: 'The URL of the picture to display' }), Type.Null()]),
    ),
    printableName: Type.Optional(
      Type.String({
        description:
          'The name that can be directly printed (name, firstname & lastname, or username)',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('guest')], {
        description: 'The type of user account',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The user name (unique for the organization)' }),
    ),
  },
  {
    ref: 'UserBasics',
    examples: [
      {
        id: '000000000000000000000001',
        isFlatTeam: true,
        isPowerUser: true,
        name: 'Flat Team',
        picture: 'https://flat.io/img/logo_flat.svg',
        printableName: 'Flat Team',
        username: 'flat',
      },
    ],
  },
)

export type UserBasics = Static<typeof UserBasicsSchema>

export const OrganizationRolesSchema = Type.Union(
  [Type.Literal('admin'), Type.Literal('billing'), Type.Literal('teacher'), Type.Literal('user')],
  { ref: 'OrganizationRoles', description: "User's Organization Role (for Edu users only)" },
)

export type OrganizationRoles = Static<typeof OrganizationRolesSchema>

export const UserPublicSummarySchema = Type.Intersect(
  [
    UserBasicsSchema,
    Type.Object({
      classRole: Type.Optional(ClassRolesSchema),
      htmlUrl: Type.Optional(
        Type.String({ description: 'Link to user profile (for Indiv. users only)' }),
      ),
      organization: Type.Optional(
        Type.String({ description: 'Organization ID (for Edu users only)' }),
      ),
      organizationRole: Type.Optional(OrganizationRolesSchema),
    }),
  ],
  { ref: 'UserPublicSummary', description: 'Public User details summary' },
)

export type UserPublicSummary = Static<typeof UserPublicSummarySchema>

export const UserPublicSchema = Type.Intersect(
  [
    UserPublicSummarySchema,
    Type.Object({
      bio: Type.Optional(Type.String({ description: "User's biography" })),
      coverPicture: Type.Optional(
        Type.String({ description: 'Cover picture (backgroud) for the profile' }),
      ),
      followersCount: Type.Optional(
        Type.Integer({ description: 'Number of followers the user have' }),
      ),
      followingCount: Type.Optional(
        Type.Integer({ description: 'Number of people the user follow' }),
      ),
      instruments: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
        }),
      ),
      likedScoresCount: Type.Optional(
        Type.Integer({ description: 'Number of the scores liked by the user' }),
      ),
      ownedPublicScoresCount: Type.Optional(
        Type.Integer({ description: 'Number of public scores the user have' }),
      ),
      profileTheme: Type.Optional(
        Type.String({ description: 'Theme (background) for the profile' }),
      ),
      registrationDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date the user signed up' }),
      ),
    }),
  ],
  { ref: 'UserPublic', description: 'Public User details' },
)

export type UserPublic = Static<typeof UserPublicSchema>

export const ResourceCollaboratorSchema = Type.Intersect(
  [
    ResourceRightsSchema,
    Type.Object({
      collection: Type.Optional(
        Type.String({
          description:
            'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
        }),
      ),
      group: Type.Optional(GroupSchema),
      id: Type.Optional(Type.String({ description: 'The unique identifier of the permission' })),
      invited: Type.Optional(
        Type.Boolean({
          description: 'If this property is `true`, this is still a pending invitation\n',
        }),
      ),
      score: Type.Optional(
        Type.String({
          description:
            'If this object is a permission of a score, this property will contain the unique identifier of the score',
        }),
      ),
      user: Type.Optional(UserPublicSchema),
      userEmail: Type.Optional(
        Type.String({
          description:
            'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
        }),
      ),
    }),
  ],
  {
    ref: 'ResourceCollaborator',
    description:
      'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
  },
)

export type ResourceCollaborator = Static<typeof ResourceCollaboratorSchema>

export const CollectionPrivacySchema = Type.Literal('private', {
  ref: 'CollectionPrivacy',
  description:
    'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
})

export type CollectionPrivacy = Static<typeof CollectionPrivacySchema>

export const CollectionTypeSchema = Type.Union(
  [
    Type.Literal('root'),
    Type.Literal('regular'),
    Type.Literal('sharedWithMe'),
    Type.Literal('sharedWithGroup'),
    Type.Literal('trash'),
  ],
  {
    ref: 'CollectionType',
    description:
      'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
  },
)

export type CollectionType = Static<typeof CollectionTypeSchema>

export const CollectionSchema = Type.Object(
  {
    app: Type.Optional(
      Type.String({
        description: 'If this directory is dedicated to an app, the unique idenfier of this app',
      }),
    ),
    capabilities: Type.Optional(
      Type.Object(
        {
          canAddScores: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
            }),
          ),
          canDelete: Type.Optional(
            Type.Boolean({ description: 'Whether the current user can delete the collection\n' }),
          ),
          canDeleteScores: Type.Optional(
            Type.Boolean({
              description:
                'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
            }),
          ),
          canEdit: Type.Optional(
            Type.Boolean({
              description: 'Whether the current user can modify the metadata for the collection\n',
            }),
          ),
          canShare: Type.Optional(
            Type.Boolean({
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
    collaborators: Type.Optional(
      Type.Array(ResourceCollaboratorSchema, {
        description: 'The list of the collaborators of the collection',
      }),
    ),
    collections: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the collection was created' }),
    ),
    htmlUrl: Type.Optional(
      Type.String({ description: 'The url where the collection can be viewed in a web browser' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier of the collection' })),
    privacy: Type.Optional(CollectionPrivacySchema),
    rights: Type.Optional(ResourceRightsSchema),
    sharingKey: Type.Optional(
      Type.String({
        description:
          'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the collection' })),
    type: Type.Optional(CollectionTypeSchema),
    user: Type.Optional(UserPublicSummarySchema),
  },
  { ref: 'Collection', description: 'Collection of scores' },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionCreationSchema = Type.Object(
  {
    privacy: CollectionPrivacySchema,
    title: Type.String({
      minLength: 1,
      maxLength: 300,
      description: 'The title of the collection',
    }),
  },
  { ref: 'CollectionCreation', examples: [{ privacy: 'private', title: 'Jazz scores' }] },
)

export type CollectionCreation = Static<typeof CollectionCreationSchema>

export const CollectionModificationSchema = Type.Object(
  {
    privacy: Type.Optional(CollectionPrivacySchema),
    title: Type.Optional(
      Type.String({ minLength: 1, maxLength: 300, description: 'The title of the collection' }),
    ),
  },
  { ref: 'CollectionModification', description: 'Edit the collection metadata' },
)

export type CollectionModification = Static<typeof CollectionModificationSchema>

export const FlatErrorResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'A corresponding code for this error' })),
    id: Type.Optional(
      Type.String({ description: 'An unique error identifier generated for the request' }),
    ),
    message: Type.Optional(Type.String({ description: 'A printable message for this message' })),
    param: Type.Optional(
      Type.String({ description: 'The related parameter that caused the error' }),
    ),
  },
  {
    ref: 'FlatErrorResponse',
    description: 'An API Error response',
    examples: [{ code: 'CLIENT_ERROR', id: '123456789', message: 'Invalid request' }],
  },
)

export type FlatErrorResponse = Static<typeof FlatErrorResponseSchema>

export const FlatLocalesSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('en'),
      Type.Literal('en-GB'),
      Type.Literal('es'),
      Type.Literal('fr'),
      Type.Literal('de'),
      Type.Literal('it'),
      Type.Literal('ja'),
      Type.Literal('ko'),
      Type.Literal('nl'),
      Type.Literal('pl'),
      Type.Literal('pt'),
      Type.Literal('pt-BR'),
      Type.Literal('ro'),
      Type.Literal('ru'),
      Type.Literal('sv'),
      Type.Literal('tr'),
      Type.Literal('zh-Hans'),
    ],
    { ref: 'FlatLocales', description: 'The user language', default: 'en' },
  ),
)

export type FlatLocales = Static<typeof FlatLocalesSchema>

export const LicenseModeSchema = Type.Union([Type.Literal('credit'), Type.Literal('site')], {
  ref: 'LicenseMode',
  description: 'Mode of the license',
})

export type LicenseMode = Static<typeof LicenseModeSchema>

export const LicenseSourcesSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('order'),
      Type.Literal('trial'),
      Type.Literal('voucher'),
      Type.Literal('distributor'),
      Type.Literal('subscription'),
      Type.Literal('appStore'),
    ],
    { ref: 'LicenseSources', description: 'Source of the license', default: 'order' },
  ),
)

export type LicenseSources = Static<typeof LicenseSourcesSchema>

export const LmsNameSchema = Type.Union(
  [
    Type.Literal('canvas'),
    Type.Literal('moodle'),
    Type.Literal('schoology'),
    Type.Literal('blackboard'),
    Type.Literal('desire2learn'),
    Type.Literal('sakai'),
    Type.Literal('schoolbox'),
    Type.Literal('other'),
  ],
  { ref: 'LmsName', description: 'LMS name' },
)

export type LmsName = Static<typeof LmsNameSchema>

export const LtiCredentialsSchema = Type.Object(
  {
    consumerKey: Type.Optional(Type.String({ description: 'OAuth 1 Consumer Key' })),
    consumerSecret: Type.Optional(Type.String({ description: 'OAuth 1 Consumer Secret' })),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of thse credentials' }),
    ),
    creator: Type.Optional(
      Type.String({ description: 'Unique identifier of the user who created these credentials' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of this couple of credentials' }),
    ),
    lastUsage: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last time these credentials were used',
      }),
    ),
    lms: Type.Optional(LmsNameSchema),
    name: Type.Optional(Type.String({ description: 'Name of the couple of credentials' })),
    organization: Type.Optional(
      Type.String({
        description: 'The unique identifier of the Organization associated to these credentials',
      }),
    ),
  },
  {
    ref: 'LtiCredentials',
    description: 'A couple of LTI 1.x OAuth credentials',
    examples: [
      {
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
    ],
  },
)

export type LtiCredentials = Static<typeof LtiCredentialsSchema>

export const LtiCredentialsCreationSchema = Type.Object(
  {
    lms: LmsNameSchema,
    name: Type.String({ maxLength: 300, description: 'Name of the couple of credentials' }),
  },
  {
    ref: 'LtiCredentialsCreation',
    description: 'Creation of a couple of LTI 1.x OAuth credentials',
    examples: [{ lms: 'canvas', name: 'My couple of credentials for Canvas' }],
  },
)

export type LtiCredentialsCreation = Static<typeof LtiCredentialsCreationSchema>

export const OrganizationInvitationSchema = Type.Object(
  {
    customCode: Type.Optional(
      Type.String({ description: 'Enrollment code to use when joining this organization' }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address this invitation was sent to' }),
    ),
    id: Type.Optional(Type.String({ description: 'The invitation unique identifier' })),
    invitedBy: Type.Optional(
      Type.String({ description: 'The unique identifier of the User who created this invitation' }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'The unique identifier of the Organization owning this class' }),
    ),
    organizationRole: Type.Optional(OrganizationRolesSchema),
    usedBy: Type.Optional(
      Type.String({ description: 'The unique identifier of the User who used this invitation' }),
    ),
  },
  {
    ref: 'OrganizationInvitation',
    description: 'Details of an invitation to join an organization',
    examples: [
      {
        creationDate: '2017-07-02T15:05:15.576000Z',
        customCode: 'u5raQ7pZ',
        email: 'edu@flat.io',
        id: '59590bab53b1af260610000',
        invitedBy: '55b8d8f395c8db031ed00000',
        organization: '55df29a6694e4a3953100000',
        organizationRole: 'teacher',
      },
    ],
  },
)

export type OrganizationInvitation = Static<typeof OrganizationInvitationSchema>

export const OrganizationInvitationCreationSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email address you want to send the invitation to' }),
    ),
    organizationRole: Type.Optional(OrganizationRolesSchema),
  },
  {
    ref: 'OrganizationInvitationCreation',
    description: 'The parameters to create an organization invitation',
    examples: [{ email: 'edu@flat.io', organizationRole: 'teacher' }],
  },
)

export type OrganizationInvitationCreation = Static<typeof OrganizationInvitationCreationSchema>

export const ResourceCollaboratorCreationSchema = Type.Object(
  {
    aclAdmin: Type.Optional(
      Type.Boolean({
        description:
          '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
        default: false,
      }),
    ),
    aclRead: Type.Optional(
      Type.Boolean({
        description:
          '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
        default: true,
      }),
    ),
    aclWrite: Type.Optional(
      Type.Boolean({
        description: '`True` if the related user can modify the score.\n',
        default: false,
      }),
    ),
    group: Type.Optional(Type.String({ description: 'The unique identifier of a Flat group' })),
    user: Type.Optional(Type.String({ description: 'The unique identifier of a Flat user' })),
    userEmail: Type.Optional(
      Type.String({ description: 'Fill this field to invite an individual user by email.\n' }),
    ),
    userToken: Type.Optional(
      Type.String({ description: 'Token received in an invitation to join the score.\n' }),
    ),
  },
  {
    ref: 'ResourceCollaboratorCreation',
    description: 'Add a collaborator to a resource.',
    examples: [{ aclAdmin: false, aclRead: true, aclWrite: true, userEmail: 'jdoe@flat.io' }],
  },
)

export type ResourceCollaboratorCreation = Static<typeof ResourceCollaboratorCreationSchema>

export const ScoreCommentContextSchema = Type.Object(
  {
    measureUuids: Type.Array(Type.String(), { description: 'The list of measure UUIds' }),
    partUuid: Type.String({ description: 'The unique identifier (UUID) of the score part' }),
    staffIdx: Type.Optional(
      Type.Number({ description: '(Deprecated, use `staffUuid`) The identififer of the staff' }),
    ),
    staffUuid: Type.Optional(
      Type.String({ description: 'The unique identififer (UUID) of the staff' }),
    ),
    startDpq: Type.Number(),
    startTimePos: Type.Number(),
    stopDpq: Type.Number(),
    stopTimePos: Type.Number(),
  },
  {
    ref: 'ScoreCommentContext',
    description:
      'The context of the comment (for inline/contextualized comments). A context will include all the information related to the location of the comment (i.e. score parts, range of measure, time position).\n',
    examples: [
      {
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
    ],
  },
)

export type ScoreCommentContext = Static<typeof ScoreCommentContextSchema>

export const ScoreCommentSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
      }),
    ),
    context: Type.Optional(ScoreCommentContextSchema),
    date: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when the comment was posted' }),
    ),
    id: Type.Optional(Type.String({ description: 'The comment unique identifier' })),
    mentions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of user identifier mentioned on the score',
      }),
    ),
    modificationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date of the last comment modification',
      }),
    ),
    rawComment: Type.Optional(
      Type.String({
        description:
          'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
      }),
    ),
    replyTo: Type.Optional(
      Type.String({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      }),
    ),
    resolved: Type.Optional(
      Type.Boolean({
        description:
          'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
      }),
    ),
    resolvedBy: Type.Optional(
      Type.String({
        description:
          'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
      }),
    ),
    revision: Type.Optional(
      Type.String({ description: 'The unique identifier of revision the comment was posted' }),
    ),
    score: Type.Optional(
      Type.String({
        description: 'The unique identifier of the score where the comment was posted',
      }),
    ),
    spam: Type.Optional(
      Type.Boolean({
        description:
          '`true  if the message has been detected as spam and hidden from other users\n',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('document'), Type.Literal('inline')], {
        description: 'The type of the comment',
      }),
    ),
    user: Type.Optional(Type.String({ description: 'The author unique identifier' })),
  },
  {
    ref: 'ScoreComment',
    description: 'Comment added on a sheet music',
    examples: [
      {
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
    ],
  },
)

export type ScoreComment = Static<typeof ScoreCommentSchema>

export const ScoreCommentCreationSchema = Type.Object(
  {
    comment: Type.String({
      description:
        'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
    }),
    context: Type.Optional(ScoreCommentContextSchema),
    mentions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of user identifiers mentioned in this comment',
      }),
    ),
    rawComment: Type.Optional(
      Type.String({
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      }),
    ),
    replyTo: Type.Optional(
      Type.String({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      }),
    ),
    revision: Type.Optional(
      Type.String({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      }),
    ),
  },
  {
    ref: 'ScoreCommentCreation',
    description: 'Creation of a comment',
    examples: [
      {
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
    ],
  },
)

export type ScoreCommentCreation = Static<typeof ScoreCommentCreationSchema>

export const ScoreCommentUpdateSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 10000,
        description:
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      }),
    ),
    context: Type.Optional(ScoreCommentContextSchema),
    rawComment: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 10000,
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      }),
    ),
    revision: Type.Optional(
      Type.String({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      }),
    ),
  },
  {
    ref: 'ScoreCommentUpdate',
    description: 'Update of a comment',
    examples: [
      {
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
    ],
  },
)

export type ScoreCommentUpdate = Static<typeof ScoreCommentUpdateSchema>

export const ScoreCommentsCountsSchema = Type.Object(
  {
    monthly: Type.Optional(
      Type.Number({ description: 'The monthly unique number of comments added to the score' }),
    ),
    total: Type.Optional(
      Type.Number({ description: 'The total number of comments added to the score' }),
    ),
    unique: Type.Optional(
      Type.Number({ description: 'The unique (1/user) number of comments added to the score' }),
    ),
    weekly: Type.Optional(
      Type.Number({ description: 'The weekly unique number of comments added to the score' }),
    ),
  },
  {
    ref: 'ScoreCommentsCounts',
    description:
      "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
    examples: [{ monthly: 30, total: 42, unique: 35, weekly: 10 }],
  },
)

export type ScoreCommentsCounts = Static<typeof ScoreCommentsCountsSchema>

export const ScorePrivacySchema = Type.Union(
  [
    Type.Literal('public'),
    Type.Literal('private'),
    Type.Literal('organizationPublic'),
    Type.Literal('privateLink'),
  ],
  {
    ref: 'ScorePrivacy',
    description:
      'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
  },
)

export type ScorePrivacy = Static<typeof ScorePrivacySchema>

export const ScoreSourceSchema = Type.Object(
  {
    googleDrive: Type.Optional(
      Type.String({
        description:
          'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
      }),
    ),
  },
  { ref: 'ScoreSource', examples: [{ googleDrive: '0B-0000000000000001' }] },
)

export type ScoreSource = Static<typeof ScoreSourceSchema>

export const ScoreCreationSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({
        description:
          'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        examples: ['<score-partwise version="3.0"></score-partwise>'],
      }),
    ),
    dataEncoding: Type.Optional(
      Type.Literal('base64', {
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      }),
    ),
    filename: Type.Optional(
      Type.String({ description: 'If this is an imported file, its filename' }),
    ),
    googleDriveFolder: Type.Optional(
      Type.String({
        description:
          'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
      }),
    ),
    privacy: ScorePrivacySchema,
    source: Type.Optional(ScoreSourceSchema),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
      }),
    ),
  },
  {
    ref: 'ScoreCreation',
    description: 'A new created score',
    examples: [
      {
        data: '<score-partwise version="3.0"></score-partwise>',
        googleDriveFolder: '0B-0000000000000000',
        privacy: 'private',
        title: 'My new score',
      },
    ],
  },
)

export type ScoreCreation = Static<typeof ScoreCreationSchema>

export const ScoreCreationTypeSchema = Type.Union(
  [Type.Literal('original'), Type.Literal('arrangement'), Type.Literal('other')],
  { ref: 'ScoreCreationType', description: 'The type of creation (an orginal, an arrangement)' },
)

export type ScoreCreationType = Static<typeof ScoreCreationTypeSchema>

export const ScoreSummarySchema = Type.Object(
  {
    htmlUrl: Type.Optional(
      Type.String({ description: 'The url where the score can be viewed in a web browser' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the score' })),
    privacy: Type.Optional(ScorePrivacySchema),
    sharingKey: Type.Optional(
      Type.String({
        description:
          'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the score' })),
    user: Type.Optional(UserPublicSummarySchema),
  },
  {
    ref: 'ScoreSummary',
    description: 'A summary of the score details',
    examples: [
      {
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
    ],
  },
)

export type ScoreSummary = Static<typeof ScoreSummarySchema>

export const ScoreLicenseSchema = Type.Union(
  [
    Type.Literal('copyright'),
    Type.Literal('cc0'),
    Type.Literal('cc-by'),
    Type.Literal('cc-by-sa'),
    Type.Literal('cc-by-nd'),
    Type.Literal('cc-by-nc'),
    Type.Literal('cc-by-nc-sa'),
    Type.Literal('cc-by-nc-nd'),
  ],
  {
    ref: 'ScoreLicense',
    description:
      'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
  },
)

export type ScoreLicense = Static<typeof ScoreLicenseSchema>

export const ScoreLikesCountsSchema = Type.Object(
  {
    monthly: Type.Optional(
      Type.Number({ description: 'The number of new likes during the last month' }),
    ),
    total: Type.Optional(Type.Number({ description: 'The total number of likes of the score' })),
    weekly: Type.Optional(
      Type.Number({ description: 'The number of new likes during the last week' }),
    ),
  },
  {
    ref: 'ScoreLikesCounts',
    description:
      'A computed version of the weekly, monthly and total of number of likes\nfor a score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  },
)

export type ScoreLikesCounts = Static<typeof ScoreLikesCountsSchema>

export const ScorePlaysCountsSchema = Type.Object(
  {
    monthly: Type.Optional(
      Type.Number({ description: 'The monthly number of plays of the score' }),
    ),
    total: Type.Optional(Type.Number({ description: 'The total number of plays of the score' })),
    weekly: Type.Optional(Type.Number({ description: 'The weekly number of plays of the score' })),
  },
  {
    ref: 'ScorePlaysCounts',
    description:
      'A computed version of the total, weekly, and monthly number of plays of\nthe score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  },
)

export type ScorePlaysCounts = Static<typeof ScorePlaysCountsSchema>

export const ScoreViewsCountsSchema = Type.Object(
  {
    monthly: Type.Optional(
      Type.Number({ description: 'The monthly number of views of the score' }),
    ),
    total: Type.Optional(Type.Number({ description: 'The total number of views of the score' })),
    weekly: Type.Optional(Type.Number({ description: 'The weekly number of views of the score' })),
  },
  {
    ref: 'ScoreViewsCounts',
    description:
      'A computed version of the total, weekly, and monthly number of views of\nthe score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  },
)

export type ScoreViewsCounts = Static<typeof ScoreViewsCountsSchema>

export const ScoreDetailsSchema = Type.Intersect(
  [
    ScoreSummarySchema,
    Type.Object({
      arranger: Type.Optional(Type.String({ description: 'Arranger of the score' })),
      collaborators: Type.Optional(
        Type.Array(ResourceCollaboratorSchema, {
          description: 'The list of the collaborators of the score',
        }),
      ),
      collections: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
        }),
      ),
      comments: Type.Optional(ScoreCommentsCountsSchema),
      composer: Type.Optional(Type.String({ description: 'Composer of the score' })),
      creationDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'The date when the score was created' }),
      ),
      creationType: Type.Optional(ScoreCreationTypeSchema),
      description: Type.Optional(Type.String({ description: 'Description of the creation' })),
      durationTime: Type.Optional(
        Type.Number({ description: 'In seconds, an approximative duration of the score' }),
      ),
      googleDriveFileId: Type.Optional(
        Type.String({
          description:
            'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
        }),
      ),
      instruments: Type.Optional(
        Type.Array(Type.String(), {
          description:
            "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
        }),
      ),
      license: Type.Optional(ScoreLicenseSchema),
      licenseText: Type.Optional(
        Type.String({
          description: 'Additional license text written on the exported/printed score',
        }),
      ),
      likes: Type.Optional(ScoreLikesCountsSchema),
      lyricist: Type.Optional(Type.String({ description: 'Lyricist of the score' })),
      mainTempoQpm: Type.Optional(
        Type.Number({ description: 'The main tempo of the score (in QPM)' }),
      ),
      modificationDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date of the last revision of the score',
        }),
      ),
      numberMeasures: Type.Optional(
        Type.Integer({ description: 'The number of measures in the score' }),
      ),
      organization: Type.Optional(
        Type.String({
          description:
            'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
        }),
      ),
      parentScore: Type.Optional(
        Type.String({
          description: 'If the score has been forked, the unique identifier of the parent score.\n',
        }),
      ),
      plays: Type.Optional(ScorePlaysCountsSchema),
      publicationDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date when the score was published on Flat',
        }),
      ),
      rights: Type.Optional(ResourceRightsSchema),
      samples: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
        }),
      ),
      subtitle: Type.Optional(Type.String({ description: 'Subtitle of the score' })),
      tags: Type.Optional(
        Type.Array(Type.String({ pattern: '^[a-zA-Z0-9]{1,30}$' }), {
          description: 'Tags describing the score',
        }),
      ),
      views: Type.Optional(ScoreViewsCountsSchema),
    }),
  ],
  { ref: 'ScoreDetails', description: 'The score and all its details' },
)

export type ScoreDetails = Static<typeof ScoreDetailsSchema>

export const ScoreForkSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({
        description:
          'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
        default: 'root',
      }),
    ),
  },
  { ref: 'ScoreFork', description: 'Options to fork the score' },
)

export type ScoreFork = Static<typeof ScoreForkSchema>

export const ScoreModificationSchema = Type.Object(
  {
    arranger: Type.Optional(Type.String({ description: 'The arranger of the score' })),
    composer: Type.Optional(Type.String({ description: 'The composer of the score' })),
    creationType: Type.Optional(ScoreCreationTypeSchema),
    description: Type.Optional(
      Type.String({ maxLength: 2000, description: 'Description of the creation' }),
    ),
    license: Type.Optional(ScoreLicenseSchema),
    licenseText: Type.Optional(
      Type.String({ description: 'The rights info written on the score' }),
    ),
    lyricist: Type.Optional(Type.String({ description: 'The lyricist of the score' })),
    privacy: Type.Optional(ScorePrivacySchema),
    sharingKey: Type.Optional(
      Type.String({
        pattern: '^[a-f0-9]{128}$',
        description:
          'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'The subtitle of the score' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'Tags describing the score' })),
    title: Type.Optional(Type.String({ description: 'The title of the score' })),
  },
  {
    ref: 'ScoreModification',
    description: 'Edit the score metadata',
    examples: [{ privacy: 'private' }],
  },
)

export type ScoreModification = Static<typeof ScoreModificationSchema>

export const ScoreRevisionStatisticsSchema = Type.Object(
  {
    additions: Type.Optional(
      Type.Number({ description: 'The number of additions operations in the last revision' }),
    ),
    deletions: Type.Optional(
      Type.Number({ description: 'The number of deletions operations in the last revision' }),
    ),
  },
  {
    ref: 'ScoreRevisionStatistics',
    description: 'The statistics related to the score revision (additions and deletions)\n',
    examples: [{ additions: 24, deletions: 5 }],
  },
)

export type ScoreRevisionStatistics = Static<typeof ScoreRevisionStatisticsSchema>

export const ScoreRevisionSchema = Type.Object(
  {
    autosave: Type.Optional(
      Type.Boolean({
        description:
          'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
      }),
    ),
    collaborators: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
        }),
      ),
    ),
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date when this revision was created' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description associated to the revision' }),
    ),
    event: Type.Optional(
      Type.String({ description: 'The last event (action id) of the revision' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the revision.' })),
    statistics: Type.Optional(ScoreRevisionStatisticsSchema),
    user: Type.Optional(
      Type.String({ description: 'The user identifier who created the revision' }),
    ),
  },
  {
    ref: 'ScoreRevision',
    description: 'A score revision metadata',
    examples: [
      {
        autosave: true,
        collaborators: ['000000000000000000000010', '000000000000000000000020'],
        creationDate: '2017-01-26T20:29:10.622000Z',
        description: 'New revision',
        user: '000000000000000000000020',
      },
    ],
  },
)

export type ScoreRevision = Static<typeof ScoreRevisionSchema>

export const ScoreRevisionCreationSchema = Type.Object(
  {
    autosave: Type.Optional(
      Type.Boolean({
        description: 'Must be set to `true` if the revision was created automatically.\n',
      }),
    ),
    data: Type.String({
      description:
        'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
      examples: ['<score-partwise version="3.0"></score-partwise>'],
    }),
    dataEncoding: Type.Optional(
      Type.Literal('base64', {
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description associated to the revision' }),
    ),
  },
  {
    ref: 'ScoreRevisionCreation',
    description: 'A new created revision',
    examples: [
      {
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
    ],
  },
)

export type ScoreRevisionCreation = Static<typeof ScoreRevisionCreationSchema>

export const ScoreTrackStateSchema = Type.Optional(
  Type.Union([Type.Literal('draft'), Type.Literal('completed'), Type.Literal('deleted')], {
    ref: 'ScoreTrackState',
    description: 'State of the track',
    default: 'draft',
  }),
)

export type ScoreTrackState = Static<typeof ScoreTrackStateSchema>

export const ScoreTrackPointSchema = Type.Object(
  {
    measureUuid: Type.Optional(
      Type.String({ format: 'uuid', description: 'The measure unique identifier' }),
    ),
    time: Type.Number({ description: 'The corresponding time in seconds' }),
    type: Type.Union([Type.Literal('measure'), Type.Literal('end')], {
      description:
        'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
    }),
  },
  {
    ref: 'ScoreTrackPoint',
    description: 'A track synchronization point',
    examples: [{ measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' }],
  },
)

export type ScoreTrackPoint = Static<typeof ScoreTrackPointSchema>

export const ScoreTrackTypeSchema = Type.Union(
  [
    Type.Literal('audio'),
    Type.Literal('soundcloud'),
    Type.Literal('youtube'),
    Type.Literal('vimeo'),
  ],
  { ref: 'ScoreTrackType', description: 'The type of an audio track' },
)

export type ScoreTrackType = Static<typeof ScoreTrackTypeSchema>

export const ScoreTrackSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of the track' }),
    ),
    creator: Type.Optional(
      Type.String({ description: 'The unique identifier of the track creator' }),
    ),
    default: Type.Optional(
      Type.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the score track' })),
    mediaId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
      }),
    ),
    modificationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The modification date of the track' }),
    ),
    score: Type.Optional(Type.String({ description: 'The unique identifier of the score' })),
    state: Type.Optional(ScoreTrackStateSchema),
    synchronizationPoints: Type.Optional(Type.Array(ScoreTrackPointSchema)),
    title: Type.Optional(Type.String({ description: 'Title of the track' })),
    type: Type.Optional(ScoreTrackTypeSchema),
    url: Type.Optional(Type.String({ description: 'The URL of the track' })),
  },
  {
    ref: 'ScoreTrack',
    description: 'An audio track for a score',
    examples: [
      {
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
    ],
  },
)

export type ScoreTrack = Static<typeof ScoreTrackSchema>

export const ScoreTrackCreationSchema = Type.Object(
  {
    default: Type.Optional(
      Type.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    state: Type.Optional(ScoreTrackStateSchema),
    synchronizationPoints: Type.Optional(Type.Array(ScoreTrackPointSchema)),
    title: Type.Optional(Type.String({ description: 'Title of the track' })),
    url: Type.Optional(Type.String({ description: 'The URL of the track' })),
  },
  {
    ref: 'ScoreTrackCreation',
    description:
      'Creation of a new track. This one must contain the URL of the track or the corresponding file\n',
    examples: [
      {
        default: true,
        state: 'draft',
        synchronizationPoints: [
          { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
          { time: 213, type: 'end' },
        ],
        title: 'Rick Astley - Never Gonna Give You Up',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
)

export type ScoreTrackCreation = Static<typeof ScoreTrackCreationSchema>

export const ScoreTrackUpdateSchema = Type.Object(
  {
    default: Type.Optional(
      Type.Boolean({ description: 'True if the track should be used as default audio source' }),
    ),
    state: Type.Optional(ScoreTrackStateSchema),
    synchronizationPoints: Type.Optional(Type.Array(ScoreTrackPointSchema)),
    title: Type.Optional(Type.String({ description: 'Title of the track' })),
  },
  {
    ref: 'ScoreTrackUpdate',
    description: 'Update an existing track.\n',
    examples: [
      {
        default: true,
        state: 'draft',
        synchronizationPoints: [
          { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
          { time: 213, type: 'end' },
        ],
        title: 'Rick Astley - Never Gonna Give You Up',
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
    ],
  },
)

export type ScoreTrackUpdate = Static<typeof ScoreTrackUpdateSchema>

export const UserAdminUpdateSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: 'Email of the account' })),
    firstname: Type.Optional(Type.String({ maxLength: 60, description: 'First name of the user' })),
    lastname: Type.Optional(Type.String({ maxLength: 60, description: 'Last name of the user' })),
    organizationRole: Type.Optional(OrganizationRolesSchema),
    password: Type.Optional(
      Type.String({ minLength: 6, maxLength: 1000, description: 'Password of the account' }),
    ),
    username: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9\\-_.]+$',
        minLength: 1,
        maxLength: 30,
        description: 'Username of the account',
      }),
    ),
  },
  { ref: 'UserAdminUpdate', description: 'User update as an organization admin' },
)

export type UserAdminUpdate = Static<typeof UserAdminUpdateSchema>

export const UserCreationSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: 'Email of the new account' })),
    firstname: Type.Optional(Type.String({ maxLength: 60, description: 'First name of the user' })),
    lastname: Type.Optional(Type.String({ maxLength: 60, description: 'Last name of the user' })),
    locale: Type.Optional(FlatLocalesSchema),
    password: Type.String({
      minLength: 6,
      maxLength: 1000,
      description: 'Password of the new account',
    }),
    username: Type.String({
      pattern: '^[A-Za-z0-9\\-_.]+$',
      minLength: 1,
      maxLength: 30,
      description: 'Username of the new account',
    }),
  },
  { ref: 'UserCreation', description: 'User creation' },
)

export type UserCreation = Static<typeof UserCreationSchema>

export const UserDetailsSchema = Type.Intersect(
  [
    UserPublicSchema,
    Type.Object({
      coverPictureFile: Type.Optional(
        Type.Union([
          Type.String({ description: 'The ID of the user profile cover picture' }),
          Type.Null(),
        ]),
      ),
      id: Type.Optional(Type.String({ description: 'Identifier of the user' })),
      locale: Type.Optional(FlatLocalesSchema),
      pictureFile: Type.Optional(
        Type.Union([
          Type.String({ description: 'The ID of the user profile picture' }),
          Type.Null(),
        ]),
      ),
      privateProfile: Type.Optional(
        Type.Boolean({
          description: 'Tell either this user profile is private or not (individual accounts only)',
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('user'), Type.Literal('guest')], {
          description: 'The type of account',
        }),
      ),
    }),
  ],
  { ref: 'UserDetails', description: 'User details' },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const UserDetailsAdminSchema = Type.Intersect(
  [
    UserPublicSummarySchema,
    Type.Object({
      email: Type.Optional(Type.String({ format: 'email', description: 'Email of the user' })),
      lastActivityDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'Date of the last user activity' }),
      ),
      license: Type.Optional(
        Type.Object(
          {
            active: Type.Optional(Type.Boolean({ description: 'ID of the current license' })),
            expirationDate: Type.Optional(
              Type.String({ format: 'date-time', description: 'Date when the license expires' }),
            ),
            id: Type.Optional(Type.String({ description: 'ID of the current license' })),
            mode: Type.Optional(LicenseModeSchema),
            source: Type.Optional(LicenseSourcesSchema),
          },
          { description: 'Current active license of the user' },
        ),
      ),
    }),
  ],
  { ref: 'UserDetailsAdmin', description: 'User details (view for organization teacher / admin)' },
)

export type UserDetailsAdmin = Static<typeof UserDetailsAdminSchema>

export const AssignmentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ClassParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CommentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GroupParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GroupIdsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const NextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NoActiveLicenseParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PostParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PreviousParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RoleParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')])),
  ),
)
export const SearchInputQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortDirectionParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
)
export const SubmissionParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const OAuth2SecurityScheme = {
  description:
    'OAuth 2.0 authentication for your app or. Please only request the most restrictive and needed scopes. Using some of the scopes may require an additional review from our team. The Flat API supports **authorization code** and **implicit** flows.\n',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://flat.io/auth/oauth',
      scopes: {
        'account.education_profile':
          "Provides access to the basic person's education profile and public organization information.\n",
        'account.email': "Provices access to the person's email.\n",
        'account.public_profile':
          "Provides access to the basic person's public profile. Education profiles may be anonymized with this scope, you can request the scope `education_profile` to access to the a basic education account profile.\n",
        collections: "Full, permissive scope to access all of a user's collections.",
        'collections.add_scores': "Allow to add scores to a user's collections.",
        'collections.readonly': "Allow read-only access to a user's collections.",
        'edu.admin': 'Full, permissive scope to manage all the admin of an organization.',
        'edu.admin.lti': 'Access and manage the LTI Credentials for an organization.',
        'edu.admin.lti.readonly': 'Read-only access to the LTI Credentials of an organization.',
        'edu.admin.users': 'Access and manage the users and invitations of the organization.',
        'edu.admin.users.readonly':
          'Read-only access to the users and invitations of the organization.',
        'edu.assignments': 'Read-write access to the assignments and submissions.',
        'edu.assignments.readonly': 'Read-only access to the assignments and submissions.',
        'edu.classes': 'Full, permissive scope to manage the classes.',
        'edu.classes.readonly': 'Read-only access to the classes.',
        scores: "Full, permissive scope to access all of a user's scores.\n",
        'scores.readonly':
          "Allows read-only access to all a user's scores. You won't need this scope to read public scores.\n",
        'scores.social': 'Allow to post comments and like scores\n',
      },
      tokenUrl: 'https://api.flat.io/oauth/access_token',
    },
  },
  type: 'oauth2',
}
