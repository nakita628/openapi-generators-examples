import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MediaScoreSharingModeSchema = v.pipe(
  v.optional(v.picklist(['read', 'write', 'copy', 'performance']), 'read'),
  v.description('The sharing mode of the score for classes post and assignments'),
)

export type MediaScoreSharingMode = v.InferOutput<typeof MediaScoreSharingModeSchema>

export const MediaAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      authorName: v.pipe(v.string(), v.description('The resolved author name of the attachment')),
      authorUrl: v.pipe(v.string(), v.description('The resolved author url of the attachment')),
      description: v.pipe(v.string(), v.description('The resolved description of the attachment')),
      googleDriveFileId: v.pipe(v.string(), v.description('The ID of the Google Drive File')),
      html: v.pipe(
        v.string(),
        v.description(
          'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
        ),
      ),
      htmlHeight: v.pipe(
        v.string(),
        v.description('If the `html` is available, the height of the widget'),
      ),
      htmlWidth: v.pipe(
        v.string(),
        v.description('If the `html` is available, the width of the widget'),
      ),
      iconUrl: v.pipe(v.string(), v.description('The URL of the icon')),
      lockScoreTemplate: v.pipe(
        v.boolean(),
        v.description(
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
        ),
      ),
      mimeType: v.pipe(v.string(), v.description('The mine type of the file')),
      revision: v.pipe(v.string(), v.description('An unique revision identifier of a score')),
      score: v.pipe(v.string(), v.description('An unique Flat score identifier')),
      sharingMode: MediaScoreSharingModeSchema,
      thumbnailHeight: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('If the `thumbnailUrl` is available, the width of the thumbnail\n'),
      ),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description(
          'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
        ),
      ),
      thumbnailWidth: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('If the `thumbnailUrl` is available, the width of the thumbnail\n'),
      ),
      title: v.pipe(v.string(), v.description('The resolved title of the attachment')),
      track: v.pipe(v.string(), v.description('A unique track identifier')),
      type: v.pipe(
        v.picklist([
          'rich',
          'photo',
          'video',
          'link',
          'flat',
          'googleDrive',
          'worksheet',
          'performance',
        ]),
        v.description(
          'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
        ),
      ),
      url: v.pipe(v.string(), v.description('The url of the attachment')),
      worksheet: v.pipe(v.string(), v.description('An unique worksheet identifier')),
    }),
  ),
  v.description(
    'Media attachment. The API will automatically resolve the details, oEmbed,\nand media available if possible and return them in this object\n',
  ),
  v.metadata({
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
  }),
)

export type MediaAttachment = v.InferOutput<typeof MediaAttachmentSchema>

export const GoogleClassroomCourseworkSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to this coursework in the Classroom web UI'),
      ),
      id: v.pipe(v.string(), v.description('Identifier of the coursework assigned by Classroom')),
      state: v.pipe(v.string(), v.description('State of the coursework')),
      topicId: v.pipe(
        v.nullable(v.string()),
        v.description('Identifier of the topic where the assignment is created'),
      ),
    }),
  ),
  v.description('A coursework on Google Classroom'),
  v.metadata({
    examples: [
      {
        alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
        id: '1235665432',
        state: 'draft',
      },
    ],
  }),
)

export type GoogleClassroomCoursework = v.InferOutput<typeof GoogleClassroomCourseworkSchema>

export const MicrosoftGraphAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to this assignement in the Microsoft Teams web UI'),
      ),
      categories: v.pipe(
        v.array(v.pipe(v.string(), v.description('A Microsoft Teams assignment category ID'))),
        v.description('List of categories where this assignment is published under'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Identifier of the assignement assigned by Microsoft Teams'),
      ),
      state: v.pipe(v.string(), v.description('State of the assignment')),
    }),
  ),
  v.description('A Microsoft Teams asignment'),
  v.metadata({
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        categories: ['0a012acd-6e78-4cd0-89a9-80d296e48f82'],
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'draft',
      },
    ],
  }),
)

export type MicrosoftGraphAssignment = v.InferOutput<typeof MicrosoftGraphAssignmentSchema>

export const GoogleClassroomSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to this coursework in the Classroom web UI'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Identifier of the coursework submission assigned by Classroom'),
      ),
      state: v.pipe(v.string(), v.description('State of the submission on Google Classroom')),
    }),
  ),
  v.description('A coursework submission on Google Classroom'),
  v.metadata({
    examples: [
      {
        alternateLink:
          'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
        id: 'CgsI-00000000000',
        state: 'turned_in',
      },
    ],
  }),
)

export type GoogleClassroomSubmission = v.InferOutput<typeof GoogleClassroomSubmissionSchema>

export const MicrosoftGraphSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      alternateLink: v.pipe(
        v.string(),
        v.description('Absolute link to this submission in the Microsoft Teams web UI'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Identifier of the submission assigned by Microsoft Teams'),
      ),
      state: v.pipe(v.string(), v.description('State of the submission')),
    }),
  ),
  v.description('A Microsoft Teams submission'),
  v.metadata({
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'returned',
      },
    ],
  }),
)

export type MicrosoftGraphSubmission = v.InferOutput<typeof MicrosoftGraphSubmissionSchema>

export const AssignmentSubmissionStateSchema = v.pipe(
  v.picklist(['created', 'turnedIn', 'returned']),
  v.description('State of the submission'),
)

export type AssignmentSubmissionState = v.InferOutput<typeof AssignmentSubmissionStateSchema>

export const AssignmentSubmissionSchema = v.pipe(
  v.partial(
    v.object({
      assignment: v.pipe(v.string(), v.description('Unique identifier of the assignment')),
      attachments: v.array(MediaAttachmentSchema),
      classroom: v.pipe(
        v.string(),
        v.description('Unique identifier of the classroom where the assignment was posted\n'),
      ),
      creationDate: v.pipe(v.string(), v.description('The date when the submission was created')),
      creator: v.pipe(
        v.string(),
        v.description('The User identifier of the student who created the submission'),
      ),
      draftGrade: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
      ),
      googleClassroom: GoogleClassroomSubmissionSchema,
      grade: v.pipe(
        v.nullable(v.number()),
        v.description('Optional grade. If unset, no grade was set.'),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier of the submission')),
      maxPoints: v.pipe(
        v.number(),
        v.description(
          'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
        ),
      ),
      microsoftGraph: MicrosoftGraphSubmissionSchema,
      returnCreator: v.pipe(
        v.string(),
        v.description('The User unique identifier of the teacher who returned the submission\n'),
      ),
      returnDate: v.pipe(v.string(), v.description('The date when the teacher returned the work')),
      state: AssignmentSubmissionStateSchema,
      submissionDate: v.pipe(
        v.string(),
        v.description('The date when the student submitted his work'),
      ),
    }),
  ),
  v.description('Assignment Submission'),
  v.metadata({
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
  }),
)

export type AssignmentSubmission = v.InferOutput<typeof AssignmentSubmissionSchema>

export const AssignmentTypeSchema = v.pipe(
  v.picklist(['none', 'newScore', 'scoreTemplate', 'sharedWriting', 'worksheet', 'performance']),
  v.description('Type of the assignment'),
)

export type AssignmentType = v.InferOutput<typeof AssignmentTypeSchema>

export const AssignmentSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.array(MediaAttachmentSchema),
      canvas: v.pipe(
        v.partial(
          v.object({
            alternateLink: v.pipe(v.string(), v.description('Link to Canvas assignment')),
            id: v.pipe(
              v.string(),
              v.description('Unique identifier of the course on Canvas assignment'),
            ),
          }),
        ),
        v.description('A Canvas LMS assignment'),
      ),
      classroom: v.pipe(
        v.string(),
        v.description('The unique identifier of the class where this assignment was posted'),
      ),
      cover: v.pipe(v.string(), v.description('The URL of the cover to display')),
      coverFile: v.pipe(v.string(), v.description('The id of the cover to display')),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation date of this assignment'),
      ),
      creator: v.pipe(
        v.string(),
        v.description('The User unique identifier of the creator of this assignment\n'),
      ),
      description: v.pipe(v.string(), v.description('Description and content of the assignment')),
      dueDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The due date of this assignment, late submissions will be marked as\npaste due.\n',
        ),
      ),
      googleClassroom: GoogleClassroomCourseworkSchema,
      lti: v.pipe(
        v.partial(v.object({ id: v.pipe(v.string(), v.description('Resource ID in the LMS')) })),
        v.description('An LTI assignment'),
      ),
      maxPoints: v.pipe(
        v.number(),
        v.description('If set, the grading will be enabled for the assignement\n'),
      ),
      mfc: v.pipe(
        v.partial(
          v.object({
            alternateLink: v.pipe(v.string(), v.description('Link to MusicFirst Classroom task')),
            id: v.pipe(
              v.string(),
              v.description('Unique identifier of the course on MusicFirst Task'),
            ),
          }),
        ),
        v.description('A MusicFirst Classroom assignment'),
      ),
      microsoftGraph: MicrosoftGraphAssignmentSchema,
      scheduledDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
        ),
      ),
      state: v.pipe(
        v.picklist(['draft', 'active', 'archived']),
        v.description('State of the assignment'),
      ),
      submissions: v.array(AssignmentSubmissionSchema),
      title: v.pipe(v.string(), v.description('Title of the assignment')),
      type: AssignmentTypeSchema,
    }),
  ),
  v.description('Assignment details'),
  v.metadata({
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
  }),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const AssignmentCopySchema = v.pipe(
  v.partial(
    v.object({
      assignment: v.pipe(
        v.string(),
        v.description(
          'An optional destination assignment where the original assignement will be copied. Must be a draft.',
        ),
      ),
      classroom: v.pipe(
        v.string(),
        v.description('The destination classroom where the assignment will be copied'),
      ),
      scheduledDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
        ),
      ),
    }),
  ),
  v.description('Assignment copy operation'),
  v.metadata({ examples: [{ classroom: '0000000000000000' }] }),
)

