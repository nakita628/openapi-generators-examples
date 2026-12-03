import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MediaScoreSharingModeSchema = Schema.Literals(['read', 'write', 'copy', 'performance'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('read')))
  .annotate({ description: 'The sharing mode of the score for classes post and assignments' })

export type MediaScoreSharingMode = Schema.Schema.Type<typeof MediaScoreSharingModeSchema>

export const MediaAttachmentSchema = Schema.Struct({
  authorName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resolved author name of the attachment' }),
  ),
  authorUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resolved author url of the attachment' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resolved description of the attachment' }),
  ),
  googleDriveFileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Google Drive File' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
    }),
  ),
  htmlHeight: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the `html` is available, the height of the widget' }),
  ),
  htmlWidth: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the `html` is available, the width of the widget' }),
  ),
  iconUrl: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the icon' })),
  lockScoreTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The mine type of the file' }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({ description: 'An unique revision identifier of a score' }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({ description: 'An unique Flat score identifier' }),
  ),
  sharingMode: Schema.optionalKey(MediaScoreSharingModeSchema),
  thumbnailHeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
    }),
  ),
  thumbnailWidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The resolved title of the attachment' }),
  ),
  track: Schema.optionalKey(Schema.String.annotate({ description: 'A unique track identifier' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'rich',
      'photo',
      'video',
      'link',
      'flat',
      'googleDrive',
      'worksheet',
      'performance',
    ]).annotate({
      description:
        'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The url of the attachment' })),
  worksheet: Schema.optionalKey(
    Schema.String.annotate({ description: 'An unique worksheet identifier' }),
  ),
}).annotate({
  description:
    'Media attachment. The API will automatically resolve the details, oEmbed,\nand media available if possible and return them in this object\n',
  jsonSchemaExamples: [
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
})

export type MediaAttachment = Schema.Schema.Type<typeof MediaAttachmentSchema>

export const GoogleClassroomCourseworkSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to this coursework in the Classroom web UI',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of the coursework assigned by Classroom' }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the coursework' })),
  topicId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the topic where the assignment is created',
    }),
  ),
}).annotate({
  description: 'A coursework on Google Classroom',
  jsonSchemaExamples: [
    {
      alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
      id: '1235665432',
      state: 'draft',
    },
  ],
})

export type GoogleClassroomCoursework = Schema.Schema.Type<typeof GoogleClassroomCourseworkSchema>

export const MicrosoftGraphAssignmentSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to this assignement in the Microsoft Teams web UI',
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A Microsoft Teams assignment category ID' }),
    ).annotate({ description: 'List of categories where this assignment is published under' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the assignement assigned by Microsoft Teams',
    }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the assignment' })),
}).annotate({
  description: 'A Microsoft Teams asignment',
  jsonSchemaExamples: [
    {
      alternateLink: 'https://teams.microsoft.com/l/entity',
      categories: ['0a012acd-6e78-4cd0-89a9-80d296e48f82'],
      id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
      state: 'draft',
    },
  ],
})

export type MicrosoftGraphAssignment = Schema.Schema.Type<typeof MicrosoftGraphAssignmentSchema>

export const GoogleClassroomSubmissionSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to this coursework in the Classroom web UI',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the coursework submission assigned by Classroom',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'State of the submission on Google Classroom' }),
  ),
}).annotate({
  description: 'A coursework submission on Google Classroom',
  jsonSchemaExamples: [
    {
      alternateLink:
        'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
      id: 'CgsI-00000000000',
      state: 'turned_in',
    },
  ],
})

export type GoogleClassroomSubmission = Schema.Schema.Type<typeof GoogleClassroomSubmissionSchema>

export const MicrosoftGraphSubmissionSchema = Schema.Struct({
  alternateLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute link to this submission in the Microsoft Teams web UI',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the submission assigned by Microsoft Teams',
    }),
  ),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'State of the submission' })),
}).annotate({
  description: 'A Microsoft Teams submission',
  jsonSchemaExamples: [
    {
      alternateLink: 'https://teams.microsoft.com/l/entity',
      id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
      state: 'returned',
    },
  ],
})

export type MicrosoftGraphSubmission = Schema.Schema.Type<typeof MicrosoftGraphSubmissionSchema>

export const AssignmentSubmissionStateSchema = Schema.Literals([
  'created',
  'turnedIn',
  'returned',
]).annotate({ description: 'State of the submission' })

export type AssignmentSubmissionState = Schema.Schema.Type<typeof AssignmentSubmissionStateSchema>

export const AssignmentSubmissionSchema = Schema.Struct({
  assignment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the assignment' }),
  ),
  attachments: Schema.optionalKey(Schema.Array(MediaAttachmentSchema)),
  classroom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the classroom where the assignment was posted\n',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date when the submission was created' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The User identifier of the student who created the submission',
    }),
  ),
  draftGrade: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
    }),
  ),
  googleClassroom: Schema.optionalKey(GoogleClassroomSubmissionSchema),
  grade: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Optional grade. If unset, no grade was set.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the submission' }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
    }),
  ),
  microsoftGraph: Schema.optionalKey(MicrosoftGraphSubmissionSchema),
  returnCreator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The User unique identifier of the teacher who returned the submission\n',
    }),
  ),
  returnDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date when the teacher returned the work' }),
  ),
  state: Schema.optionalKey(AssignmentSubmissionStateSchema),
  submissionDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date when the student submitted his work' }),
  ),
}).annotate({
  description: 'Assignment Submission',
  jsonSchemaExamples: [
    {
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
  ],
})

export type AssignmentSubmission = Schema.Schema.Type<typeof AssignmentSubmissionSchema>

export const AssignmentTypeSchema = Schema.Literals([
  'none',
  'newScore',
  'scoreTemplate',
  'sharedWriting',
  'worksheet',
  'performance',
]).annotate({ description: 'Type of the assignment' })

export type AssignmentType = Schema.Schema.Type<typeof AssignmentTypeSchema>

export const AssignmentSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(MediaAttachmentSchema)),
  canvas: Schema.optionalKey(
    Schema.Struct({
      alternateLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'Link to Canvas assignment' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique identifier of the course on Canvas assignment',
        }),
      ),
    }).annotate({ description: 'A Canvas LMS assignment' }),
  ),
  classroom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the class where this assignment was posted',
    }),
  ),
  cover: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the cover to display' }),
  ),
  coverFile: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the cover to display' }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of this assignment' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The User unique identifier of the creator of this assignment\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description and content of the assignment' }),
  ),
  dueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The due date of this assignment, late submissions will be marked as\npaste due.\n',
    }),
  ),
  googleClassroom: Schema.optionalKey(GoogleClassroomCourseworkSchema),
  lti: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'Resource ID in the LMS' })),
    }).annotate({ description: 'An LTI assignment' }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'If set, the grading will be enabled for the assignement\n',
    }),
  ),
  mfc: Schema.optionalKey(
    Schema.Struct({
      alternateLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'Link to MusicFirst Classroom task' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique identifier of the course on MusicFirst Task',
        }),
      ),
    }).annotate({ description: 'A MusicFirst Classroom assignment' }),
  ),
  microsoftGraph: Schema.optionalKey(MicrosoftGraphAssignmentSchema),
  scheduledDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'active', 'archived']).annotate({
      description: 'State of the assignment',
    }),
  ),
  submissions: Schema.optionalKey(Schema.Array(AssignmentSubmissionSchema)),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the assignment' })),
  type: Schema.optionalKey(AssignmentTypeSchema),
}).annotate({
  description: 'Assignment details',
  jsonSchemaExamples: [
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
})

export type Assignment = Schema.Schema.Type<typeof AssignmentSchema>

export const AssignmentCopySchema = Schema.Struct({
  assignment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional destination assignment where the original assignement will be copied. Must be a draft.',
    }),
  ),
  classroom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The destination classroom where the assignment will be copied',
    }),
  ),
  scheduledDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
    }),
  ),
}).annotate({
  description: 'Assignment copy operation',
  jsonSchemaExamples: [{ classroom: '0000000000000000' }],
})