export type AssignmentCopy = v.InferOutput<typeof AssignmentCopySchema>

export const ClassAttachmentCreationSchema = v.pipe(
  v.partial(
    v.object({
      googleDriveFileId: v.pipe(v.string(), v.description('The ID of the Google Drive File')),
      lockScoreTemplate: v.pipe(
        v.boolean(),
        v.description(
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
        ),
      ),
      score: v.pipe(
        v.string(),
        v.description(
          'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
        ),
      ),
      sharingMode: MediaScoreSharingModeSchema,
      type: v.pipe(
        v.picklist(['flat', 'link', 'googleDrive', 'worksheet']),
        v.description('The type of the attachment posted'),
      ),
      url: v.pipe(v.string(), v.description('The URL of the attachment.')),
      worksheet: v.pipe(v.string(), v.description('An unique worksheet identifier')),
    }),
  ),
  v.description(
    'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
  ),
  v.metadata({ examples: [{ score: '000000000000000001', sharingMode: 'copy', type: 'flat' }] }),
)

export type ClassAttachmentCreation = v.InferOutput<typeof ClassAttachmentCreationSchema>

export const AssignmentCreationSchema = v.pipe(
  v.partial(
    v.object({
      assignedStudents: v.pipe(
        v.array(v.string()),
        v.description('Identifiers for the students that have access to the assignment'),
      ),
      assigneeMode: v.pipe(
        v.picklist(['everyone', 'selected']),
        v.description('Possible modes of assigning assignments'),
      ),
      attachments: v.array(ClassAttachmentCreationSchema),
      cover: v.pipe(v.nullable(v.string()), v.description('The URL of the cover to display')),
      coverFile: v.pipe(v.nullable(v.string()), v.description('The id of the cover to display')),
      description: v.pipe(v.string(), v.description('Description and content of the assignment')),
      dueDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
        ),
      ),
      googleClassroom: v.pipe(
        v.partial(
          v.object({
            topicId: v.pipe(
              v.nullable(v.string()),
              v.description('Identifier of the topic where the assignment is created'),
            ),
          }),
        ),
        v.description('Google Classroom options for this assignment'),
      ),
      maxPoints: v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
        v.description(
          'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
        ),
      ),
      microsoftGraph: v.pipe(
        v.partial(
          v.object({
            categories: v.pipe(
              v.nullable(v.array(v.string())),
              v.description('List of categories this assignment belongs to'),
            ),
          }),
        ),
        v.description('Microsoft Graph options for this assignment'),
      ),
      nbPlaybackAuthorized: v.pipe(
        v.nullable(v.number()),
        v.description('The number of playback authorized on the scores of the assignment.'),
      ),
      scheduledDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
        ),
      ),
      state: v.pipe(v.picklist(['draft', 'active']), v.description('State of the assignment')),
      title: v.pipe(v.string(), v.description('Title of the assignment')),
      toolset: v.pipe(v.nullable(v.string()), v.description('The id of the associated toolset')),
      type: AssignmentTypeSchema,
    }),
  ),
  v.description('Assignment creation details'),
  v.metadata({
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
  }),
)

export type AssignmentCreation = v.InferOutput<typeof AssignmentCreationSchema>

export const AssignmentSubmissionCommentSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(v.string(), v.description('The comment text')),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the comment was posted'),
      ),
      id: v.pipe(v.string(), v.description('The comment unique identifier')),
      modificationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of the last comment modification'),
      ),
      submission: v.pipe(v.string(), v.description('The submission unique identifier')),
      unread: v.pipe(
        v.boolean(),
        v.description('True if the comment is unread by the current user'),
      ),
      user: v.pipe(v.string(), v.description('The author unique identifier')),
    }),
  ),
  v.description('Feedback comment added to an assignment submission'),
)

export type AssignmentSubmissionComment = v.InferOutput<typeof AssignmentSubmissionCommentSchema>

export const AssignmentSubmissionCommentCreationSchema = v.pipe(
  v.object({ comment: v.pipe(v.string(), v.description('The comment text')) }),
  v.description('Creation of a assignment submission comment'),
)

export type AssignmentSubmissionCommentCreation = v.InferOutput<
  typeof AssignmentSubmissionCommentCreationSchema
>

export const AssignmentSubmissionHistorySchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.partial(
        v.object({
          revision: v.pipe(v.string(), v.description('The revision identifier that changed')),
          score: v.pipe(v.string(), v.description('The score identifier that changed')),
        }),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the submission was changed'),
      ),
      draftGrade: v.pipe(
        v.number(),
        v.description('The numerator of the grade at this time in the submission grade history'),
      ),
      grade: v.pipe(
        v.number(),
        v.description('The numerator of the grade at this time in the submission grade history'),
      ),
      maxPoints: v.pipe(
        v.number(),
        v.description('The denominator of the grade at this time in the submission grade history'),
      ),
      state: AssignmentSubmissionStateSchema,
      users: v.pipe(
        v.array(v.string()),
        v.description('The user(s) unique identifier(s) who made the change'),
      ),
    }),
  ),
  v.description('History item of the submission'),
)

export type AssignmentSubmissionHistory = v.InferOutput<typeof AssignmentSubmissionHistorySchema>

export const AssignmentSubmissionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.array(ClassAttachmentCreationSchema),
      comments: v.partial(
        v.object({
          total: v.pipe(
            v.number(),
            v.description('The total number of comments added to the submission'),
          ),
          unread: v.pipe(
            v.number(),
            v.description('The number of unread comments for the current user'),
          ),
        }),
      ),
      draftGrade: v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
        v.description(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
      ),
      grade: v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
        v.description('Optional grade. If unset, no grade was set.'),
      ),
      return: v.pipe(
        v.boolean(),
        v.description('If `true`, the submission will be marked as done'),
      ),
      submit: v.pipe(
        v.boolean(),
        v.description('If `true`, the submission will be marked as done'),
      ),
    }),
  ),
  v.description('Assignment Submission creation'),
  v.metadata({
    examples: [
      {
        attachments: [
          { score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' },
        ],
        submit: true,
      },
    ],
  }),
)

export type AssignmentSubmissionUpdate = v.InferOutput<typeof AssignmentSubmissionUpdateSchema>

export const ClassCreationSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The name of the new class'),
    ),
    section: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The section of the new class'),
      ),
    ),
  }),
  v.description('Creation of a classroom'),
  v.metadata({ examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }] }),
)

export type ClassCreation = v.InferOutput<typeof ClassCreationSchema>

export const ClassStateSchema = v.pipe(
  v.picklist(['active', 'inactive', 'archived']),
  v.description('The state of a classroom'),
)

export type ClassState = v.InferOutput<typeof ClassStateSchema>

export const GroupTypeSchema = v.pipe(
  v.picklist(['generic', 'classTeachers', 'classStudents']),
  v.description('The type of the group'),
)

export type GroupType = v.InferOutput<typeof GroupTypeSchema>

export const GroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the group was create'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the group')),
      name: v.pipe(v.string(), v.description('The displayable name of the group')),
      organization: v.pipe(
        v.string(),
        v.description('The unique identifier of the Organization owning the group'),
      ),
      readOnly: v.pipe(
        v.boolean(),
        v.description('`true` if the properties and members of this group are in in read-only\n'),
      ),
      type: GroupTypeSchema,
      usersCount: v.pipe(v.number(), v.description('The number of students in this group')),
    }),
  ),
  v.description('The details of a group'),
  v.metadata({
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
  }),
)

export type GroupDetails = v.InferOutput<typeof GroupDetailsSchema>

export const ClassDetailsSchema = v.pipe(
  v.partial(
    v.object({
      assignmentsCount: v.pipe(
        v.number(),
        v.description('The number of assignments created in the class'),
      ),
      canvas: v.pipe(
        v.partial(
          v.object({
            domain: v.pipe(
              v.string(),
              v.description('Canvas instance domain (e.g. "canvas.instructure.com")'),
            ),
            id: v.pipe(v.string(), v.description('Unique identifier of the course on Canvas')),
          }),
        ),
        v.description('Meta information provided by Canvs LMS'),
      ),
      clever: v.pipe(
        v.partial(
          v.object({
            creationDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The creation date of the section on clever'),
            ),
            id: v.pipe(v.string(), v.description('Clever section unique identifier')),
            modificationDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The last modification date of the section on clever'),
            ),
            subject: v.pipe(
              v.picklist([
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
              v.description('Normalized subject of the course'),
            ),
            termEndDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('End date of the term'),
            ),
            termName: v.pipe(
              v.string(),
              v.description('Name of the term when this course happens'),
            ),
            termStartDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Beginning date of the term'),
            ),
          }),
        ),
        v.description('Clever.com section-related information'),
      ),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the class was create'),
      ),
      description: v.pipe(v.string(), v.description('An optionnal description for this class')),
      enrollmentCode: v.pipe(
        v.string(),
        v.description(
          '[Teachers only] The enrollment code that can be used by the students to join the class\n',
        ),
      ),
      googleClassroom: v.pipe(
        v.partial(
          v.object({
            alternateLink: v.pipe(
              v.string(),
              v.description('Absolute link to this course in the Classroom web UI'),
            ),
            id: v.pipe(v.string(), v.description('The course identifier on Google Classroom')),
          }),
        ),
        v.description('Google Classroom course-related information'),
      ),
      googleDrive: v.pipe(
        v.partial(
          v.object({
            teacherFolderAlternateLink: v.pipe(
              v.string(),
              v.description("[Teachers only] The Drive URL of the teachers' folder\n"),
            ),
            teacherFolderId: v.pipe(
              v.string(),
              v.description(
                "[Teachers only] The Drive directory identifier of the teachers' folder\n",
              ),
            ),
          }),
        ),
        v.description('Google Drive course-related information provided by Google Classroom'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the class')),
      issues: v.pipe(
        v.partial(
          v.object({
            sync: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.string(),
                        v.description('The email address of the user concerned by this sync issue'),
                      ),
                      id: v.pipe(v.string(), v.description('The account user identifier')),
                      reason: v.pipe(
                        v.picklist(['otherOrgnanization', 'personalSubscription']),
                        v.description('The reason why the account cannot be synced'),
                      ),
                    }),
                  ),
                  v.description('A sync issue'),
                ),
              ),
              v.description('Synchronization issues for the class'),
            ),
          }),
        ),
        v.description('Detected issues for this class'),
      ),
      lti: v.pipe(
        v.partial(
          v.object({
            contextId: v.pipe(v.string(), v.description('Unique context identifier provided')),
            contextLabel: v.pipe(v.string(), v.description('Context label')),
            contextTitle: v.pipe(v.string(), v.description('Context title')),
          }),
        ),
        v.description('Meta information provided by the LTI consumer'),
      ),
      mfc: v.pipe(
        v.partial(
          v.object({
            alternateLink: v.pipe(v.string(), v.description('Link to MusicFirst Classroom class')),
            id: v.pipe(
              v.string(),
              v.description('Unique identifier of the course on MusicFirst Classroom'),
            ),
          }),
        ),
        v.description('Meta information provided by Canvs LMS'),
      ),
      microsoftGraph: v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The course identifier on Microsoft Graph')),
        }),
      ),
      name: v.pipe(v.string(), v.description('The name of the class')),
      organization: v.pipe(
        v.string(),
        v.description('The unique identifier of the Organization owning this class'),
      ),
      owner: v.pipe(
        v.string(),
        v.description('The unique identifier of the User owning this class'),
      ),
      section: v.pipe(v.string(), v.description('The section of the class')),
      state: ClassStateSchema,
      studentsGroup: GroupDetailsSchema,
      teachersGroup: GroupDetailsSchema,
      theme: v.pipe(v.string(), v.description('The theme identifier using in Flat User Interface')),
    }),
  ),
  v.description('A classroom'),
  v.metadata({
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
  }),
)

export type ClassDetails = v.InferOutput<typeof ClassDetailsSchema>

export const ClassRolesSchema = v.pipe(
  v.picklist(['teacher', 'student']),
  v.description("User's Class Role (for Edu users only)"),
)

export type ClassRoles = v.InferOutput<typeof ClassRolesSchema>

export const ClassUpdateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The name of the class'),
      ),
      section: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The section of the class'),
      ),
    }),
  ),
  v.description('Update of a classroom'),
  v.metadata({ examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }] }),
)

export type ClassUpdate = v.InferOutput<typeof ClassUpdateSchema>

export const ResourceRightsSchema = v.pipe(
  v.object({
    aclAdmin: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
      ),
    ),
    aclRead: v.pipe(
      v.optional(v.boolean(), false),
      v.description('`True` if the current user can read the current document\n'),
    ),
    aclWrite: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
      ),
    ),
    isCollaborator: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '`True` if the current user is a collaborator of the current document (direct or via group).\n',
      ),
    ),
  }),
  v.description('The rights of the current user on a score or collection'),
  v.metadata({
    examples: [{ aclAdmin: true, aclRead: true, aclWrite: true, isCollaborator: true }],
  }),
)

export type ResourceRights = v.InferOutput<typeof ResourceRightsSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation date of the group'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the group')),
      name: v.pipe(v.string(), v.description('The display name of the group')),
      organization: v.pipe(
        v.string(),
        v.description(
          'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
        ),
      ),
      readOnly: v.pipe(v.boolean(), v.description('`True` if the group is set in read-only\n')),
      type: v.pipe(
        v.picklist(['generic', 'classTeachers', 'classStudents']),
        v.description(
          'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
        ),
      ),
      usersCount: v.pipe(v.number(), v.description('The number of users in this group')),
    }),
  ),
  v.description('A group of users'),
  v.metadata({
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
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const UserBasicsSchema = v.pipe(
  v.partial(
    v.object({
      firstname: v.pipe(v.string(), v.description('Firstname of the user (for education users)')),
      id: v.pipe(v.string(), v.description('The user unique identifier')),
      isFlatTeam: v.pipe(
        v.boolean(),
        v.description("Will be 'true' if user is part of the Flat Team"),
      ),
      isPowerUser: v.pipe(
        v.boolean(),
        v.description("User license status. 'true' if user is an individual Power user"),
      ),
      lastname: v.pipe(v.string(), v.description('Lastname of the user (for education users)')),
      name: v.pipe(
        v.string(),
        v.description('A displayable name for the user (for consumer users)'),
      ),
      picture: v.pipe(v.nullable(v.string()), v.description('The URL of the picture to display')),
      printableName: v.pipe(
        v.string(),
        v.description(
          'The name that can be directly printed (name, firstname & lastname, or username)',
        ),
      ),
      type: v.pipe(v.picklist(['user', 'guest']), v.description('The type of user account')),
      username: v.pipe(v.string(), v.description('The user name (unique for the organization)')),
    }),
  ),
  v.metadata({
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
  }),
)

export type UserBasics = v.InferOutput<typeof UserBasicsSchema>

export const OrganizationRolesSchema = v.pipe(
  v.picklist(['admin', 'billing', 'teacher', 'user']),
  v.description("User's Organization Role (for Edu users only)"),
)

export type OrganizationRoles = v.InferOutput<typeof OrganizationRolesSchema>

export const UserPublicSummarySchema = v.pipe(
  v.intersect([
    UserBasicsSchema,
    v.partial(
      v.object({
        classRole: ClassRolesSchema,
        htmlUrl: v.pipe(v.string(), v.description('Link to user profile (for Indiv. users only)')),
        organization: v.pipe(v.string(), v.description('Organization ID (for Edu users only)')),
        organizationRole: OrganizationRolesSchema,
      }),
    ),
  ]),
  v.description('Public User details summary'),
)

export type UserPublicSummary = v.InferOutput<typeof UserPublicSummarySchema>

export const UserPublicSchema = v.pipe(
  v.intersect([
    UserPublicSummarySchema,
    v.partial(
      v.object({
        bio: v.pipe(v.string(), v.description("User's biography")),
        coverPicture: v.pipe(
          v.string(),
          v.description('Cover picture (backgroud) for the profile'),
        ),
        followersCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of followers the user have'),
        ),
        followingCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of people the user follow'),
        ),
        instruments: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
          ),
        ),
        likedScoresCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of the scores liked by the user'),
        ),
        ownedPublicScoresCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of public scores the user have'),
        ),
        profileTheme: v.pipe(v.string(), v.description('Theme (background) for the profile')),
        registrationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date the user signed up'),
        ),
      }),
    ),
  ]),
  v.description('Public User details'),
)