export type AssignmentCopy = Schema.Schema.Type<typeof AssignmentCopySchema>

export const ClassAttachmentCreationSchema = Schema.Struct({
  googleDriveFileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Google Drive File' }),
  ),
  lockScoreTemplate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
    }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
    }),
  ),
  sharingMode: Schema.optionalKey(MediaScoreSharingModeSchema),
  type: Schema.optionalKey(
    Schema.Literals(['flat', 'link', 'googleDrive', 'worksheet']).annotate({
      description: 'The type of the attachment posted',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the attachment.' })),
  worksheet: Schema.optionalKey(
    Schema.String.annotate({ description: 'An unique worksheet identifier' }),
  ),
}).annotate({
  description:
    'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
  jsonSchemaExamples: [{ score: '000000000000000001', sharingMode: 'copy', type: 'flat' }],
})

export type ClassAttachmentCreation = Schema.Schema.Type<typeof ClassAttachmentCreationSchema>

export const AssignmentCreationSchema = Schema.Struct({
  assignedStudents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Identifiers for the students that have access to the assignment',
    }),
  ),
  assigneeMode: Schema.optionalKey(
    Schema.Literals(['everyone', 'selected']).annotate({
      description: 'Possible modes of assigning assignments',
    }),
  ),
  attachments: Schema.optionalKey(Schema.Array(ClassAttachmentCreationSchema)),
  cover: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The URL of the cover to display' }),
  ),
  coverFile: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The id of the cover to display' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description and content of the assignment' }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
    }),
  ),
  googleClassroom: Schema.optionalKey(
    Schema.Struct({
      topicId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Identifier of the topic where the assignment is created',
        }),
      ),
    }).annotate({ description: 'Google Classroom options for this assignment' }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
    ).annotate({
      description:
        'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
    }),
  ),
  microsoftGraph: Schema.optionalKey(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description: 'List of categories this assignment belongs to',
        }),
      ),
    }).annotate({ description: 'Microsoft Graph options for this assignment' }),
  ),
  nbPlaybackAuthorized: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The number of playback authorized on the scores of the assignment.',
    }),
  ),
  scheduledDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['draft', 'active']).annotate({ description: 'State of the assignment' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the assignment' })),
  toolset: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The id of the associated toolset' }),
  ),
  type: Schema.optionalKey(AssignmentTypeSchema),
}).annotate({
  description: 'Assignment creation details',
  jsonSchemaExamples: [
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
})

export type AssignmentCreation = Schema.Schema.Type<typeof AssignmentCreationSchema>

export const AssignmentSubmissionCommentSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'The comment text' })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the comment was posted' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The comment unique identifier' })),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date of the last comment modification' }),
  ),
  submission: Schema.optionalKey(
    Schema.String.annotate({ description: 'The submission unique identifier' }),
  ),
  unread: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the comment is unread by the current user' }),
  ),
  user: Schema.optionalKey(Schema.String.annotate({ description: 'The author unique identifier' })),
}).annotate({ description: 'Feedback comment added to an assignment submission' })

export type AssignmentSubmissionComment = Schema.Schema.Type<
  typeof AssignmentSubmissionCommentSchema
>

export const AssignmentSubmissionCommentCreationSchema = Schema.Struct({
  comment: Schema.String.annotate({ description: 'The comment text' }),
}).annotate({ description: 'Creation of a assignment submission comment' })

export type AssignmentSubmissionCommentCreation = Schema.Schema.Type<
  typeof AssignmentSubmissionCommentCreationSchema
>

export const AssignmentSubmissionHistorySchema = Schema.Struct({
  attachment: Schema.optionalKey(
    Schema.Struct({
      revision: Schema.optionalKey(
        Schema.String.annotate({ description: 'The revision identifier that changed' }),
      ),
      score: Schema.optionalKey(
        Schema.String.annotate({ description: 'The score identifier that changed' }),
      ),
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the submission was changed' }),
  ),
  draftGrade: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerator of the grade at this time in the submission grade history',
    }),
  ),
  grade: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerator of the grade at this time in the submission grade history',
    }),
  ),
  maxPoints: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The denominator of the grade at this time in the submission grade history',
    }),
  ),
  state: Schema.optionalKey(AssignmentSubmissionStateSchema),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The user(s) unique identifier(s) who made the change',
    }),
  ),
}).annotate({ description: 'History item of the submission' })

export type AssignmentSubmissionHistory = Schema.Schema.Type<
  typeof AssignmentSubmissionHistorySchema
>

export const AssignmentSubmissionUpdateSchema = Schema.Struct({
  attachments: Schema.optionalKey(Schema.Array(ClassAttachmentCreationSchema)),
  comments: Schema.optionalKey(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total number of comments added to the submission',
        }),
      ),
      unread: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of unread comments for the current user',
        }),
      ),
    }),
  ),
  draftGrade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
    ).annotate({
      description:
        'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
    }),
  ),
  grade: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
    ).annotate({ description: 'Optional grade. If unset, no grade was set.' }),
  ),
  return: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If `true`, the submission will be marked as done' }),
  ),
  submit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If `true`, the submission will be marked as done' }),
  ),
}).annotate({
  description: 'Assignment Submission creation',
  jsonSchemaExamples: [
    {
      attachments: [{ score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' }],
      submit: true,
    },
  ],
})

export type AssignmentSubmissionUpdate = Schema.Schema.Type<typeof AssignmentSubmissionUpdateSchema>

export const ClassCreationSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The name of the new class' }),
  section: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The section of the new class' }),
  ),
}).annotate({
  description: 'Creation of a classroom',
  jsonSchemaExamples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
})

export type ClassCreation = Schema.Schema.Type<typeof ClassCreationSchema>

export const ClassStateSchema = Schema.Literals(['active', 'inactive', 'archived']).annotate({
  description: 'The state of a classroom',
})

export type ClassState = Schema.Schema.Type<typeof ClassStateSchema>