export type UserPublic = v.InferOutput<typeof UserPublicSchema>

export const ResourceCollaboratorSchema = v.pipe(
  v.intersect([
    ResourceRightsSchema,
    v.partial(
      v.object({
        collection: v.pipe(
          v.string(),
          v.description(
            'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
          ),
        ),
        group: GroupSchema,
        id: v.pipe(v.string(), v.description('The unique identifier of the permission')),
        invited: v.pipe(
          v.boolean(),
          v.description('If this property is `true`, this is still a pending invitation\n'),
        ),
        score: v.pipe(
          v.string(),
          v.description(
            'If this object is a permission of a score, this property will contain the unique identifier of the score',
          ),
        ),
        user: UserPublicSchema,
        userEmail: v.pipe(
          v.string(),
          v.description(
            'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
  ),
)

export type ResourceCollaborator = v.InferOutput<typeof ResourceCollaboratorSchema>

export const CollectionPrivacySchema = v.pipe(
  v.literal('private'),
  v.description(
    'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
  ),
)

export type CollectionPrivacy = v.InferOutput<typeof CollectionPrivacySchema>

export const CollectionTypeSchema = v.pipe(
  v.picklist(['root', 'regular', 'sharedWithMe', 'sharedWithGroup', 'trash']),
  v.description(
    'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
  ),
)

export type CollectionType = v.InferOutput<typeof CollectionTypeSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.object({
      app: v.pipe(
        v.string(),
        v.description('If this directory is dedicated to an app, the unique idenfier of this app'),
      ),
      capabilities: v.pipe(
        v.partial(
          v.object({
            canAddScores: v.pipe(
              v.boolean(),
              v.description(
                'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
              ),
            ),
            canDelete: v.pipe(
              v.boolean(),
              v.description('Whether the current user can delete the collection\n'),
            ),
            canDeleteScores: v.pipe(
              v.boolean(),
              v.description(
                'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
              ),
            ),
            canEdit: v.pipe(
              v.boolean(),
              v.description(
                'Whether the current user can modify the metadata for the collection\n',
              ),
            ),
            canShare: v.pipe(
              v.boolean(),
              v.description(
                'Whether the current user can modify the sharing settings for the collection\n',
              ),
            ),
          }),
        ),
        v.description(
          'Capabilities the current user has on this collection. Each capability corresponds to a fine-grained action that a user may take.',
        ),
      ),
      collaborators: v.pipe(
        v.array(ResourceCollaboratorSchema),
        v.description('The list of the collaborators of the collection'),
      ),
      collections: v.pipe(
        v.array(v.string()),
        v.description(
          'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
        ),
      ),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the collection was created'),
      ),
      htmlUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The url where the collection can be viewed in a web browser'),
      ),
      id: v.pipe(v.string(), v.description('Unique identifier of the collection')),
      privacy: CollectionPrivacySchema,
      rights: ResourceRightsSchema,
      sharingKey: v.pipe(
        v.string(),
        v.description(
          'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the collection')),
      type: CollectionTypeSchema,
      user: UserPublicSummarySchema,
    }),
  ),
  v.description('Collection of scores'),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionCreationSchema = v.pipe(
  v.object({
    privacy: CollectionPrivacySchema,
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
      v.description('The title of the collection'),
    ),
  }),
  v.metadata({ examples: [{ privacy: 'private', title: 'Jazz scores' }] }),
)

export type CollectionCreation = v.InferOutput<typeof CollectionCreationSchema>

export const CollectionModificationSchema = v.pipe(
  v.partial(
    v.object({
      privacy: CollectionPrivacySchema,
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description('The title of the collection'),
      ),
    }),
  ),
  v.description('Edit the collection metadata'),
)

export type CollectionModification = v.InferOutput<typeof CollectionModificationSchema>

export const FlatErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('A corresponding code for this error')),
      id: v.pipe(v.string(), v.description('An unique error identifier generated for the request')),
      message: v.pipe(v.string(), v.description('A printable message for this message')),
      param: v.pipe(v.string(), v.description('The related parameter that caused the error')),
    }),
  ),
  v.description('An API Error response'),
  v.metadata({ examples: [{ code: 'CLIENT_ERROR', id: '123456789', message: 'Invalid request' }] }),
)

export type FlatErrorResponse = v.InferOutput<typeof FlatErrorResponseSchema>

export const FlatLocalesSchema = v.pipe(
  v.optional(
    v.picklist([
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
    ]),
    'en',
  ),
  v.description('The user language'),
)

export type FlatLocales = v.InferOutput<typeof FlatLocalesSchema>

export const LicenseModeSchema = v.pipe(
  v.picklist(['credit', 'site']),
  v.description('Mode of the license'),
)

export type LicenseMode = v.InferOutput<typeof LicenseModeSchema>

export const LicenseSourcesSchema = v.pipe(
  v.optional(
    v.picklist(['order', 'trial', 'voucher', 'distributor', 'subscription', 'appStore']),
    'order',
  ),
  v.description('Source of the license'),
)

export type LicenseSources = v.InferOutput<typeof LicenseSourcesSchema>

export const LmsNameSchema = v.pipe(
  v.picklist([
    'canvas',
    'moodle',
    'schoology',
    'blackboard',
    'desire2learn',
    'sakai',
    'schoolbox',
    'other',
  ]),
  v.description('LMS name'),
)

export type LmsName = v.InferOutput<typeof LmsNameSchema>

export const LtiCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      consumerKey: v.pipe(v.string(), v.description('OAuth 1 Consumer Key')),
      consumerSecret: v.pipe(v.string(), v.description('OAuth 1 Consumer Secret')),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation date of thse credentials'),
      ),
      creator: v.pipe(
        v.string(),
        v.description('Unique identifier of the user who created these credentials'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of this couple of credentials')),
      lastUsage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last time these credentials were used'),
      ),
      lms: LmsNameSchema,
      name: v.pipe(v.string(), v.description('Name of the couple of credentials')),
      organization: v.pipe(
        v.string(),
        v.description('The unique identifier of the Organization associated to these credentials'),
      ),
    }),
  ),
  v.description('A couple of LTI 1.x OAuth credentials'),
  v.metadata({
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
  }),
)

export type LtiCredentials = v.InferOutput<typeof LtiCredentialsSchema>

export const LtiCredentialsCreationSchema = v.pipe(
  v.object({
    lms: LmsNameSchema,
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description('Name of the couple of credentials'),
    ),
  }),
  v.description('Creation of a couple of LTI 1.x OAuth credentials'),
  v.metadata({ examples: [{ lms: 'canvas', name: 'My couple of credentials for Canvas' }] }),
)

export type LtiCredentialsCreation = v.InferOutput<typeof LtiCredentialsCreationSchema>

export const OrganizationInvitationSchema = v.pipe(
  v.partial(
    v.object({
      customCode: v.pipe(
        v.string(),
        v.description('Enrollment code to use when joining this organization'),
      ),
      email: v.pipe(v.string(), v.description('The email address this invitation was sent to')),
      id: v.pipe(v.string(), v.description('The invitation unique identifier')),
      invitedBy: v.pipe(
        v.string(),
        v.description('The unique identifier of the User who created this invitation'),
      ),
      organization: v.pipe(
        v.string(),
        v.description('The unique identifier of the Organization owning this class'),
      ),
      organizationRole: OrganizationRolesSchema,
      usedBy: v.pipe(
        v.string(),
        v.description('The unique identifier of the User who used this invitation'),
      ),
    }),
  ),
  v.description('Details of an invitation to join an organization'),
  v.metadata({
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
  }),
)

export type OrganizationInvitation = v.InferOutput<typeof OrganizationInvitationSchema>

export const OrganizationInvitationCreationSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address you want to send the invitation to'),
      ),
      organizationRole: OrganizationRolesSchema,
    }),
  ),
  v.description('The parameters to create an organization invitation'),
  v.metadata({ examples: [{ email: 'edu@flat.io', organizationRole: 'teacher' }] }),
)

export type OrganizationInvitationCreation = v.InferOutput<
  typeof OrganizationInvitationCreationSchema
>

export const ResourceCollaboratorCreationSchema = v.pipe(
  v.object({
    aclAdmin: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
      ),
    ),
    aclRead: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
      ),
    ),
    aclWrite: v.pipe(
      v.optional(v.boolean(), false),
      v.description('`True` if the related user can modify the score.\n'),
    ),
    group: v.optional(v.pipe(v.string(), v.description('The unique identifier of a Flat group'))),
    user: v.optional(v.pipe(v.string(), v.description('The unique identifier of a Flat user'))),
    userEmail: v.optional(
      v.pipe(v.string(), v.description('Fill this field to invite an individual user by email.\n')),
    ),
    userToken: v.optional(
      v.pipe(v.string(), v.description('Token received in an invitation to join the score.\n')),
    ),
  }),
  v.description('Add a collaborator to a resource.'),
  v.metadata({
    examples: [{ aclAdmin: false, aclRead: true, aclWrite: true, userEmail: 'jdoe@flat.io' }],
  }),
)

export type ResourceCollaboratorCreation = v.InferOutput<typeof ResourceCollaboratorCreationSchema>

export const ScoreCommentContextSchema = v.pipe(
  v.object({
    measureUuids: v.pipe(v.array(v.string()), v.description('The list of measure UUIds')),
    partUuid: v.pipe(v.string(), v.description('The unique identifier (UUID) of the score part')),
    staffIdx: v.optional(
      v.pipe(
        v.number(),
        v.description('(Deprecated, use `staffUuid`) The identififer of the staff'),
      ),
    ),
    staffUuid: v.optional(
      v.pipe(v.string(), v.description('The unique identififer (UUID) of the staff')),
    ),
    startDpq: v.number(),
    startTimePos: v.number(),
    stopDpq: v.number(),
    stopTimePos: v.number(),
  }),
  v.description(
    'The context of the comment (for inline/contextualized comments). A context will include all the information related to the location of the comment (i.e. score parts, range of measure, time position).\n',
  ),
  v.metadata({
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
  }),
)

export type ScoreCommentContext = v.InferOutput<typeof ScoreCommentContextSchema>

export const ScoreCommentSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(
        v.string(),
        v.description(
          'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
        ),
      ),
      context: ScoreCommentContextSchema,
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the comment was posted'),
      ),
      id: v.pipe(v.string(), v.description('The comment unique identifier')),
      mentions: v.pipe(
        v.array(v.string()),
        v.description('The list of user identifier mentioned on the score'),
      ),
      modificationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of the last comment modification'),
      ),
      rawComment: v.pipe(
        v.string(),
        v.description(
          'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
        ),
      ),
      replyTo: v.pipe(
        v.string(),
        v.description(
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
        ),
      ),
      resolved: v.pipe(
        v.boolean(),
        v.description(
          'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
        ),
      ),
      resolvedBy: v.pipe(
        v.string(),
        v.description(
          'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
        ),
      ),
      revision: v.pipe(
        v.string(),
        v.description('The unique identifier of revision the comment was posted'),
      ),
      score: v.pipe(
        v.string(),
        v.description('The unique identifier of the score where the comment was posted'),
      ),
      spam: v.pipe(
        v.boolean(),
        v.description(
          '`true  if the message has been detected as spam and hidden from other users\n',
        ),
      ),
      type: v.pipe(v.picklist(['document', 'inline']), v.description('The type of the comment')),
      user: v.pipe(v.string(), v.description('The author unique identifier')),
    }),
  ),
  v.description('Comment added on a sheet music'),
  v.metadata({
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
  }),
)

export type ScoreComment = v.InferOutput<typeof ScoreCommentSchema>

export const ScoreCommentCreationSchema = v.pipe(
  v.object({
    comment: v.pipe(
      v.string(),
      v.description(
        'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      ),
    ),
    context: v.optional(ScoreCommentContextSchema),
    mentions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The list of user identifiers mentioned in this comment'),
      ),
    ),
    rawComment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
        ),
      ),
    ),
    replyTo: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
        ),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
      ),
    ),
  }),
  v.description('Creation of a comment'),
  v.metadata({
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
  }),
)

export type ScoreCommentCreation = v.InferOutput<typeof ScoreCommentCreationSchema>

export const ScoreCommentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
        v.description(
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
        ),
      ),
      context: ScoreCommentContextSchema,
      rawComment: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
        v.description(
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
        ),
      ),
      revision: v.pipe(
        v.string(),
        v.description(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
      ),
    }),
  ),
  v.description('Update of a comment'),
  v.metadata({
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
  }),
)

export type ScoreCommentUpdate = v.InferOutput<typeof ScoreCommentUpdateSchema>

export const ScoreCommentsCountsSchema = v.pipe(
  v.partial(
    v.object({
      monthly: v.pipe(
        v.number(),
        v.description('The monthly unique number of comments added to the score'),
      ),
      total: v.pipe(v.number(), v.description('The total number of comments added to the score')),
      unique: v.pipe(
        v.number(),
        v.description('The unique (1/user) number of comments added to the score'),
      ),
      weekly: v.pipe(
        v.number(),
        v.description('The weekly unique number of comments added to the score'),
      ),
    }),
  ),
  v.description(
    "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
  ),
  v.metadata({ examples: [{ monthly: 30, total: 42, unique: 35, weekly: 10 }] }),
)

export type ScoreCommentsCounts = v.InferOutput<typeof ScoreCommentsCountsSchema>

export const ScorePrivacySchema = v.pipe(
  v.picklist(['public', 'private', 'organizationPublic', 'privateLink']),
  v.description(
    'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
  ),
)

export type ScorePrivacy = v.InferOutput<typeof ScorePrivacySchema>

export const ScoreSourceSchema = v.pipe(
  v.partial(
    v.object({
      googleDrive: v.pipe(
        v.string(),
        v.description(
          'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
        ),
      ),
    }),
  ),
  v.metadata({ examples: [{ googleDrive: '0B-0000000000000001' }] }),
)

export type ScoreSource = v.InferOutput<typeof ScoreSourceSchema>

export const ScoreCreationSchema = v.pipe(
  v.object({
    collection: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        ),
        v.metadata({ examples: ['<score-partwise version="3.0"></score-partwise>'] }),
      ),
    ),
    dataEncoding: v.optional(
      v.pipe(
        v.literal('base64'),
        v.description(
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
        ),
      ),
    ),
    filename: v.optional(
      v.pipe(v.string(), v.description('If this is an imported file, its filename')),
    ),
    googleDriveFolder: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
        ),
      ),
    ),
    privacy: ScorePrivacySchema,
    source: v.optional(ScoreSourceSchema),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
        ),
      ),
    ),
  }),
  v.description('A new created score'),
  v.metadata({
    examples: [
      {
        data: '<score-partwise version="3.0"></score-partwise>',
        googleDriveFolder: '0B-0000000000000000',
        privacy: 'private',
        title: 'My new score',
      },
    ],
  }),
)

export type ScoreCreation = v.InferOutput<typeof ScoreCreationSchema>

export const ScoreCreationTypeSchema = v.pipe(
  v.picklist(['original', 'arrangement', 'other']),
  v.description('The type of creation (an orginal, an arrangement)'),
)

export type ScoreCreationType = v.InferOutput<typeof ScoreCreationTypeSchema>

export const ScoreSummarySchema = v.pipe(
  v.partial(
    v.object({
      htmlUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The url where the score can be viewed in a web browser'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the score')),
      privacy: ScorePrivacySchema,
      sharingKey: v.pipe(
        v.string(),
        v.description(
          'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of the score')),
      user: UserPublicSummarySchema,
    }),
  ),
  v.description('A summary of the score details'),
  v.metadata({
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
  }),
)

export type ScoreSummary = v.InferOutput<typeof ScoreSummarySchema>

export const ScoreLicenseSchema = v.pipe(
  v.picklist([
    'copyright',
    'cc0',
    'cc-by',
    'cc-by-sa',
    'cc-by-nd',
    'cc-by-nc',
    'cc-by-nc-sa',
    'cc-by-nc-nd',
  ]),
  v.description(
    'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
  ),
)

export type ScoreLicense = v.InferOutput<typeof ScoreLicenseSchema>

export const ScoreLikesCountsSchema = v.pipe(
  v.partial(
    v.object({
      monthly: v.pipe(v.number(), v.description('The number of new likes during the last month')),
      total: v.pipe(v.number(), v.description('The total number of likes of the score')),
      weekly: v.pipe(v.number(), v.description('The number of new likes during the last week')),
    }),
  ),
  v.description(
    'A computed version of the weekly, monthly and total of number of likes\nfor a score\n',
  ),
  v.metadata({ examples: [{ monthly: 30, total: 42, weekly: 10 }] }),
)