export const GroupTypeSchema = Schema.Literals([
  'generic',
  'classTeachers',
  'classStudents',
]).annotate({ description: 'The type of the group' })

export type GroupType = Schema.Schema.Type<typeof GroupTypeSchema>

export const GroupDetailsSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the group was create' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the group' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The displayable name of the group' }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Organization owning the group',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the properties and members of this group are in in read-only\n',
    }),
  ),
  type: Schema.optionalKey(GroupTypeSchema),
  usersCount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of students in this group' }),
  ),
}).annotate({
  description: 'The details of a group',
  jsonSchemaExamples: [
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
})

export type GroupDetails = Schema.Schema.Type<typeof GroupDetailsSchema>

export const ClassDetailsSchema = Schema.Struct({
  assignmentsCount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of assignments created in the class' }),
  ),
  canvas: Schema.optionalKey(
    Schema.Struct({
      domain: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Canvas instance domain (e.g. "canvas.instructure.com")',
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier of the course on Canvas' }),
      ),
    }).annotate({ description: 'Meta information provided by Canvs LMS' }),
  ),
  clever: Schema.optionalKey(
    Schema.Struct({
      creationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The creation date of the section on clever' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Clever section unique identifier' }),
      ),
      modificationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The last modification date of the section on clever' }),
      ),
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
        ]).annotate({ description: 'Normalized subject of the course' }),
      ),
      termEndDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'End date of the term' }),
      ),
      termName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the term when this course happens' }),
      ),
      termStartDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Beginning date of the term' }),
      ),
    }).annotate({ description: 'Clever.com section-related information' }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the class was create' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optionnal description for this class' }),
  ),
  enrollmentCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Teachers only] The enrollment code that can be used by the students to join the class\n',
    }),
  ),
  googleClassroom: Schema.optionalKey(
    Schema.Struct({
      alternateLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Absolute link to this course in the Classroom web UI',
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The course identifier on Google Classroom' }),
      ),
    }).annotate({ description: 'Google Classroom course-related information' }),
  ),
  googleDrive: Schema.optionalKey(
    Schema.Struct({
      teacherFolderAlternateLink: Schema.optionalKey(
        Schema.String.annotate({
          description: "[Teachers only] The Drive URL of the teachers' folder\n",
        }),
      ),
      teacherFolderId: Schema.optionalKey(
        Schema.String.annotate({
          description: "[Teachers only] The Drive directory identifier of the teachers' folder\n",
        }),
      ),
    }).annotate({
      description: 'Google Drive course-related information provided by Google Classroom',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the class' }),
  ),
  issues: Schema.optionalKey(
    Schema.Struct({
      sync: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The email address of the user concerned by this sync issue',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The account user identifier' }),
            ),
            reason: Schema.optionalKey(
              Schema.Literals(['otherOrgnanization', 'personalSubscription']).annotate({
                description: 'The reason why the account cannot be synced',
              }),
            ),
          }).annotate({ description: 'A sync issue' }),
        ).annotate({ description: 'Synchronization issues for the class' }),
      ),
    }).annotate({ description: 'Detected issues for this class' }),
  ),
  lti: Schema.optionalKey(
    Schema.Struct({
      contextId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique context identifier provided' }),
      ),
      contextLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Context label' })),
      contextTitle: Schema.optionalKey(Schema.String.annotate({ description: 'Context title' })),
    }).annotate({ description: 'Meta information provided by the LTI consumer' }),
  ),
  mfc: Schema.optionalKey(
    Schema.Struct({
      alternateLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'Link to MusicFirst Classroom class' }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique identifier of the course on MusicFirst Classroom',
        }),
      ),
    }).annotate({ description: 'Meta information provided by Canvs LMS' }),
  ),
  microsoftGraph: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The course identifier on Microsoft Graph' }),
      ),
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the class' })),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Organization owning this class',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the User owning this class' }),
  ),
  section: Schema.optionalKey(Schema.String.annotate({ description: 'The section of the class' })),
  state: Schema.optionalKey(ClassStateSchema),
  studentsGroup: Schema.optionalKey(GroupDetailsSchema),
  teachersGroup: Schema.optionalKey(GroupDetailsSchema),
  theme: Schema.optionalKey(
    Schema.String.annotate({ description: 'The theme identifier using in Flat User Interface' }),
  ),
}).annotate({
  description: 'A classroom',
  jsonSchemaExamples: [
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
})

export type ClassDetails = Schema.Schema.Type<typeof ClassDetailsSchema>

export const ClassRolesSchema = Schema.Literals(['teacher', 'student']).annotate({
  description: "User's Class Role (for Edu users only)",
})

export type ClassRoles = Schema.Schema.Type<typeof ClassRolesSchema>

export const ClassUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The name of the class' }),
  ),
  section: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The section of the class' }),
  ),
}).annotate({
  description: 'Update of a classroom',
  jsonSchemaExamples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
})

export type ClassUpdate = Schema.Schema.Type<typeof ClassUpdateSchema>

export const ResourceRightsSchema = Schema.Struct({
  aclAdmin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
  }),
  aclRead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '`True` if the current user can read the current document\n',
  }),
  aclWrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
  }),
  isCollaborator: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '`True` if the current user is a collaborator of the current document (direct or via group).\n',
  }),
}).annotate({
  description: 'The rights of the current user on a score or collection',
  jsonSchemaExamples: [{ aclAdmin: true, aclRead: true, aclWrite: true, isCollaborator: true }],
})

export type ResourceRights = Schema.Schema.Type<typeof ResourceRightsSchema>

export const GroupSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of the group' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the group' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the group' }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
    }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '`True` if the group is set in read-only\n' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['generic', 'classTeachers', 'classStudents']).annotate({
      description:
        'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
    }),
  ),
  usersCount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of users in this group' }),
  ),
}).annotate({
  description: 'A group of users',
  jsonSchemaExamples: [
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
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const UserBasicsSchema = Schema.Struct({
  firstname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Firstname of the user (for education users)' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The user unique identifier' })),
  isFlatTeam: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Will be 'true' if user is part of the Flat Team" }),
  ),
  isPowerUser: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "User license status. 'true' if user is an individual Power user",
    }),
  ),
  lastname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lastname of the user (for education users)' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A displayable name for the user (for consumer users)' }),
  ),
  picture: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The URL of the picture to display' }),
  ),
  printableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name that can be directly printed (name, firstname & lastname, or username)',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['user', 'guest']).annotate({ description: 'The type of user account' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user name (unique for the organization)' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type UserBasics = Schema.Schema.Type<typeof UserBasicsSchema>

export const OrganizationRolesSchema = Schema.Literals([
  'admin',
  'billing',
  'teacher',
  'user',
]).annotate({ description: "User's Organization Role (for Edu users only)" })

export type OrganizationRoles = Schema.Schema.Type<typeof OrganizationRolesSchema>

export const UserPublicSummarySchema = (() => {
  const M0 = UserBasicsSchema
  const M1 = Schema.Struct({
    classRole: Schema.optionalKey(ClassRolesSchema),
    htmlUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to user profile (for Indiv. users only)' }),
    ),
    organization: Schema.optionalKey(
      Schema.String.annotate({ description: 'Organization ID (for Edu users only)' }),
    ),
    organizationRole: Schema.optionalKey(OrganizationRolesSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Public User details summary' })

export type UserPublicSummary = Schema.Schema.Type<typeof UserPublicSummarySchema>

export const UserPublicSchema = (() => {
  const M0 = UserPublicSummarySchema
  const M1 = Schema.Struct({
    bio: Schema.optionalKey(Schema.String.annotate({ description: "User's biography" })),
    coverPicture: Schema.optionalKey(
      Schema.String.annotate({ description: 'Cover picture (backgroud) for the profile' }),
    ),
    followersCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of followers the user have',
      }),
    ),
    followingCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of people the user follow',
      }),
    ),
    instruments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
      }),
    ),
    likedScoresCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of the scores liked by the user',
      }),
    ),
    ownedPublicScoresCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of public scores the user have',
      }),
    ),
    profileTheme: Schema.optionalKey(
      Schema.String.annotate({ description: 'Theme (background) for the profile' }),
    ),
    registrationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date the user signed up' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Public User details' })

export type UserPublic = Schema.Schema.Type<typeof UserPublicSchema>

export const ResourceCollaboratorSchema = (() => {
  const M0 = ResourceRightsSchema
  const M1 = Schema.Struct({
    collection: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
      }),
    ),
    group: Schema.optionalKey(GroupSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the permission' }),
    ),
    invited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If this property is `true`, this is still a pending invitation\n',
      }),
    ),
    score: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If this object is a permission of a score, this property will contain the unique identifier of the score',
      }),
    ),
    user: Schema.optionalKey(UserPublicSchema),
    userEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
})

export type ResourceCollaborator = Schema.Schema.Type<typeof ResourceCollaboratorSchema>

export const CollectionPrivacySchema = Schema.Literal('private').annotate({
  description:
    'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
})

export type CollectionPrivacy = Schema.Schema.Type<typeof CollectionPrivacySchema>

export const CollectionTypeSchema = Schema.Literals([
  'root',
  'regular',
  'sharedWithMe',
  'sharedWithGroup',
  'trash',
]).annotate({
  description:
    'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
})

export type CollectionType = Schema.Schema.Type<typeof CollectionTypeSchema>

export const CollectionSchema = Schema.Struct({
  app: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this directory is dedicated to an app, the unique idenfier of this app',
    }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Struct({
      canAddScores: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
        }),
      ),
      canDelete: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can delete the collection\n',
        }),
      ),
      canDeleteScores: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
        }),
      ),
      canEdit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current user can modify the metadata for the collection\n',
        }),
      ),
      canShare: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the current user can modify the sharing settings for the collection\n',
        }),
      ),
    }).annotate({
      description:
        'Capabilities the current user has on this collection. Each capability corresponds to a fine-grained action that a user may take.',
    }),
  ),
  collaborators: Schema.optionalKey(
    Schema.Array(ResourceCollaboratorSchema).annotate({
      description: 'The list of the collaborators of the collection',
    }),
  ),
  collections: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
    }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the collection was created' }),
  ),
  htmlUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url where the collection can be viewed in a web browser',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of the collection' }),
  ),
  privacy: Schema.optionalKey(CollectionPrivacySchema),
  rights: Schema.optionalKey(ResourceRightsSchema),
  sharingKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the collection' })),
  type: Schema.optionalKey(CollectionTypeSchema),
  user: Schema.optionalKey(UserPublicSummarySchema),
}).annotate({ description: 'Collection of scores' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionCreationSchema = Schema.Struct({
  privacy: CollectionPrivacySchema,
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({ description: 'The title of the collection' }),
}).annotate({ jsonSchemaExamples: [{ privacy: 'private', title: 'Jazz scores' }] })

export type CollectionCreation = Schema.Schema.Type<typeof CollectionCreationSchema>

export const CollectionModificationSchema = Schema.Struct({
  privacy: Schema.optionalKey(CollectionPrivacySchema),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'The title of the collection' }),
  ),
}).annotate({ description: 'Edit the collection metadata' })

export type CollectionModification = Schema.Schema.Type<typeof CollectionModificationSchema>

export const FlatErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'A corresponding code for this error' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An unique error identifier generated for the request' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A printable message for this message' }),
  ),
  param: Schema.optionalKey(
    Schema.String.annotate({ description: 'The related parameter that caused the error' }),
  ),
}).annotate({
  description: 'An API Error response',
  jsonSchemaExamples: [{ code: 'CLIENT_ERROR', id: '123456789', message: 'Invalid request' }],
})

export type FlatErrorResponse = Schema.Schema.Type<typeof FlatErrorResponseSchema>

export const FlatLocalesSchema = Schema.Literals([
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
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('en')))
  .annotate({ description: 'The user language' })

export type FlatLocales = Schema.Schema.Type<typeof FlatLocalesSchema>

export const LicenseModeSchema = Schema.Literals(['credit', 'site']).annotate({
  description: 'Mode of the license',
})

export type LicenseMode = Schema.Schema.Type<typeof LicenseModeSchema>

export const LicenseSourcesSchema = Schema.Literals([
  'order',
  'trial',
  'voucher',
  'distributor',
  'subscription',
  'appStore',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('order')))
  .annotate({ description: 'Source of the license' })

export type LicenseSources = Schema.Schema.Type<typeof LicenseSourcesSchema>

export const LmsNameSchema = Schema.Literals([
  'canvas',
  'moodle',
  'schoology',
  'blackboard',
  'desire2learn',
  'sakai',
  'schoolbox',
  'other',
]).annotate({ description: 'LMS name' })

export type LmsName = Schema.Schema.Type<typeof LmsNameSchema>

export const LtiCredentialsSchema = Schema.Struct({
  consumerKey: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth 1 Consumer Key' })),
  consumerSecret: Schema.optionalKey(
    Schema.String.annotate({ description: 'OAuth 1 Consumer Secret' }),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of thse credentials' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the user who created these credentials',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of this couple of credentials' }),
  ),
  lastUsage: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The last time these credentials were used' }),
  ),
  lms: Schema.optionalKey(LmsNameSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the couple of credentials' }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Organization associated to these credentials',
    }),
  ),
}).annotate({
  description: 'A couple of LTI 1.x OAuth credentials',
  jsonSchemaExamples: [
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
})

export type LtiCredentials = Schema.Schema.Type<typeof LtiCredentialsSchema>

export const LtiCredentialsCreationSchema = Schema.Struct({
  lms: LmsNameSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({ description: 'Name of the couple of credentials' }),
}).annotate({
  description: 'Creation of a couple of LTI 1.x OAuth credentials',
  jsonSchemaExamples: [{ lms: 'canvas', name: 'My couple of credentials for Canvas' }],
})

export type LtiCredentialsCreation = Schema.Schema.Type<typeof LtiCredentialsCreationSchema>

export const OrganizationInvitationSchema = Schema.Struct({
  customCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Enrollment code to use when joining this organization',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address this invitation was sent to' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invitation unique identifier' }),
  ),
  invitedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the User who created this invitation',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the Organization owning this class',
    }),
  ),
  organizationRole: Schema.optionalKey(OrganizationRolesSchema),
  usedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the User who used this invitation',
    }),
  ),
}).annotate({
  description: 'Details of an invitation to join an organization',
  jsonSchemaExamples: [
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
})

export type OrganizationInvitation = Schema.Schema.Type<typeof OrganizationInvitationSchema>

export const OrganizationInvitationCreationSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address you want to send the invitation to' }),
  ),
  organizationRole: Schema.optionalKey(OrganizationRolesSchema),
}).annotate({
  description: 'The parameters to create an organization invitation',
  jsonSchemaExamples: [{ email: 'edu@flat.io', organizationRole: 'teacher' }],
})