export type ScoreLikesCounts = v.InferOutput<typeof ScoreLikesCountsSchema>

export const ScorePlaysCountsSchema = v.pipe(
  v.partial(
    v.object({
      monthly: v.pipe(v.number(), v.description('The monthly number of plays of the score')),
      total: v.pipe(v.number(), v.description('The total number of plays of the score')),
      weekly: v.pipe(v.number(), v.description('The weekly number of plays of the score')),
    }),
  ),
  v.description(
    'A computed version of the total, weekly, and monthly number of plays of\nthe score\n',
  ),
  v.metadata({ examples: [{ monthly: 30, total: 42, weekly: 10 }] }),
)

export type ScorePlaysCounts = v.InferOutput<typeof ScorePlaysCountsSchema>

export const ScoreViewsCountsSchema = v.pipe(
  v.partial(
    v.object({
      monthly: v.pipe(v.number(), v.description('The monthly number of views of the score')),
      total: v.pipe(v.number(), v.description('The total number of views of the score')),
      weekly: v.pipe(v.number(), v.description('The weekly number of views of the score')),
    }),
  ),
  v.description(
    'A computed version of the total, weekly, and monthly number of views of\nthe score\n',
  ),
  v.metadata({ examples: [{ monthly: 30, total: 42, weekly: 10 }] }),
)

export type ScoreViewsCounts = v.InferOutput<typeof ScoreViewsCountsSchema>

export const ScoreDetailsSchema = v.pipe(
  v.intersect([
    ScoreSummarySchema,
    v.partial(
      v.object({
        arranger: v.pipe(v.string(), v.description('Arranger of the score')),
        collaborators: v.pipe(
          v.array(ResourceCollaboratorSchema),
          v.description('The list of the collaborators of the score'),
        ),
        collections: v.pipe(
          v.array(v.string()),
          v.description(
            'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
          ),
        ),
        comments: ScoreCommentsCountsSchema,
        composer: v.pipe(v.string(), v.description('Composer of the score')),
        creationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the score was created'),
        ),
        creationType: ScoreCreationTypeSchema,
        description: v.pipe(v.string(), v.description('Description of the creation')),
        durationTime: v.pipe(
          v.number(),
          v.description('In seconds, an approximative duration of the score'),
        ),
        googleDriveFileId: v.pipe(
          v.string(),
          v.description(
            'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
          ),
        ),
        instruments: v.pipe(
          v.array(v.string()),
          v.description(
            "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
          ),
        ),
        license: ScoreLicenseSchema,
        licenseText: v.pipe(
          v.string(),
          v.description('Additional license text written on the exported/printed score'),
        ),
        likes: ScoreLikesCountsSchema,
        lyricist: v.pipe(v.string(), v.description('Lyricist of the score')),
        mainTempoQpm: v.pipe(v.number(), v.description('The main tempo of the score (in QPM)')),
        modificationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date of the last revision of the score'),
        ),
        numberMeasures: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of measures in the score'),
        ),
        organization: v.pipe(
          v.string(),
          v.description(
            'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
          ),
        ),
        parentScore: v.pipe(
          v.string(),
          v.description(
            'If the score has been forked, the unique identifier of the parent score.\n',
          ),
        ),
        plays: ScorePlaysCountsSchema,
        publicationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the score was published on Flat'),
        ),
        rights: ResourceRightsSchema,
        samples: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
          ),
        ),
        subtitle: v.pipe(v.string(), v.description('Subtitle of the score')),
        tags: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,30}$/))),
          v.description('Tags describing the score'),
        ),
        views: ScoreViewsCountsSchema,
      }),
    ),
  ]),
  v.description('The score and all its details'),
)

export type ScoreDetails = v.InferOutput<typeof ScoreDetailsSchema>

export const ScoreForkSchema = v.pipe(
  v.object({
    collection: v.pipe(
      v.optional(v.string(), 'root'),
      v.description(
        'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      ),
    ),
  }),
  v.description('Options to fork the score'),
)

export type ScoreFork = v.InferOutput<typeof ScoreForkSchema>

export const ScoreModificationSchema = v.pipe(
  v.partial(
    v.object({
      arranger: v.pipe(v.string(), v.description('The arranger of the score')),
      composer: v.pipe(v.string(), v.description('The composer of the score')),
      creationType: ScoreCreationTypeSchema,
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2000)),
        v.description('Description of the creation'),
      ),
      license: ScoreLicenseSchema,
      licenseText: v.pipe(v.string(), v.description('The rights info written on the score')),
      lyricist: v.pipe(v.string(), v.description('The lyricist of the score')),
      privacy: ScorePrivacySchema,
      sharingKey: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-f0-9]{128}$/)),
        v.description(
          'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
        ),
      ),
      subtitle: v.pipe(v.string(), v.description('The subtitle of the score')),
      tags: v.pipe(v.array(v.string()), v.description('Tags describing the score')),
      title: v.pipe(v.string(), v.description('The title of the score')),
    }),
  ),
  v.description('Edit the score metadata'),
  v.metadata({ examples: [{ privacy: 'private' }] }),
)

export type ScoreModification = v.InferOutput<typeof ScoreModificationSchema>

export const ScoreRevisionStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      additions: v.pipe(
        v.number(),
        v.description('The number of additions operations in the last revision'),
      ),
      deletions: v.pipe(
        v.number(),
        v.description('The number of deletions operations in the last revision'),
      ),
    }),
  ),
  v.description('The statistics related to the score revision (additions and deletions)\n'),
  v.metadata({ examples: [{ additions: 24, deletions: 5 }] }),
)

export type ScoreRevisionStatistics = v.InferOutput<typeof ScoreRevisionStatisticsSchema>

export const ScoreRevisionSchema = v.pipe(
  v.partial(
    v.object({
      autosave: v.pipe(
        v.boolean(),
        v.description(
          'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
        ),
      ),
      collaborators: v.array(
        v.pipe(
          v.string(),
          v.description(
            'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
          ),
        ),
      ),
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when this revision was created'),
      ),
      description: v.pipe(v.string(), v.description('A description associated to the revision')),
      event: v.pipe(v.string(), v.description('The last event (action id) of the revision')),
      id: v.pipe(v.string(), v.description('The unique identifier of the revision.')),
      statistics: ScoreRevisionStatisticsSchema,
      user: v.pipe(v.string(), v.description('The user identifier who created the revision')),
    }),
  ),
  v.description('A score revision metadata'),
  v.metadata({
    examples: [
      {
        autosave: true,
        collaborators: ['000000000000000000000010', '000000000000000000000020'],
        creationDate: '2017-01-26T20:29:10.622000Z',
        description: 'New revision',
        user: '000000000000000000000020',
      },
    ],
  }),
)

export type ScoreRevision = v.InferOutput<typeof ScoreRevisionSchema>

export const ScoreRevisionCreationSchema = v.pipe(
  v.object({
    autosave: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Must be set to `true` if the revision was created automatically.\n'),
      ),
    ),
    data: v.pipe(
      v.string(),
      v.description(
        'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
      ),
      v.metadata({ examples: ['<score-partwise version="3.0"></score-partwise>'] }),
    ),
    dataEncoding: v.optional(
      v.pipe(
        v.literal('base64'),
        v.description(
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A description associated to the revision')),
    ),
  }),
  v.description('A new created revision'),
  v.metadata({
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
  }),
)

export type ScoreRevisionCreation = v.InferOutput<typeof ScoreRevisionCreationSchema>

export const ScoreTrackStateSchema = v.pipe(
  v.optional(v.picklist(['draft', 'completed', 'deleted']), 'draft'),
  v.description('State of the track'),
)

export type ScoreTrackState = v.InferOutput<typeof ScoreTrackStateSchema>