export type OrganizationInvitationCreation = Schema.Schema.Type<
  typeof OrganizationInvitationCreationSchema
>

export const ResourceCollaboratorCreationSchema = Schema.Struct({
  aclAdmin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
  }),
  aclRead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
  }),
  aclWrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: '`True` if the related user can modify the score.\n',
  }),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of a Flat group' }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of a Flat user' }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fill this field to invite an individual user by email.\n',
    }),
  ),
  userToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token received in an invitation to join the score.\n' }),
  ),
}).annotate({
  description: 'Add a collaborator to a resource.',
  jsonSchemaExamples: [
    { aclAdmin: false, aclRead: true, aclWrite: true, userEmail: 'jdoe@flat.io' },
  ],
})

export type ResourceCollaboratorCreation = Schema.Schema.Type<
  typeof ResourceCollaboratorCreationSchema
>

export const ScoreCommentContextSchema = Schema.Struct({
  measureUuids: Schema.Array(Schema.String).annotate({ description: 'The list of measure UUIds' }),
  partUuid: Schema.String.annotate({
    description: 'The unique identifier (UUID) of the score part',
  }),
  staffIdx: Schema.optionalKey(
    Schema.Number.annotate({
      description: '(Deprecated, use `staffUuid`) The identififer of the staff',
    }),
  ),
  staffUuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identififer (UUID) of the staff' }),
  ),
  startDpq: Schema.Number,
  startTimePos: Schema.Number,
  stopDpq: Schema.Number,
  stopTimePos: Schema.Number,
}).annotate({
  description:
    'The context of the comment (for inline/contextualized comments). A context will include all the information related to the location of the comment (i.e. score parts, range of measure, time position).\n',
  jsonSchemaExamples: [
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
})

export type ScoreCommentContext = Schema.Schema.Type<typeof ScoreCommentContextSchema>

export const ScoreCommentSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
    }),
  ),
  context: Schema.optionalKey(ScoreCommentContextSchema),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the comment was posted' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The comment unique identifier' })),
  mentions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of user identifier mentioned on the score',
    }),
  ),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date of the last comment modification' }),
  ),
  rawComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
    }),
  ),
  replyTo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
    }),
  ),
  resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
    }),
  ),
  resolvedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of revision the comment was posted',
    }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the score where the comment was posted',
    }),
  ),
  spam: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true  if the message has been detected as spam and hidden from other users\n',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['document', 'inline']).annotate({ description: 'The type of the comment' }),
  ),
  user: Schema.optionalKey(Schema.String.annotate({ description: 'The author unique identifier' })),
}).annotate({
  description: 'Comment added on a sheet music',
  jsonSchemaExamples: [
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
})

export type ScoreComment = Schema.Schema.Type<typeof ScoreCommentSchema>

export const ScoreCommentCreationSchema = Schema.Struct({
  comment: Schema.String.annotate({
    description:
      'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
  }),
  context: Schema.optionalKey(ScoreCommentContextSchema),
  mentions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of user identifiers mentioned in this comment',
    }),
  ),
  rawComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
    }),
  ),
  replyTo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
    }),
  ),
}).annotate({
  description: 'Creation of a comment',
  jsonSchemaExamples: [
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
})

export type ScoreCommentCreation = Schema.Schema.Type<typeof ScoreCommentCreationSchema>

export const ScoreCommentUpdateSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
    }),
  ),
  context: Schema.optionalKey(ScoreCommentContextSchema),
  rawComment: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
    }),
  ),
}).annotate({
  description: 'Update of a comment',
  jsonSchemaExamples: [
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
})

export type ScoreCommentUpdate = Schema.Schema.Type<typeof ScoreCommentUpdateSchema>

export const ScoreCommentsCountsSchema = Schema.Struct({
  monthly: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The monthly unique number of comments added to the score',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total number of comments added to the score' }),
  ),
  unique: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The unique (1/user) number of comments added to the score',
    }),
  ),
  weekly: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The weekly unique number of comments added to the score',
    }),
  ),
}).annotate({
  description:
    "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
  jsonSchemaExamples: [{ monthly: 30, total: 42, unique: 35, weekly: 10 }],
})

export type ScoreCommentsCounts = Schema.Schema.Type<typeof ScoreCommentsCountsSchema>

export const ScorePrivacySchema = Schema.Literals([
  'public',
  'private',
  'organizationPublic',
  'privateLink',
]).annotate({
  description:
    'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
})

export type ScorePrivacy = Schema.Schema.Type<typeof ScorePrivacySchema>

export const ScoreSourceSchema = Schema.Struct({
  googleDrive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ googleDrive: '0B-0000000000000001' }] })

export type ScoreSource = Schema.Schema.Type<typeof ScoreSourceSchema>

export const ScoreCreationSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
      jsonSchemaExamples: ['<score-partwise version="3.0"></score-partwise>'],
    }),
  ),
  dataEncoding: Schema.optionalKey(
    Schema.Literal('base64').annotate({
      description:
        'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'If this is an imported file, its filename' }),
  ),
  googleDriveFolder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
    }),
  ),
  privacy: ScorePrivacySchema,
  source: Schema.optionalKey(ScoreSourceSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
    }),
  ),
}).annotate({
  description: 'A new created score',
  jsonSchemaExamples: [
    {
      data: '<score-partwise version="3.0"></score-partwise>',
      googleDriveFolder: '0B-0000000000000000',
      privacy: 'private',
      title: 'My new score',
    },
  ],
})

export type ScoreCreation = Schema.Schema.Type<typeof ScoreCreationSchema>

export const ScoreCreationTypeSchema = Schema.Literals([
  'original',
  'arrangement',
  'other',
]).annotate({ description: 'The type of creation (an orginal, an arrangement)' })

export type ScoreCreationType = Schema.Schema.Type<typeof ScoreCreationTypeSchema>