export const ScoreTrackPointSchema = v.pipe(
  v.object({
    measureUuid: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The measure unique identifier'),
      ),
    ),
    time: v.pipe(v.number(), v.description('The corresponding time in seconds')),
    type: v.pipe(
      v.picklist(['measure', 'end']),
      v.description(
        'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
      ),
    ),
  }),
  v.description('A track synchronization point'),
  v.metadata({
    examples: [{ measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' }],
  }),
)

export type ScoreTrackPoint = v.InferOutput<typeof ScoreTrackPointSchema>

export const ScoreTrackTypeSchema = v.pipe(
  v.picklist(['audio', 'soundcloud', 'youtube', 'vimeo']),
  v.description('The type of an audio track'),
)

export type ScoreTrackType = v.InferOutput<typeof ScoreTrackTypeSchema>

export const ScoreTrackSchema = v.pipe(
  v.partial(
    v.object({
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation date of the track'),
      ),
      creator: v.pipe(v.string(), v.description('The unique identifier of the track creator')),
      default: v.pipe(
        v.boolean(),
        v.description('True if the track should be used as default audio source'),
      ),
      id: v.pipe(v.string(), v.description('The unique identifier of the score track')),
      mediaId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
        ),
      ),
      modificationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The modification date of the track'),
      ),
      score: v.pipe(v.string(), v.description('The unique identifier of the score')),
      state: ScoreTrackStateSchema,
      synchronizationPoints: v.array(ScoreTrackPointSchema),
      title: v.pipe(v.string(), v.description('Title of the track')),
      type: ScoreTrackTypeSchema,
      url: v.pipe(v.string(), v.description('The URL of the track')),
    }),
  ),
  v.description('An audio track for a score'),
  v.metadata({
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
  }),
)

export type ScoreTrack = v.InferOutput<typeof ScoreTrackSchema>

export const ScoreTrackCreationSchema = v.pipe(
  v.partial(
    v.object({
      default: v.pipe(
        v.boolean(),
        v.description('True if the track should be used as default audio source'),
      ),
      state: ScoreTrackStateSchema,
      synchronizationPoints: v.array(ScoreTrackPointSchema),
      title: v.pipe(v.string(), v.description('Title of the track')),
      url: v.pipe(v.string(), v.description('The URL of the track')),
    }),
  ),
  v.description(
    'Creation of a new track. This one must contain the URL of the track or the corresponding file\n',
  ),
  v.metadata({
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
  }),
)

export type ScoreTrackCreation = v.InferOutput<typeof ScoreTrackCreationSchema>

export const ScoreTrackUpdateSchema = v.pipe(
  v.partial(
    v.object({
      default: v.pipe(
        v.boolean(),
        v.description('True if the track should be used as default audio source'),
      ),
      state: ScoreTrackStateSchema,
      synchronizationPoints: v.array(ScoreTrackPointSchema),
      title: v.pipe(v.string(), v.description('Title of the track')),
    }),
  ),
  v.description('Update an existing track.\n'),
  v.metadata({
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
  }),
)

export type ScoreTrackUpdate = v.InferOutput<typeof ScoreTrackUpdateSchema>

export const UserAdminUpdateSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email of the account')),
      firstname: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(60)),
        v.description('First name of the user'),
      ),
      lastname: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(60)),
        v.description('Last name of the user'),
      ),
      organizationRole: OrganizationRolesSchema,
      password: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(1000)),
        v.description('Password of the account'),
      ),
      username: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(30)),
        v.description('Username of the account'),
      ),
    }),
  ),
  v.description('User update as an organization admin'),
)

export type UserAdminUpdate = v.InferOutput<typeof UserAdminUpdateSchema>

export const UserCreationSchema = v.pipe(
  v.object({
    email: v.optional(
      v.pipe(v.pipe(v.string(), v.email()), v.description('Email of the new account')),
    ),
    firstname: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description('First name of the user')),
    ),
    lastname: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description('Last name of the user')),
    ),
    locale: v.optional(FlatLocalesSchema),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(1000)),
      v.description('Password of the new account'),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9\-_.]+$/), v.minCodePoints(1), v.maxCodePoints(30)),
      v.description('Username of the new account'),
    ),
  }),
  v.description('User creation'),
)

export type UserCreation = v.InferOutput<typeof UserCreationSchema>

export const UserDetailsSchema = v.pipe(
  v.intersect([
    UserPublicSchema,
    v.partial(
      v.object({
        coverPictureFile: v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the user profile cover picture'),
        ),
        id: v.pipe(v.string(), v.description('Identifier of the user')),
        locale: FlatLocalesSchema,
        pictureFile: v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the user profile picture'),
        ),
        privateProfile: v.pipe(
          v.boolean(),
          v.description(
            'Tell either this user profile is private or not (individual accounts only)',
          ),
        ),
        type: v.pipe(v.picklist(['user', 'guest']), v.description('The type of account')),
      }),
    ),
  ]),
  v.description('User details'),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const UserDetailsAdminSchema = v.pipe(
  v.intersect([
    UserPublicSummarySchema,
    v.partial(
      v.object({
        email: v.pipe(v.pipe(v.string(), v.email()), v.description('Email of the user')),
        lastActivityDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date of the last user activity'),
        ),
        license: v.pipe(
          v.partial(
            v.object({
              active: v.pipe(v.boolean(), v.description('ID of the current license')),
              expirationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Date when the license expires'),
              ),
              id: v.pipe(v.string(), v.description('ID of the current license')),
              mode: LicenseModeSchema,
              source: LicenseSourcesSchema,
            }),
          ),
          v.description('Current active license of the user'),
        ),
      }),
    ),
  ]),
  v.description('User details (view for organization teacher / admin)'),
)

export type UserDetailsAdmin = v.InferOutput<typeof UserDetailsAdminSchema>

export const AssignmentParamsSchema = v.string()
export const ClassParamsSchema = v.string()
export const CommentParamsSchema = v.string()
export const GroupParamsSchema = v.string()
export const GroupIdsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const NextParamsSchema = v.string()
export const NoActiveLicenseParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PostParamsSchema = v.string()
export const PreviousParamsSchema = v.string()
export const RoleParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['user', 'teacher', 'admin'])),
)
export const SearchInputQueryParamsSchema = v.string()
export const SortDirectionParamsSchema = v.picklist(['asc', 'desc'])
export const SubmissionParamsSchema = v.string()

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
  query: v.object({ state: v.optional(v.picklist(['active', 'inactive', 'archived']), 'active') }),
  response: v.array(ClassDetailsSchema),
})

export const postClassesHandler = defineHandler({
  json: ClassCreationSchema,
  response: ClassDetailsSchema,
})

export const postClassesEnrollEnrollmentCodeHandler = defineHandler({
  param: v.object({ enrollmentCode: v.string() }),
  response: ClassDetailsSchema,
})

export const getClassesClassHandler = defineHandler({
  param: v.object({ class: v.string() }),
  response: ClassDetailsSchema,
})

export const putClassesClassHandler = defineHandler({
  param: v.object({ class: v.string() }),
  json: ClassUpdateSchema,
  response: ClassDetailsSchema,
})

export const postClassesClassActivateHandler = defineHandler({
  param: v.object({ class: v.string() }),
  response: ClassDetailsSchema,
})

export const postClassesClassArchiveHandler = defineHandler({
  param: v.object({ class: v.string() }),
  response: ClassDetailsSchema,
})

export const deleteClassesClassArchiveHandler = defineHandler({
  param: v.object({ class: v.string() }),
  response: ClassDetailsSchema,
})

export const getClassesClassAssignmentsHandler = defineHandler({
  param: v.object({ class: v.string() }),
  response: v.array(AssignmentSchema),
})

export const postClassesClassAssignmentsHandler = defineHandler({
  param: v.object({ class: v.string() }),
  json: AssignmentCreationSchema,
  response: AssignmentSchema,
})

export const postClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
  response: AssignmentSchema,
})

export const deleteClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
  response: AssignmentSchema,
})

export const postClassesClassAssignmentsAssignmentCopyHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
  json: AssignmentCopySchema,
  response: AssignmentSchema,
})

export const getClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
  response: v.array(AssignmentSubmissionSchema),
})

export const putClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
  json: AssignmentSubmissionUpdateSchema,
  response: AssignmentSubmissionSchema,
})

export const getClassesClassAssignmentsAssignmentSubmissionsCsvHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsExcelHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
  response: AssignmentSubmissionSchema,
})

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
  json: AssignmentSubmissionUpdateSchema,
  response: AssignmentSubmissionSchema,
})

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    response: v.array(AssignmentSubmissionCommentSchema),
  })

export const postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    json: AssignmentSubmissionCommentCreationSchema,
    response: AssignmentSubmissionCommentSchema,
  })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: v.object({
      class: v.string(),
      assignment: v.string(),
      submission: v.string(),
      comment: v.string(),
    }),
    json: AssignmentSubmissionCommentCreationSchema,
    response: AssignmentSubmissionCommentSchema,
  })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: v.object({
      class: v.string(),
      assignment: v.string(),
      submission: v.string(),
      comment: v.string(),
    }),
  })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler =
  defineHandler({
    param: v.object({ class: v.string(), assignment: v.string(), submission: v.string() }),
    response: v.array(AssignmentSubmissionHistorySchema),
  })

export const getClassesClassStudentsUserSubmissionsHandler = defineHandler({
  param: v.object({ class: v.string(), user: v.string() }),
  response: v.array(AssignmentSubmissionSchema),
})

export const putClassesClassUsersUserHandler = defineHandler({
  param: v.object({ class: v.string(), user: v.string() }),
})

export const deleteClassesClassUsersUserHandler = defineHandler({
  param: v.object({ class: v.string(), user: v.string() }),
})

export const getCollectionsHandler = defineHandler({
  query: v.object({
    parent: v.optional(v.string(), 'root'),
    sort: v.optional(v.picklist(['creationDate', 'title'])),
    direction: v.optional(v.picklist(['asc', 'desc'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    next: v.optional(v.string()),
    previous: v.optional(v.string()),
  }),
  response: v.array(CollectionSchema),
})

export const postCollectionsHandler = defineHandler({
  json: CollectionCreationSchema,
  response: CollectionSchema,
})

export const getCollectionsCollectionHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: CollectionSchema,
})

export const putCollectionsCollectionHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  json: CollectionModificationSchema,
  response: CollectionSchema,
})

export const deleteCollectionsCollectionHandler = defineHandler({
  param: v.object({ collection: v.string() }),
})

export const getCollectionsCollectionScoresHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  query: v.object({
    sharingKey: v.optional(v.string()),
    sort: v.optional(v.picklist(['creationDate', 'modificationDate', 'title'])),
    direction: v.optional(v.picklist(['asc', 'desc'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    next: v.optional(v.string()),
    previous: v.optional(v.string()),
  }),
  response: v.array(ScoreDetailsSchema),
})

export const putCollectionsCollectionScoresScoreHandler = defineHandler({
  param: v.object({ collection: v.string(), score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: ScoreDetailsSchema,
})

export const deleteCollectionsCollectionScoresScoreHandler = defineHandler({
  param: v.object({ collection: v.string(), score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
})

export const postCollectionsCollectionUntrashHandler = defineHandler({
  param: v.object({ collection: v.string() }),
})

export const getGroupsGroupHandler = defineHandler({
  param: v.object({ group: v.string() }),
  response: GroupDetailsSchema,
})

export const getGroupsGroupScoresHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(v.object({ parent: v.string() })),
  response: v.array(ScoreDetailsSchema),
})

export const getGroupsGroupUsersHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(
    v.object({ source: v.picklist(['googleClassroom', 'microsoftGraph', 'clever']) }),
  ),
  response: v.array(UserPublicSchema),
})

export const getMeHandler = defineHandler({
  query: v.object({
    onlyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: UserDetailsSchema,
})

export const getOrganizationsInvitationsHandler = defineHandler({
  query: v.object({
    role: v.optional(v.picklist(['user', 'teacher', 'admin'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    next: v.optional(v.string()),
    previous: v.optional(v.string()),
  }),
  response: v.array(OrganizationInvitationSchema),
})

export const postOrganizationsInvitationsHandler = defineHandler({
  json: OrganizationInvitationCreationSchema,
  response: OrganizationInvitationSchema,
})

export const deleteOrganizationsInvitationsInvitationHandler = defineHandler({
  param: v.object({ invitation: v.string() }),
})

export const getOrganizationsLtiCredentialsHandler = defineHandler({
  response: v.array(LtiCredentialsSchema),
})

export const postOrganizationsLtiCredentialsHandler = defineHandler({
  json: LtiCredentialsCreationSchema,
  response: LtiCredentialsSchema,
})

export const deleteOrganizationsLtiCredentialsCredentialsHandler = defineHandler({
  param: v.object({ credentials: v.string() }),
})

export const getOrganizationsUsersHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.string()),
    direction: v.optional(v.picklist(['asc', 'desc'])),
    next: v.optional(v.string()),
    previous: v.optional(v.string()),
    role: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['user', 'teacher', 'admin'])),
      ),
    ),
    q: v.optional(v.string()),
    group: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    noActiveLicense: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    licenseExpirationDate: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    onlyIds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: v.array(UserDetailsAdminSchema),
})

export const postOrganizationsUsersHandler = defineHandler({
  json: UserCreationSchema,
  response: UserDetailsAdminSchema,
})

export const getOrganizationsUsersCountHandler = defineHandler({
  query: v.partial(
    v.object({
      role: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['user', 'teacher', 'admin'])),
      ),
      q: v.string(),
      group: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      noActiveLicense: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(v.number(), v.integer()),
})

export const putOrganizationsUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  json: UserAdminUpdateSchema,
  response: UserDetailsAdminSchema,
})

export const deleteOrganizationsUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      convertToIndividual: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postScoresHandler = defineHandler({
  json: ScoreCreationSchema,
  response: ScoreDetailsSchema,
})

export const getScoresScoreHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: ScoreDetailsSchema,
})

export const putScoresScoreHandler = defineHandler({
  param: v.object({ score: v.string() }),
  json: ScoreModificationSchema,
  response: ScoreDetailsSchema,
})

export const deleteScoresScoreHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.object({
    now: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getScoresScoreCollaboratorsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: v.array(ResourceCollaboratorSchema),
})

export const postScoresScoreCollaboratorsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  json: ResourceCollaboratorCreationSchema,
  response: ResourceCollaboratorSchema,
})

export const getScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: v.object({ score: v.string(), collaborator: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: ResourceCollaboratorSchema,
})

export const deleteScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: v.object({ score: v.string(), collaborator: v.string() }),
})

export const getScoresScoreCommentsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(
    v.object({
      sharingKey: v.string(),
      type: v.picklist(['document', 'inline']),
      sort: v.literal('date'),
      direction: v.picklist(['asc', 'desc']),
    }),
  ),
  response: v.array(ScoreCommentSchema),
})

export const postScoresScoreCommentsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  json: ScoreCommentCreationSchema,
  response: ScoreCommentSchema,
})

export const putScoresScoreCommentsCommentHandler = defineHandler({
  param: v.object({ score: v.string(), comment: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  json: ScoreCommentUpdateSchema,
  response: ScoreCommentSchema,
})

export const deleteScoresScoreCommentsCommentHandler = defineHandler({
  param: v.object({ score: v.string(), comment: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
})

export const putScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: v.object({ score: v.string(), comment: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
})

export const deleteScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: v.object({ score: v.string(), comment: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
})

export const postScoresScoreForkHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  json: ScoreForkSchema,
  response: ScoreDetailsSchema,
})

export const getScoresScoreRevisionsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: v.array(ScoreRevisionSchema),
})

export const postScoresScoreRevisionsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  json: ScoreRevisionCreationSchema,
  response: ScoreRevisionSchema,
})

export const getScoresScoreRevisionsRevisionHandler = defineHandler({
  param: v.object({ score: v.string(), revision: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: ScoreRevisionSchema,
})

export const getScoresScoreRevisionsRevisionFormatHandler = defineHandler({
  param: v.object({
    score: v.string(),
    revision: v.string(),
    format: v.picklist([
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
  query: v.partial(
    v.object({
      sharingKey: v.string(),
      parts: v.string(),
      onlyCached: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      url: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.file(),
})

export const getScoresScoreSubmissionsHandler = defineHandler({
  param: v.object({ score: v.string() }),
  response: v.array(AssignmentSubmissionSchema),
})

export const getScoresScoreTracksHandler = defineHandler({
  param: v.object({ score: v.string() }),
  query: v.partial(
    v.object({
      sharingKey: v.string(),
      assignment: v.string(),
      listAutoTrack: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ScoreTrackSchema),
})

export const postScoresScoreTracksHandler = defineHandler({
  param: v.object({ score: v.string() }),
  json: ScoreTrackCreationSchema,
  response: ScoreTrackSchema,
})

export const getScoresScoreTracksTrackHandler = defineHandler({
  param: v.object({ score: v.string(), track: v.string() }),
  query: v.partial(v.object({ sharingKey: v.string() })),
  response: ScoreTrackSchema,
})

export const putScoresScoreTracksTrackHandler = defineHandler({
  param: v.object({ score: v.string(), track: v.string() }),
  json: ScoreTrackUpdateSchema,
  response: ScoreTrackSchema,
})

export const deleteScoresScoreTracksTrackHandler = defineHandler({
  param: v.object({ score: v.string(), track: v.string() }),
})

export const postScoresScoreUntrashHandler = defineHandler({
  param: v.object({ score: v.string() }),
})

export const getUsersUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
  response: UserPublicSchema,
})

export const getUsersUserLikesHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ScoreDetailsSchema),
})

export const getUsersUserScoresHandler = defineHandler({
  param: v.object({ user: v.string() }),
  query: v.partial(v.object({ parent: v.string() })),
  response: v.array(ScoreDetailsSchema),
})