export const ScoreSummarySchema = Schema.Struct({
  htmlUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url where the score can be viewed in a web browser',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the score' }),
  ),
  privacy: Schema.optionalKey(ScorePrivacySchema),
  sharingKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the score' })),
  user: Schema.optionalKey(UserPublicSummarySchema),
}).annotate({
  description: 'A summary of the score details',
  jsonSchemaExamples: [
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
})

export type ScoreSummary = Schema.Schema.Type<typeof ScoreSummarySchema>

export const ScoreLicenseSchema = Schema.Literals([
  'copyright',
  'cc0',
  'cc-by',
  'cc-by-sa',
  'cc-by-nd',
  'cc-by-nc',
  'cc-by-nc-sa',
  'cc-by-nc-nd',
]).annotate({
  description:
    'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
})

export type ScoreLicense = Schema.Schema.Type<typeof ScoreLicenseSchema>

export const ScoreLikesCountsSchema = Schema.Struct({
  monthly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of new likes during the last month' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total number of likes of the score' }),
  ),
  weekly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of new likes during the last week' }),
  ),
}).annotate({
  description:
    'A computed version of the weekly, monthly and total of number of likes\nfor a score\n',
  jsonSchemaExamples: [{ monthly: 30, total: 42, weekly: 10 }],
})

export type ScoreLikesCounts = Schema.Schema.Type<typeof ScoreLikesCountsSchema>

export const ScorePlaysCountsSchema = Schema.Struct({
  monthly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The monthly number of plays of the score' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total number of plays of the score' }),
  ),
  weekly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The weekly number of plays of the score' }),
  ),
}).annotate({
  description:
    'A computed version of the total, weekly, and monthly number of plays of\nthe score\n',
  jsonSchemaExamples: [{ monthly: 30, total: 42, weekly: 10 }],
})

export type ScorePlaysCounts = Schema.Schema.Type<typeof ScorePlaysCountsSchema>

export const ScoreViewsCountsSchema = Schema.Struct({
  monthly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The monthly number of views of the score' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total number of views of the score' }),
  ),
  weekly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The weekly number of views of the score' }),
  ),
}).annotate({
  description:
    'A computed version of the total, weekly, and monthly number of views of\nthe score\n',
  jsonSchemaExamples: [{ monthly: 30, total: 42, weekly: 10 }],
})

export type ScoreViewsCounts = Schema.Schema.Type<typeof ScoreViewsCountsSchema>

export const ScoreDetailsSchema = (() => {
  const M0 = ScoreSummarySchema
  const M1 = Schema.Struct({
    arranger: Schema.optionalKey(Schema.String.annotate({ description: 'Arranger of the score' })),
    collaborators: Schema.optionalKey(
      Schema.Array(ResourceCollaboratorSchema).annotate({
        description: 'The list of the collaborators of the score',
      }),
    ),
    collections: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
      }),
    ),
    comments: Schema.optionalKey(ScoreCommentsCountsSchema),
    composer: Schema.optionalKey(Schema.String.annotate({ description: 'Composer of the score' })),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the score was created' }),
    ),
    creationType: Schema.optionalKey(ScoreCreationTypeSchema),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the creation' }),
    ),
    durationTime: Schema.optionalKey(
      Schema.Number.annotate({ description: 'In seconds, an approximative duration of the score' }),
    ),
    googleDriveFileId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
      }),
    ),
    instruments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
      }),
    ),
    license: Schema.optionalKey(ScoreLicenseSchema),
    licenseText: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional license text written on the exported/printed score',
      }),
    ),
    likes: Schema.optionalKey(ScoreLikesCountsSchema),
    lyricist: Schema.optionalKey(Schema.String.annotate({ description: 'Lyricist of the score' })),
    mainTempoQpm: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The main tempo of the score (in QPM)' }),
    ),
    modificationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date of the last revision of the score' }),
    ),
    numberMeasures: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of measures in the score',
      }),
    ),
    organization: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
      }),
    ),
    parentScore: Schema.optionalKey(
      Schema.String.annotate({
        description: 'If the score has been forked, the unique identifier of the parent score.\n',
      }),
    ),
    plays: Schema.optionalKey(ScorePlaysCountsSchema),
    publicationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the score was published on Flat' }),
    ),
    rights: Schema.optionalKey(ResourceRightsSchema),
    samples: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
      }),
    ),
    subtitle: Schema.optionalKey(Schema.String.annotate({ description: 'Subtitle of the score' })),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,30}$/))).annotate({
        description: 'Tags describing the score',
      }),
    ),
    views: Schema.optionalKey(ScoreViewsCountsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The score and all its details' })

export type ScoreDetails = Schema.Schema.Type<typeof ScoreDetailsSchema>

export const ScoreForkSchema = Schema.Struct({
  collection: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('root'))).annotate({
    description:
      'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
  }),
}).annotate({ description: 'Options to fork the score' })

export type ScoreFork = Schema.Schema.Type<typeof ScoreForkSchema>

export const ScoreModificationSchema = Schema.Struct({
  arranger: Schema.optionalKey(
    Schema.String.annotate({ description: 'The arranger of the score' }),
  ),
  composer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The composer of the score' }),
  ),
  creationType: Schema.optionalKey(ScoreCreationTypeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'Description of the creation' }),
  ),
  license: Schema.optionalKey(ScoreLicenseSchema),
  licenseText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rights info written on the score' }),
  ),
  lyricist: Schema.optionalKey(
    Schema.String.annotate({ description: 'The lyricist of the score' }),
  ),
  privacy: Schema.optionalKey(ScorePrivacySchema),
  sharingKey: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-f0-9]{128}$/)).annotate({
      description:
        'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subtitle of the score' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags describing the score' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the score' })),
}).annotate({
  description: 'Edit the score metadata',
  jsonSchemaExamples: [{ privacy: 'private' }],
})

export type ScoreModification = Schema.Schema.Type<typeof ScoreModificationSchema>

export const ScoreRevisionStatisticsSchema = Schema.Struct({
  additions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of additions operations in the last revision',
    }),
  ),
  deletions: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of deletions operations in the last revision',
    }),
  ),
}).annotate({
  description: 'The statistics related to the score revision (additions and deletions)\n',
  jsonSchemaExamples: [{ additions: 24, deletions: 5 }],
})

export type ScoreRevisionStatistics = Schema.Schema.Type<typeof ScoreRevisionStatisticsSchema>

export const ScoreRevisionSchema = Schema.Struct({
  autosave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
    }),
  ),
  collaborators: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
      }),
    ),
  ),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when this revision was created' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description associated to the revision' }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last event (action id) of the revision' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the revision.' }),
  ),
  statistics: Schema.optionalKey(ScoreRevisionStatisticsSchema),
  user: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user identifier who created the revision' }),
  ),
}).annotate({
  description: 'A score revision metadata',
  jsonSchemaExamples: [
    {
      autosave: true,
      collaborators: ['000000000000000000000010', '000000000000000000000020'],
      creationDate: '2017-01-26T20:29:10.622000Z',
      description: 'New revision',
      user: '000000000000000000000020',
    },
  ],
})

export type ScoreRevision = Schema.Schema.Type<typeof ScoreRevisionSchema>

export const ScoreRevisionCreationSchema = Schema.Struct({
  autosave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Must be set to `true` if the revision was created automatically.\n',
    }),
  ),
  data: Schema.String.annotate({
    description:
      'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
    jsonSchemaExamples: ['<score-partwise version="3.0"></score-partwise>'],
  }),
  dataEncoding: Schema.optionalKey(
    Schema.Literal('base64').annotate({
      description:
        'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description associated to the revision' }),
  ),
}).annotate({
  description: 'A new created revision',
  jsonSchemaExamples: [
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
})

export type ScoreRevisionCreation = Schema.Schema.Type<typeof ScoreRevisionCreationSchema>

export const ScoreTrackStateSchema = Schema.Literals(['draft', 'completed', 'deleted'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('draft')))
  .annotate({ description: 'State of the track' })

export type ScoreTrackState = Schema.Schema.Type<typeof ScoreTrackStateSchema>

export const ScoreTrackPointSchema = Schema.Struct({
  measureUuid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The measure unique identifier' }),
  ),
  time: Schema.Number.annotate({ description: 'The corresponding time in seconds' }),
  type: Schema.Literals(['measure', 'end']).annotate({
    description:
      'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
  }),
}).annotate({
  description: 'A track synchronization point',
  jsonSchemaExamples: [
    { measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' },
  ],
})

export type ScoreTrackPoint = Schema.Schema.Type<typeof ScoreTrackPointSchema>

export const ScoreTrackTypeSchema = Schema.Literals([
  'audio',
  'soundcloud',
  'youtube',
  'vimeo',
]).annotate({ description: 'The type of an audio track' })

export type ScoreTrackType = Schema.Schema.Type<typeof ScoreTrackTypeSchema>

export const ScoreTrackSchema = Schema.Struct({
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of the track' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the track creator' }),
  ),
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the track should be used as default audio source',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the score track' }),
  ),
  mediaId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
    }),
  ),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The modification date of the track' }),
  ),
  score: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the score' }),
  ),
  state: Schema.optionalKey(ScoreTrackStateSchema),
  synchronizationPoints: Schema.optionalKey(Schema.Array(ScoreTrackPointSchema)),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the track' })),
  type: Schema.optionalKey(ScoreTrackTypeSchema),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the track' })),
}).annotate({
  description: 'An audio track for a score',
  jsonSchemaExamples: [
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
})

export type ScoreTrack = Schema.Schema.Type<typeof ScoreTrackSchema>

export const ScoreTrackCreationSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the track should be used as default audio source',
    }),
  ),
  state: Schema.optionalKey(ScoreTrackStateSchema),
  synchronizationPoints: Schema.optionalKey(Schema.Array(ScoreTrackPointSchema)),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the track' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the track' })),
}).annotate({
  description:
    'Creation of a new track. This one must contain the URL of the track or the corresponding file\n',
  jsonSchemaExamples: [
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
})

export type ScoreTrackCreation = Schema.Schema.Type<typeof ScoreTrackCreationSchema>

export const ScoreTrackUpdateSchema = Schema.Struct({
  default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the track should be used as default audio source',
    }),
  ),
  state: Schema.optionalKey(ScoreTrackStateSchema),
  synchronizationPoints: Schema.optionalKey(Schema.Array(ScoreTrackPointSchema)),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the track' })),
}).annotate({
  description: 'Update an existing track.\n',
  jsonSchemaExamples: [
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
})

export type ScoreTrackUpdate = Schema.Schema.Type<typeof ScoreTrackUpdateSchema>

export const UserAdminUpdateSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email of the account' }),
  ),
  firstname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'First name of the user' }),
  ),
  lastname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'Last name of the user' }),
  ),
  organizationRole: Schema.optionalKey(OrganizationRolesSchema),
  password: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'Password of the account' }),
  ),
  username: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9\-_.]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Username of the account' }),
  ),
}).annotate({ description: 'User update as an organization admin' })

export type UserAdminUpdate = Schema.Schema.Type<typeof UserAdminUpdateSchema>

export const UserCreationSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email of the new account' }),
  ),
  firstname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'First name of the user' }),
  ),
  lastname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'Last name of the user' }),
  ),
  locale: Schema.optionalKey(FlatLocalesSchema),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'Password of the new account' }),
  username: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9\-_.]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'Username of the new account' }),
}).annotate({ description: 'User creation' })

export type UserCreation = Schema.Schema.Type<typeof UserCreationSchema>

export const UserDetailsSchema = (() => {
  const M0 = UserPublicSchema
  const M1 = Schema.Struct({
    coverPictureFile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the user profile cover picture',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the user' })),
    locale: Schema.optionalKey(FlatLocalesSchema),
    pictureFile: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The ID of the user profile picture' }),
    ),
    privateProfile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Tell either this user profile is private or not (individual accounts only)',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['user', 'guest']).annotate({ description: 'The type of account' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'User details' })

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const UserDetailsAdminSchema = (() => {
  const M0 = UserPublicSummarySchema
  const M1 = Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: 'Email of the user' }),
    ),
    lastActivityDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date of the last user activity' }),
    ),
    license: Schema.optionalKey(
      Schema.Struct({
        active: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'ID of the current license' }),
        ),
        expirationDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'Date when the license expires' }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'ID of the current license' }),
        ),
        mode: Schema.optionalKey(LicenseModeSchema),
        source: Schema.optionalKey(LicenseSourcesSchema),
      }).annotate({ description: 'Current active license of the user' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'User details (view for organization teacher / admin)' })

export type UserDetailsAdmin = Schema.Schema.Type<typeof UserDetailsAdminSchema>

export const AssignmentParamsSchema = Schema.String
export const ClassParamsSchema = Schema.String
export const CommentParamsSchema = Schema.String
export const GroupParamsSchema = Schema.String
export const GroupIdsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const NextParamsSchema = Schema.String
export const NoActiveLicenseParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const PostParamsSchema = Schema.String
export const PreviousParamsSchema = Schema.String
export const RoleParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.Literals(['user', 'teacher', 'admin']))),
)
export const SearchInputQueryParamsSchema = Schema.String
export const SortDirectionParamsSchema = Schema.Literals(['asc', 'desc'])
export const SubmissionParamsSchema = Schema.String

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

export const getClassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['active', 'inactive', 'archived']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('active')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ClassDetailsSchema)),
})

export const postClassesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClassCreationSchema),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const postClassesEnrollEnrollmentCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enrollmentCode: Schema.String })),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const getClassesClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const putClassesClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  json: Schema.toStandardSchemaV1(ClassUpdateSchema),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const postClassesClassActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const postClassesClassArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const deleteClassesClassArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  response: Schema.toStandardSchemaV1(ClassDetailsSchema),
})

export const getClassesClassAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSchema)),
})

export const postClassesClassAssignmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })),
  json: Schema.toStandardSchemaV1(AssignmentCreationSchema),
  response: Schema.toStandardSchemaV1(AssignmentSchema),
})

export const postClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssignmentSchema),
})

export const deleteClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssignmentSchema),
})

export const postClassesClassAssignmentsAssignmentCopyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AssignmentCopySchema),
  response: Schema.toStandardSchemaV1(AssignmentSchema),
})

export const getClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)),
})

export const putClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema),
  response: Schema.toStandardSchemaV1(AssignmentSubmissionSchema),
})

export const getClassesClassAssignmentsAssignmentSubmissionsCsvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
})

export const getClassesClassAssignmentsAssignmentSubmissionsExcelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String }),
  ),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssignmentSubmissionSchema),
})

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AssignmentSubmissionUpdateSchema),
  response: Schema.toStandardSchemaV1(AssignmentSubmissionSchema),
})

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
  ),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionCommentSchema)),
  })

export const postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema),
    response: Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema),
  })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        class: Schema.String,
        assignment: Schema.String,
        submission: Schema.String,
        comment: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(AssignmentSubmissionCommentCreationSchema),
    response: Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema),
  })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        class: Schema.String,
        assignment: Schema.String,
        submission: Schema.String,
        comment: Schema.String,
      }),
    ),
  })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ class: Schema.String, assignment: Schema.String, submission: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionHistorySchema)),
  })

export const getClassesClassStudentsUserSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)),
})

export const putClassesClassUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
})

export const deleteClassesClassUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })),
})

export const getCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parent: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('root'))),
      sort: Schema.optionalKey(Schema.Literals(['creationDate', 'title'])),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      next: Schema.optionalKey(Schema.String),
      previous: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionSchema)),
})

export const postCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreationSchema),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getCollectionsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const putCollectionsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionModificationSchema),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const deleteCollectionsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
})

export const getCollectionsCollectionScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingKey: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['creationDate', 'modificationDate', 'title'])),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      next: Schema.optionalKey(Schema.String),
      previous: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)),
})

export const putCollectionsCollectionScoresScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection: Schema.String, score: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScoreDetailsSchema),
})

export const deleteCollectionsCollectionScoresScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collection: Schema.String, score: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
})

export const postCollectionsCollectionUntrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
})

export const getGroupsGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupDetailsSchema),
})

export const getGroupsGroupScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)),
})

export const getGroupsGroupUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.optionalKey(Schema.Literals(['googleClassroom', 'microsoftGraph', 'clever'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserPublicSchema)),
})

export const getMeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      onlyId: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserDetailsSchema),
})

export const getOrganizationsInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.Literals(['user', 'teacher', 'admin'])),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      next: Schema.optionalKey(Schema.String),
      previous: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)),
})

export const postOrganizationsInvitationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrganizationInvitationCreationSchema),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const deleteOrganizationsInvitationsInvitationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitation: Schema.String })),
})

export const getOrganizationsLtiCredentialsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LtiCredentialsSchema)),
})

export const postOrganizationsLtiCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LtiCredentialsCreationSchema),
  response: Schema.toStandardSchemaV1(LtiCredentialsSchema),
})

export const deleteOrganizationsLtiCredentialsCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ credentials: Schema.String })),
})

export const getOrganizationsUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      next: Schema.optionalKey(Schema.String),
      previous: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['user', 'teacher', 'admin']))),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      noActiveLicense: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      licenseExpirationDate: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      onlyIds: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserDetailsAdminSchema)),
})

export const postOrganizationsUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserCreationSchema),
  response: Schema.toStandardSchemaV1(UserDetailsAdminSchema),
})

export const getOrganizationsUsersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['user', 'teacher', 'admin']))),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      noActiveLicense: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const putOrganizationsUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  json: Schema.toStandardSchemaV1(UserAdminUpdateSchema),
  response: Schema.toStandardSchemaV1(UserDetailsAdminSchema),
})

export const deleteOrganizationsUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      convertToIndividual: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postScoresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScoreCreationSchema),
  response: Schema.toStandardSchemaV1(ScoreDetailsSchema),
})

export const getScoresScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScoreDetailsSchema),
})

export const putScoresScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  json: Schema.toStandardSchemaV1(ScoreModificationSchema),
  response: Schema.toStandardSchemaV1(ScoreDetailsSchema),
})

export const deleteScoresScoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      now: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getScoresScoreCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ResourceCollaboratorSchema)),
})

export const postScoresScoreCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  json: Schema.toStandardSchemaV1(ResourceCollaboratorCreationSchema),
  response: Schema.toStandardSchemaV1(ResourceCollaboratorSchema),
})

export const getScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ score: Schema.String, collaborator: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ResourceCollaboratorSchema),
})

export const deleteScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ score: Schema.String, collaborator: Schema.String }),
  ),
})

export const getScoresScoreCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingKey: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['document', 'inline'])),
      sort: Schema.optionalKey(Schema.Literal('date')),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreCommentSchema)),
})

export const postScoresScoreCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScoreCommentCreationSchema),
  response: Schema.toStandardSchemaV1(ScoreCommentSchema),
})

export const putScoresScoreCommentsCommentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScoreCommentUpdateSchema),
  response: Schema.toStandardSchemaV1(ScoreCommentSchema),
})

export const deleteScoresScoreCommentsCommentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
})

export const putScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, comment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
})

export const postScoresScoreForkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ScoreForkSchema),
  response: Schema.toStandardSchemaV1(ScoreDetailsSchema),
})

export const getScoresScoreRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreRevisionSchema)),
})

export const postScoresScoreRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  json: Schema.toStandardSchemaV1(ScoreRevisionCreationSchema),
  response: Schema.toStandardSchemaV1(ScoreRevisionSchema),
})

export const getScoresScoreRevisionsRevisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ score: Schema.String, revision: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScoreRevisionSchema),
})

export const getScoresScoreRevisionsRevisionFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      score: Schema.String,
      revision: Schema.String,
      format: Schema.Literals([
        'json',
        'mxl',
        'xml',
        'mp3',
        'wav',
        'midi',
        'thumbnail.png',
        'synchronizationPoints',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingKey: Schema.optionalKey(Schema.String),
      parts: Schema.optionalKey(Schema.String),
      onlyCached: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getScoresScoreSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)),
})

export const getScoresScoreTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sharingKey: Schema.optionalKey(Schema.String),
      assignment: Schema.optionalKey(Schema.String),
      listAutoTrack: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreTrackSchema)),
})

export const postScoresScoreTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
  json: Schema.toStandardSchemaV1(ScoreTrackCreationSchema),
  response: Schema.toStandardSchemaV1(ScoreTrackSchema),
})

export const getScoresScoreTracksTrackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScoreTrackSchema),
})

export const putScoresScoreTracksTrackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
  json: Schema.toStandardSchemaV1(ScoreTrackUpdateSchema),
  response: Schema.toStandardSchemaV1(ScoreTrackSchema),
})

export const deleteScoresScoreTracksTrackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })),
})

export const postScoresScoreUntrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })),
})

export const getUsersUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  response: Schema.toStandardSchemaV1(UserPublicSchema),
})

export const getUsersUserLikesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)),
})

export const getUsersUserScoresHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)),
})
