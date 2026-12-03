import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MediaScoreSharingModeSchema = z
  .enum(['read', 'write', 'copy', 'performance'])
  .default('read')
  .meta({ description: 'The sharing mode of the score for classes post and assignments' })

export type MediaScoreSharingMode = z.infer<typeof MediaScoreSharingModeSchema>

export const MediaAttachmentSchema = z
  .object({
    authorName: z
      .string()
      .meta({ description: 'The resolved author name of the attachment' })
      .exactOptional(),
    authorUrl: z
      .string()
      .meta({ description: 'The resolved author url of the attachment' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The resolved description of the attachment' })
      .exactOptional(),
    googleDriveFileId: z
      .string()
      .meta({ description: 'The ID of the Google Drive File' })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
      })
      .exactOptional(),
    htmlHeight: z
      .string()
      .meta({ description: 'If the `html` is available, the height of the widget' })
      .exactOptional(),
    htmlWidth: z
      .string()
      .meta({ description: 'If the `html` is available, the width of the widget' })
      .exactOptional(),
    iconUrl: z.string().meta({ description: 'The URL of the icon' }).exactOptional(),
    lockScoreTemplate: z
      .boolean()
      .meta({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'The mine type of the file' }).exactOptional(),
    revision: z
      .string()
      .meta({ description: 'An unique revision identifier of a score' })
      .exactOptional(),
    score: z.string().meta({ description: 'An unique Flat score identifier' }).exactOptional(),
    sharingMode: MediaScoreSharingModeSchema.exactOptional(),
    thumbnailHeight: z
      .int()
      .meta({ description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n' })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({
        description:
          'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
      })
      .exactOptional(),
    thumbnailWidth: z
      .int()
      .meta({ description: 'If the `thumbnailUrl` is available, the width of the thumbnail\n' })
      .exactOptional(),
    title: z.string().meta({ description: 'The resolved title of the attachment' }).exactOptional(),
    track: z.string().meta({ description: 'A unique track identifier' }).exactOptional(),
    type: z
      .enum(['rich', 'photo', 'video', 'link', 'flat', 'googleDrive', 'worksheet', 'performance'])
      .meta({
        description:
          'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The url of the attachment' }).exactOptional(),
    worksheet: z.string().meta({ description: 'An unique worksheet identifier' }).exactOptional(),
  })
  .meta({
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
  })

export type MediaAttachment = z.infer<typeof MediaAttachmentSchema>

export const GoogleClassroomCourseworkSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to this coursework in the Classroom web UI' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifier of the coursework assigned by Classroom' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the coursework' }).exactOptional(),
    topicId: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the topic where the assignment is created' })
      .exactOptional(),
  })
  .meta({
    description: 'A coursework on Google Classroom',
    examples: [
      {
        alternateLink: 'http://classroom.google.com/c/music-theory/a/first-assignment/detail',
        id: '1235665432',
        state: 'draft',
      },
    ],
  })

export type GoogleClassroomCoursework = z.infer<typeof GoogleClassroomCourseworkSchema>

export const MicrosoftGraphAssignmentSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to this assignement in the Microsoft Teams web UI' })
      .exactOptional(),
    categories: z
      .array(z.string().meta({ description: 'A Microsoft Teams assignment category ID' }))
      .meta({ description: 'List of categories where this assignment is published under' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifier of the assignement assigned by Microsoft Teams' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the assignment' }).exactOptional(),
  })
  .meta({
    description: 'A Microsoft Teams asignment',
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        categories: ['0a012acd-6e78-4cd0-89a9-80d296e48f82'],
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'draft',
      },
    ],
  })

export type MicrosoftGraphAssignment = z.infer<typeof MicrosoftGraphAssignmentSchema>

export const GoogleClassroomSubmissionSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to this coursework in the Classroom web UI' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifier of the coursework submission assigned by Classroom' })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: 'State of the submission on Google Classroom' })
      .exactOptional(),
  })
  .meta({
    description: 'A coursework submission on Google Classroom',
    examples: [
      {
        alternateLink:
          'http://classroom.google.com/c/music-theory/a/first-assignment/submissions/student/my-submission',
        id: 'CgsI-00000000000',
        state: 'turned_in',
      },
    ],
  })

export type GoogleClassroomSubmission = z.infer<typeof GoogleClassroomSubmissionSchema>

export const MicrosoftGraphSubmissionSchema = z
  .object({
    alternateLink: z
      .string()
      .meta({ description: 'Absolute link to this submission in the Microsoft Teams web UI' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Identifier of the submission assigned by Microsoft Teams' })
      .exactOptional(),
    state: z.string().meta({ description: 'State of the submission' }).exactOptional(),
  })
  .meta({
    description: 'A Microsoft Teams submission',
    examples: [
      {
        alternateLink: 'https://teams.microsoft.com/l/entity',
        id: '8e460d32-d2d4-46b3-8e1a-9b7677a48fda',
        state: 'returned',
      },
    ],
  })

export type MicrosoftGraphSubmission = z.infer<typeof MicrosoftGraphSubmissionSchema>

export const AssignmentSubmissionStateSchema = z
  .enum(['created', 'turnedIn', 'returned'])
  .meta({ description: 'State of the submission' })

export type AssignmentSubmissionState = z.infer<typeof AssignmentSubmissionStateSchema>

export const AssignmentSubmissionSchema = z
  .object({
    assignment: z
      .string()
      .meta({ description: 'Unique identifier of the assignment' })
      .exactOptional(),
    attachments: z.array(MediaAttachmentSchema).exactOptional(),
    classroom: z
      .string()
      .meta({ description: 'Unique identifier of the classroom where the assignment was posted\n' })
      .exactOptional(),
    creationDate: z
      .string()
      .meta({ description: 'The date when the submission was created' })
      .exactOptional(),
    creator: z
      .string()
      .meta({ description: 'The User identifier of the student who created the submission' })
      .exactOptional(),
    draftGrade: z
      .number()
      .nullable()
      .meta({
        description:
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
      })
      .exactOptional(),
    googleClassroom: GoogleClassroomSubmissionSchema.exactOptional(),
    grade: z
      .number()
      .nullable()
      .meta({ description: 'Optional grade. If unset, no grade was set.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of the submission' }).exactOptional(),
    maxPoints: z
      .number()
      .meta({
        description:
          'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
      })
      .exactOptional(),
    microsoftGraph: MicrosoftGraphSubmissionSchema.exactOptional(),
    returnCreator: z
      .string()
      .meta({
        description: 'The User unique identifier of the teacher who returned the submission\n',
      })
      .exactOptional(),
    returnDate: z
      .string()
      .meta({ description: 'The date when the teacher returned the work' })
      .exactOptional(),
    state: AssignmentSubmissionStateSchema.exactOptional(),
    submissionDate: z
      .string()
      .meta({ description: 'The date when the student submitted his work' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AssignmentSubmission = z.infer<typeof AssignmentSubmissionSchema>

export const AssignmentTypeSchema = z
  .enum(['none', 'newScore', 'scoreTemplate', 'sharedWriting', 'worksheet', 'performance'])
  .meta({ description: 'Type of the assignment' })

export type AssignmentType = z.infer<typeof AssignmentTypeSchema>

export const AssignmentSchema = z
  .object({
    attachments: z.array(MediaAttachmentSchema).exactOptional(),
    canvas: z
      .object({
        alternateLink: z
          .string()
          .meta({ description: 'Link to Canvas assignment' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the course on Canvas assignment' })
          .exactOptional(),
      })
      .meta({ description: 'A Canvas LMS assignment' })
      .exactOptional(),
    classroom: z
      .string()
      .meta({ description: 'The unique identifier of the class where this assignment was posted' })
      .exactOptional(),
    cover: z.string().meta({ description: 'The URL of the cover to display' }).exactOptional(),
    coverFile: z.string().meta({ description: 'The id of the cover to display' }).exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of this assignment' })
      .exactOptional(),
    creator: z
      .string()
      .meta({ description: 'The User unique identifier of the creator of this assignment\n' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description and content of the assignment' })
      .exactOptional(),
    dueDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The due date of this assignment, late submissions will be marked as\npaste due.\n',
      })
      .exactOptional(),
    googleClassroom: GoogleClassroomCourseworkSchema.exactOptional(),
    lti: z
      .object({ id: z.string().meta({ description: 'Resource ID in the LMS' }).exactOptional() })
      .meta({ description: 'An LTI assignment' })
      .exactOptional(),
    maxPoints: z
      .number()
      .meta({ description: 'If set, the grading will be enabled for the assignement\n' })
      .exactOptional(),
    mfc: z
      .object({
        alternateLink: z
          .string()
          .meta({ description: 'Link to MusicFirst Classroom task' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the course on MusicFirst Task' })
          .exactOptional(),
      })
      .meta({ description: 'A MusicFirst Classroom assignment' })
      .exactOptional(),
    microsoftGraph: MicrosoftGraphAssignmentSchema.exactOptional(),
    scheduledDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
      })
      .exactOptional(),
    state: z
      .enum(['draft', 'active', 'archived'])
      .meta({ description: 'State of the assignment' })
      .exactOptional(),
    submissions: z.array(AssignmentSubmissionSchema).exactOptional(),
    title: z.string().meta({ description: 'Title of the assignment' }).exactOptional(),
    type: AssignmentTypeSchema.exactOptional(),
  })
  .meta({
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
  })

export type Assignment = z.infer<typeof AssignmentSchema>

export const AssignmentCopySchema = z
  .object({
    assignment: z
      .string()
      .meta({
        description:
          'An optional destination assignment where the original assignement will be copied. Must be a draft.',
      })
      .exactOptional(),
    classroom: z
      .string()
      .meta({ description: 'The destination classroom where the assignment will be copied' })
      .exactOptional(),
    scheduledDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Assignment copy operation', examples: [{ classroom: '0000000000000000' }] })

export type AssignmentCopy = z.infer<typeof AssignmentCopySchema>

export const ClassAttachmentCreationSchema = z
  .object({
    googleDriveFileId: z
      .string()
      .meta({ description: 'The ID of the Google Drive File' })
      .exactOptional(),
    lockScoreTemplate: z
      .boolean()
      .meta({
        description:
          "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
      })
      .exactOptional(),
    score: z
      .string()
      .meta({
        description:
          'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
      })
      .exactOptional(),
    sharingMode: MediaScoreSharingModeSchema.exactOptional(),
    type: z
      .enum(['flat', 'link', 'googleDrive', 'worksheet'])
      .meta({ description: 'The type of the attachment posted' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the attachment.' }).exactOptional(),
    worksheet: z.string().meta({ description: 'An unique worksheet identifier' }).exactOptional(),
  })
  .meta({
    description:
      'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
    examples: [{ score: '000000000000000001', sharingMode: 'copy', type: 'flat' }],
  })

export type ClassAttachmentCreation = z.infer<typeof ClassAttachmentCreationSchema>

export const AssignmentCreationSchema = z
  .object({
    assignedStudents: z
      .array(z.string())
      .meta({ description: 'Identifiers for the students that have access to the assignment' })
      .exactOptional(),
    assigneeMode: z
      .enum(['everyone', 'selected'])
      .meta({ description: 'Possible modes of assigning assignments' })
      .exactOptional(),
    attachments: z.array(ClassAttachmentCreationSchema).exactOptional(),
    cover: z
      .string()
      .nullable()
      .meta({ description: 'The URL of the cover to display' })
      .exactOptional(),
    coverFile: z
      .string()
      .nullable()
      .meta({ description: 'The id of the cover to display' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description and content of the assignment' })
      .exactOptional(),
    dueDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
      })
      .exactOptional(),
    googleClassroom: z
      .object({
        topicId: z
          .string()
          .nullable()
          .meta({ description: 'Identifier of the topic where the assignment is created' })
          .exactOptional(),
      })
      .meta({ description: 'Google Classroom options for this assignment' })
      .exactOptional(),
    maxPoints: z
      .number()
      .min(0)
      .max(100)
      .nullable()
      .meta({
        description:
          'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
      })
      .exactOptional(),
    microsoftGraph: z
      .object({
        categories: z
          .array(z.string())
          .nullable()
          .meta({ description: 'List of categories this assignment belongs to' })
          .exactOptional(),
      })
      .meta({ description: 'Microsoft Graph options for this assignment' })
      .exactOptional(),
    nbPlaybackAuthorized: z
      .number()
      .nullable()
      .meta({ description: 'The number of playback authorized on the scores of the assignment.' })
      .exactOptional(),
    scheduledDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
      })
      .exactOptional(),
    state: z
      .enum(['draft', 'active'])
      .meta({ description: 'State of the assignment' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the assignment' }).exactOptional(),
    toolset: z
      .string()
      .nullable()
      .meta({ description: 'The id of the associated toolset' })
      .exactOptional(),
    type: AssignmentTypeSchema.exactOptional(),
  })
  .meta({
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
  })

export type AssignmentCreation = z.infer<typeof AssignmentCreationSchema>

export const AssignmentSubmissionCommentSchema = z
  .object({
    comment: z.string().meta({ description: 'The comment text' }).exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the comment was posted' })
      .exactOptional(),
    id: z.string().meta({ description: 'The comment unique identifier' }).exactOptional(),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date of the last comment modification' })
      .exactOptional(),
    submission: z
      .string()
      .meta({ description: 'The submission unique identifier' })
      .exactOptional(),
    unread: z
      .boolean()
      .meta({ description: 'True if the comment is unread by the current user' })
      .exactOptional(),
    user: z.string().meta({ description: 'The author unique identifier' }).exactOptional(),
  })
  .meta({ description: 'Feedback comment added to an assignment submission' })

export type AssignmentSubmissionComment = z.infer<typeof AssignmentSubmissionCommentSchema>

export const AssignmentSubmissionCommentCreationSchema = z
  .object({ comment: z.string().meta({ description: 'The comment text' }) })
  .meta({ description: 'Creation of a assignment submission comment' })

export type AssignmentSubmissionCommentCreation = z.infer<
  typeof AssignmentSubmissionCommentCreationSchema
>

export const AssignmentSubmissionHistorySchema = z
  .object({
    attachment: z
      .object({
        revision: z
          .string()
          .meta({ description: 'The revision identifier that changed' })
          .exactOptional(),
        score: z
          .string()
          .meta({ description: 'The score identifier that changed' })
          .exactOptional(),
      })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the submission was changed' })
      .exactOptional(),
    draftGrade: z
      .number()
      .meta({
        description: 'The numerator of the grade at this time in the submission grade history',
      })
      .exactOptional(),
    grade: z
      .number()
      .meta({
        description: 'The numerator of the grade at this time in the submission grade history',
      })
      .exactOptional(),
    maxPoints: z
      .number()
      .meta({
        description: 'The denominator of the grade at this time in the submission grade history',
      })
      .exactOptional(),
    state: AssignmentSubmissionStateSchema.exactOptional(),
    users: z
      .array(z.string())
      .meta({ description: 'The user(s) unique identifier(s) who made the change' })
      .exactOptional(),
  })
  .meta({ description: 'History item of the submission' })

export type AssignmentSubmissionHistory = z.infer<typeof AssignmentSubmissionHistorySchema>

export const AssignmentSubmissionUpdateSchema = z
  .object({
    attachments: z.array(ClassAttachmentCreationSchema).exactOptional(),
    comments: z
      .object({
        total: z
          .number()
          .meta({ description: 'The total number of comments added to the submission' })
          .exactOptional(),
        unread: z
          .number()
          .meta({ description: 'The number of unread comments for the current user' })
          .exactOptional(),
      })
      .exactOptional(),
    draftGrade: z
      .number()
      .min(0)
      .max(100)
      .nullable()
      .meta({
        description:
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
      })
      .exactOptional(),
    grade: z
      .number()
      .min(0)
      .max(100)
      .nullable()
      .meta({ description: 'Optional grade. If unset, no grade was set.' })
      .exactOptional(),
    return: z
      .boolean()
      .meta({ description: 'If `true`, the submission will be marked as done' })
      .exactOptional(),
    submit: z
      .boolean()
      .meta({ description: 'If `true`, the submission will be marked as done' })
      .exactOptional(),
  })
  .meta({
    description: 'Assignment Submission creation',
    examples: [
      {
        attachments: [
          { score: '58c4955a226ffff257211a8d', title: 'Hello - Student', type: 'flat' },
        ],
        submit: true,
      },
    ],
  })

export type AssignmentSubmissionUpdate = z.infer<typeof AssignmentSubmissionUpdateSchema>

export const ClassCreationSchema = z
  .object({
    name: z.string().max(255).meta({ description: 'The name of the new class' }),
    section: z
      .string()
      .max(255)
      .meta({ description: 'The section of the new class' })
      .exactOptional(),
  })
  .meta({
    description: 'Creation of a classroom',
    examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
  })

export type ClassCreation = z.infer<typeof ClassCreationSchema>

export const ClassStateSchema = z
  .enum(['active', 'inactive', 'archived'])
  .meta({ description: 'The state of a classroom' })

export type ClassState = z.infer<typeof ClassStateSchema>

export const GroupTypeSchema = z
  .enum(['generic', 'classTeachers', 'classStudents'])
  .meta({ description: 'The type of the group' })

export type GroupType = z.infer<typeof GroupTypeSchema>

export const GroupDetailsSchema = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the group was create' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the group' }).exactOptional(),
    name: z.string().meta({ description: 'The displayable name of the group' }).exactOptional(),
    organization: z
      .string()
      .meta({ description: 'The unique identifier of the Organization owning the group' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description: '`true` if the properties and members of this group are in in read-only\n',
      })
      .exactOptional(),
    type: GroupTypeSchema.exactOptional(),
    usersCount: z
      .number()
      .meta({ description: 'The number of students in this group' })
      .exactOptional(),
  })
  .meta({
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
  })

export type GroupDetails = z.infer<typeof GroupDetailsSchema>

export const ClassDetailsSchema = z
  .object({
    assignmentsCount: z
      .number()
      .meta({ description: 'The number of assignments created in the class' })
      .exactOptional(),
    canvas: z
      .object({
        domain: z
          .string()
          .meta({ description: 'Canvas instance domain (e.g. "canvas.instructure.com")' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the course on Canvas' })
          .exactOptional(),
      })
      .meta({ description: 'Meta information provided by Canvs LMS' })
      .exactOptional(),
    clever: z
      .object({
        creationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation date of the section on clever' })
          .exactOptional(),
        id: z.string().meta({ description: 'Clever section unique identifier' }).exactOptional(),
        modificationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last modification date of the section on clever' })
          .exactOptional(),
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
          .meta({ description: 'Normalized subject of the course' })
          .exactOptional(),
        termEndDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End date of the term' })
          .exactOptional(),
        termName: z
          .string()
          .meta({ description: 'Name of the term when this course happens' })
          .exactOptional(),
        termStartDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Beginning date of the term' })
          .exactOptional(),
      })
      .meta({ description: 'Clever.com section-related information' })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the class was create' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'An optionnal description for this class' })
      .exactOptional(),
    enrollmentCode: z
      .string()
      .meta({
        description:
          '[Teachers only] The enrollment code that can be used by the students to join the class\n',
      })
      .exactOptional(),
    googleClassroom: z
      .object({
        alternateLink: z
          .string()
          .meta({ description: 'Absolute link to this course in the Classroom web UI' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The course identifier on Google Classroom' })
          .exactOptional(),
      })
      .meta({ description: 'Google Classroom course-related information' })
      .exactOptional(),
    googleDrive: z
      .object({
        teacherFolderAlternateLink: z
          .string()
          .meta({ description: "[Teachers only] The Drive URL of the teachers' folder\n" })
          .exactOptional(),
        teacherFolderId: z
          .string()
          .meta({
            description: "[Teachers only] The Drive directory identifier of the teachers' folder\n",
          })
          .exactOptional(),
      })
      .meta({ description: 'Google Drive course-related information provided by Google Classroom' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the class' }).exactOptional(),
    issues: z
      .object({
        sync: z
          .array(
            z
              .object({
                email: z
                  .string()
                  .meta({
                    description: 'The email address of the user concerned by this sync issue',
                  })
                  .exactOptional(),
                id: z.string().meta({ description: 'The account user identifier' }).exactOptional(),
                reason: z
                  .enum(['otherOrgnanization', 'personalSubscription'])
                  .meta({ description: 'The reason why the account cannot be synced' })
                  .exactOptional(),
              })
              .meta({ description: 'A sync issue' }),
          )
          .meta({ description: 'Synchronization issues for the class' })
          .exactOptional(),
      })
      .meta({ description: 'Detected issues for this class' })
      .exactOptional(),
    lti: z
      .object({
        contextId: z
          .string()
          .meta({ description: 'Unique context identifier provided' })
          .exactOptional(),
        contextLabel: z.string().meta({ description: 'Context label' }).exactOptional(),
        contextTitle: z.string().meta({ description: 'Context title' }).exactOptional(),
      })
      .meta({ description: 'Meta information provided by the LTI consumer' })
      .exactOptional(),
    mfc: z
      .object({
        alternateLink: z
          .string()
          .meta({ description: 'Link to MusicFirst Classroom class' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier of the course on MusicFirst Classroom' })
          .exactOptional(),
      })
      .meta({ description: 'Meta information provided by Canvs LMS' })
      .exactOptional(),
    microsoftGraph: z
      .object({
        id: z
          .string()
          .meta({ description: 'The course identifier on Microsoft Graph' })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the class' }).exactOptional(),
    organization: z
      .string()
      .meta({ description: 'The unique identifier of the Organization owning this class' })
      .exactOptional(),
    owner: z
      .string()
      .meta({ description: 'The unique identifier of the User owning this class' })
      .exactOptional(),
    section: z.string().meta({ description: 'The section of the class' }).exactOptional(),
    state: ClassStateSchema.exactOptional(),
    studentsGroup: GroupDetailsSchema.exactOptional(),
    teachersGroup: GroupDetailsSchema.exactOptional(),
    theme: z
      .string()
      .meta({ description: 'The theme identifier using in Flat User Interface' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ClassDetails = z.infer<typeof ClassDetailsSchema>

export const ClassRolesSchema = z
  .enum(['teacher', 'student'])
  .meta({ description: "User's Class Role (for Edu users only)" })

export type ClassRoles = z.infer<typeof ClassRolesSchema>

export const ClassUpdateSchema = z
  .object({
    name: z.string().max(255).meta({ description: 'The name of the class' }).exactOptional(),
    section: z.string().max(255).meta({ description: 'The section of the class' }).exactOptional(),
  })
  .meta({
    description: 'Update of a classroom',
    examples: [{ name: 'Music Theory Course', section: 'Music Theory 101' }],
  })

export type ClassUpdate = z.infer<typeof ClassUpdateSchema>

export const ResourceRightsSchema = z
  .object({
    aclAdmin: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
      })
      .exactOptional(),
    aclRead: z
      .boolean()
      .default(false)
      .meta({ description: '`True` if the current user can read the current document\n' })
      .exactOptional(),
    aclWrite: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
      })
      .exactOptional(),
    isCollaborator: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`True` if the current user is a collaborator of the current document (direct or via group).\n',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The rights of the current user on a score or collection',
    examples: [{ aclAdmin: true, aclRead: true, aclWrite: true, isCollaborator: true }],
  })

export type ResourceRights = z.infer<typeof ResourceRightsSchema>

export const GroupSchema = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of the group' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the group' }).exactOptional(),
    name: z.string().meta({ description: 'The display name of the group' }).exactOptional(),
    organization: z
      .string()
      .meta({
        description:
          'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({ description: '`True` if the group is set in read-only\n' })
      .exactOptional(),
    type: z
      .enum(['generic', 'classTeachers', 'classStudents'])
      .meta({
        description:
          'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
      })
      .exactOptional(),
    usersCount: z
      .number()
      .meta({ description: 'The number of users in this group' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Group = z.infer<typeof GroupSchema>

export const UserBasicsSchema = z
  .object({
    firstname: z
      .string()
      .meta({ description: 'Firstname of the user (for education users)' })
      .exactOptional(),
    id: z.string().meta({ description: 'The user unique identifier' }).exactOptional(),
    isFlatTeam: z
      .boolean()
      .meta({ description: "Will be 'true' if user is part of the Flat Team" })
      .exactOptional(),
    isPowerUser: z
      .boolean()
      .meta({ description: "User license status. 'true' if user is an individual Power user" })
      .exactOptional(),
    lastname: z
      .string()
      .meta({ description: 'Lastname of the user (for education users)' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A displayable name for the user (for consumer users)' })
      .exactOptional(),
    picture: z
      .string()
      .nullable()
      .meta({ description: 'The URL of the picture to display' })
      .exactOptional(),
    printableName: z
      .string()
      .meta({
        description:
          'The name that can be directly printed (name, firstname & lastname, or username)',
      })
      .exactOptional(),
    type: z
      .enum(['user', 'guest'])
      .meta({ description: 'The type of user account' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The user name (unique for the organization)' })
      .exactOptional(),
  })
  .meta({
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
  })

export type UserBasics = z.infer<typeof UserBasicsSchema>

export const OrganizationRolesSchema = z
  .enum(['admin', 'billing', 'teacher', 'user'])
  .meta({ description: "User's Organization Role (for Edu users only)" })

export type OrganizationRoles = z.infer<typeof OrganizationRolesSchema>

export const UserPublicSummarySchema = z
  .intersection(
    UserBasicsSchema,
    z.object({
      classRole: ClassRolesSchema.exactOptional(),
      htmlUrl: z
        .string()
        .meta({ description: 'Link to user profile (for Indiv. users only)' })
        .exactOptional(),
      organization: z
        .string()
        .meta({ description: 'Organization ID (for Edu users only)' })
        .exactOptional(),
      organizationRole: OrganizationRolesSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Public User details summary' })

export type UserPublicSummary = z.infer<typeof UserPublicSummarySchema>

export const UserPublicSchema = z
  .intersection(
    UserPublicSummarySchema,
    z.object({
      bio: z.string().meta({ description: "User's biography" }).exactOptional(),
      coverPicture: z
        .string()
        .meta({ description: 'Cover picture (backgroud) for the profile' })
        .exactOptional(),
      followersCount: z
        .int()
        .meta({ description: 'Number of followers the user have' })
        .exactOptional(),
      followingCount: z
        .int()
        .meta({ description: 'Number of people the user follow' })
        .exactOptional(),
      instruments: z
        .array(z.string())
        .meta({
          description:
            'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
        })
        .exactOptional(),
      likedScoresCount: z
        .int()
        .meta({ description: 'Number of the scores liked by the user' })
        .exactOptional(),
      ownedPublicScoresCount: z
        .int()
        .meta({ description: 'Number of public scores the user have' })
        .exactOptional(),
      profileTheme: z
        .string()
        .meta({ description: 'Theme (background) for the profile' })
        .exactOptional(),
      registrationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date the user signed up' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Public User details' })

export type UserPublic = z.infer<typeof UserPublicSchema>

export const ResourceCollaboratorSchema = z
  .intersection(
    ResourceRightsSchema,
    z.object({
      collection: z
        .string()
        .meta({
          description:
            'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
        })
        .exactOptional(),
      group: GroupSchema.exactOptional(),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the permission' })
        .exactOptional(),
      invited: z
        .boolean()
        .meta({ description: 'If this property is `true`, this is still a pending invitation\n' })
        .exactOptional(),
      score: z
        .string()
        .meta({
          description:
            'If this object is a permission of a score, this property will contain the unique identifier of the score',
        })
        .exactOptional(),
      user: UserPublicSchema.exactOptional(),
      userEmail: z
        .string()
        .meta({
          description:
            'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
  })

export type ResourceCollaborator = z.infer<typeof ResourceCollaboratorSchema>

export const CollectionPrivacySchema = z
  .literal('private')
  .meta({
    description:
      'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
  })

export type CollectionPrivacy = z.infer<typeof CollectionPrivacySchema>

export const CollectionTypeSchema = z
  .enum(['root', 'regular', 'sharedWithMe', 'sharedWithGroup', 'trash'])
  .meta({
    description:
      'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
  })

export type CollectionType = z.infer<typeof CollectionTypeSchema>

export const CollectionSchema = z
  .object({
    app: z
      .string()
      .meta({
        description: 'If this directory is dedicated to an app, the unique idenfier of this app',
      })
      .exactOptional(),
    capabilities: z
      .object({
        canAddScores: z
          .boolean()
          .meta({
            description:
              'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
          })
          .exactOptional(),
        canDelete: z
          .boolean()
          .meta({ description: 'Whether the current user can delete the collection\n' })
          .exactOptional(),
        canDeleteScores: z
          .boolean()
          .meta({
            description:
              'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
          })
          .exactOptional(),
        canEdit: z
          .boolean()
          .meta({
            description: 'Whether the current user can modify the metadata for the collection\n',
          })
          .exactOptional(),
        canShare: z
          .boolean()
          .meta({
            description:
              'Whether the current user can modify the sharing settings for the collection\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Capabilities the current user has on this collection. Each capability corresponds to a fine-grained action that a user may take.',
      })
      .exactOptional(),
    collaborators: z
      .array(ResourceCollaboratorSchema)
      .meta({ description: 'The list of the collaborators of the collection' })
      .exactOptional(),
    collections: z
      .array(z.string())
      .meta({
        description:
          'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
      })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the collection was created' })
      .exactOptional(),
    htmlUrl: z
      .url()
      .meta({ description: 'The url where the collection can be viewed in a web browser' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of the collection' }).exactOptional(),
    privacy: CollectionPrivacySchema.exactOptional(),
    rights: ResourceRightsSchema.exactOptional(),
    sharingKey: z
      .string()
      .meta({
        description:
          'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the collection' }).exactOptional(),
    type: CollectionTypeSchema.exactOptional(),
    user: UserPublicSummarySchema.exactOptional(),
  })
  .meta({ description: 'Collection of scores' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionCreationSchema = z
  .object({
    privacy: CollectionPrivacySchema,
    title: z.string().min(1).max(300).meta({ description: 'The title of the collection' }),
  })
  .meta({ examples: [{ privacy: 'private', title: 'Jazz scores' }] })

export type CollectionCreation = z.infer<typeof CollectionCreationSchema>

export const CollectionModificationSchema = z
  .object({
    privacy: CollectionPrivacySchema.exactOptional(),
    title: z
      .string()
      .min(1)
      .max(300)
      .meta({ description: 'The title of the collection' })
      .exactOptional(),
  })
  .meta({ description: 'Edit the collection metadata' })

export type CollectionModification = z.infer<typeof CollectionModificationSchema>

export const FlatErrorResponseSchema = z
  .object({
    code: z.string().meta({ description: 'A corresponding code for this error' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'An unique error identifier generated for the request' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A printable message for this message' })
      .exactOptional(),
    param: z
      .string()
      .meta({ description: 'The related parameter that caused the error' })
      .exactOptional(),
  })
  .meta({
    description: 'An API Error response',
    examples: [{ code: 'CLIENT_ERROR', id: '123456789', message: 'Invalid request' }],
  })

export type FlatErrorResponse = z.infer<typeof FlatErrorResponseSchema>

export const FlatLocalesSchema = z
  .enum([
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
  .default('en')
  .meta({ description: 'The user language' })

export type FlatLocales = z.infer<typeof FlatLocalesSchema>

export const LicenseModeSchema = z
  .enum(['credit', 'site'])
  .meta({ description: 'Mode of the license' })

export type LicenseMode = z.infer<typeof LicenseModeSchema>

export const LicenseSourcesSchema = z
  .enum(['order', 'trial', 'voucher', 'distributor', 'subscription', 'appStore'])
  .default('order')
  .meta({ description: 'Source of the license' })

export type LicenseSources = z.infer<typeof LicenseSourcesSchema>

export const LmsNameSchema = z
  .enum([
    'canvas',
    'moodle',
    'schoology',
    'blackboard',
    'desire2learn',
    'sakai',
    'schoolbox',
    'other',
  ])
  .meta({ description: 'LMS name' })

export type LmsName = z.infer<typeof LmsNameSchema>

export const LtiCredentialsSchema = z
  .object({
    consumerKey: z.string().meta({ description: 'OAuth 1 Consumer Key' }).exactOptional(),
    consumerSecret: z.string().meta({ description: 'OAuth 1 Consumer Secret' }).exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of thse credentials' })
      .exactOptional(),
    creator: z
      .string()
      .meta({ description: 'Unique identifier of the user who created these credentials' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of this couple of credentials' })
      .exactOptional(),
    lastUsage: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The last time these credentials were used' })
      .exactOptional(),
    lms: LmsNameSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the couple of credentials' }).exactOptional(),
    organization: z
      .string()
      .meta({
        description: 'The unique identifier of the Organization associated to these credentials',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type LtiCredentials = z.infer<typeof LtiCredentialsSchema>

export const LtiCredentialsCreationSchema = z
  .object({
    lms: LmsNameSchema,
    name: z.string().max(300).meta({ description: 'Name of the couple of credentials' }),
  })
  .meta({
    description: 'Creation of a couple of LTI 1.x OAuth credentials',
    examples: [{ lms: 'canvas', name: 'My couple of credentials for Canvas' }],
  })

export type LtiCredentialsCreation = z.infer<typeof LtiCredentialsCreationSchema>

export const OrganizationInvitationSchema = z
  .object({
    customCode: z
      .string()
      .meta({ description: 'Enrollment code to use when joining this organization' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address this invitation was sent to' })
      .exactOptional(),
    id: z.string().meta({ description: 'The invitation unique identifier' }).exactOptional(),
    invitedBy: z
      .string()
      .meta({ description: 'The unique identifier of the User who created this invitation' })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'The unique identifier of the Organization owning this class' })
      .exactOptional(),
    organizationRole: OrganizationRolesSchema.exactOptional(),
    usedBy: z
      .string()
      .meta({ description: 'The unique identifier of the User who used this invitation' })
      .exactOptional(),
  })
  .meta({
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
  })

export type OrganizationInvitation = z.infer<typeof OrganizationInvitationSchema>

export const OrganizationInvitationCreationSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address you want to send the invitation to' })
      .exactOptional(),
    organizationRole: OrganizationRolesSchema.exactOptional(),
  })
  .meta({
    description: 'The parameters to create an organization invitation',
    examples: [{ email: 'edu@flat.io', organizationRole: 'teacher' }],
  })

export type OrganizationInvitationCreation = z.infer<typeof OrganizationInvitationCreationSchema>

export const ResourceCollaboratorCreationSchema = z
  .object({
    aclAdmin: z
      .boolean()
      .default(false)
      .meta({
        description:
          '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
      })
      .exactOptional(),
    aclRead: z
      .boolean()
      .default(true)
      .meta({
        description:
          '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
      })
      .exactOptional(),
    aclWrite: z
      .boolean()
      .default(false)
      .meta({ description: '`True` if the related user can modify the score.\n' })
      .exactOptional(),
    group: z
      .string()
      .meta({ description: 'The unique identifier of a Flat group' })
      .exactOptional(),
    user: z.string().meta({ description: 'The unique identifier of a Flat user' }).exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Fill this field to invite an individual user by email.\n' })
      .exactOptional(),
    userToken: z
      .string()
      .meta({ description: 'Token received in an invitation to join the score.\n' })
      .exactOptional(),
  })
  .meta({
    description: 'Add a collaborator to a resource.',
    examples: [{ aclAdmin: false, aclRead: true, aclWrite: true, userEmail: 'jdoe@flat.io' }],
  })

export type ResourceCollaboratorCreation = z.infer<typeof ResourceCollaboratorCreationSchema>

export const ScoreCommentContextSchema = z
  .object({
    measureUuids: z.array(z.string()).meta({ description: 'The list of measure UUIds' }),
    partUuid: z.string().meta({ description: 'The unique identifier (UUID) of the score part' }),
    staffIdx: z
      .number()
      .meta({ description: '(Deprecated, use `staffUuid`) The identififer of the staff' })
      .exactOptional(),
    staffUuid: z
      .string()
      .meta({ description: 'The unique identififer (UUID) of the staff' })
      .exactOptional(),
    startDpq: z.number(),
    startTimePos: z.number(),
    stopDpq: z.number(),
    stopTimePos: z.number(),
  })
  .meta({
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
  })

export type ScoreCommentContext = z.infer<typeof ScoreCommentContextSchema>

export const ScoreCommentSchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
      })
      .exactOptional(),
    context: ScoreCommentContextSchema.exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the comment was posted' })
      .exactOptional(),
    id: z.string().meta({ description: 'The comment unique identifier' }).exactOptional(),
    mentions: z
      .array(z.string())
      .meta({ description: 'The list of user identifier mentioned on the score' })
      .exactOptional(),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date of the last comment modification' })
      .exactOptional(),
    rawComment: z
      .string()
      .meta({
        description:
          'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
      })
      .exactOptional(),
    replyTo: z
      .string()
      .meta({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      })
      .exactOptional(),
    resolved: z
      .boolean()
      .meta({
        description:
          'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
      })
      .exactOptional(),
    resolvedBy: z
      .string()
      .meta({
        description:
          'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'The unique identifier of revision the comment was posted' })
      .exactOptional(),
    score: z
      .string()
      .meta({ description: 'The unique identifier of the score where the comment was posted' })
      .exactOptional(),
    spam: z
      .boolean()
      .meta({
        description:
          '`true  if the message has been detected as spam and hidden from other users\n',
      })
      .exactOptional(),
    type: z
      .enum(['document', 'inline'])
      .meta({ description: 'The type of the comment' })
      .exactOptional(),
    user: z.string().meta({ description: 'The author unique identifier' }).exactOptional(),
  })
  .meta({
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
  })

export type ScoreComment = z.infer<typeof ScoreCommentSchema>

export const ScoreCommentCreationSchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      }),
    context: ScoreCommentContextSchema.exactOptional(),
    mentions: z
      .array(z.string())
      .meta({ description: 'The list of user identifiers mentioned in this comment' })
      .exactOptional(),
    rawComment: z
      .string()
      .meta({
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      })
      .exactOptional(),
    replyTo: z
      .string()
      .meta({
        description:
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ScoreCommentCreation = z.infer<typeof ScoreCommentCreationSchema>

export const ScoreCommentUpdateSchema = z
  .object({
    comment: z
      .string()
      .min(1)
      .max(10000)
      .meta({
        description:
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      })
      .exactOptional(),
    context: ScoreCommentContextSchema.exactOptional(),
    rawComment: z
      .string()
      .min(1)
      .max(10000)
      .meta({
        description:
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({
        description:
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ScoreCommentUpdate = z.infer<typeof ScoreCommentUpdateSchema>

export const ScoreCommentsCountsSchema = z
  .object({
    monthly: z
      .number()
      .meta({ description: 'The monthly unique number of comments added to the score' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'The total number of comments added to the score' })
      .exactOptional(),
    unique: z
      .number()
      .meta({ description: 'The unique (1/user) number of comments added to the score' })
      .exactOptional(),
    weekly: z
      .number()
      .meta({ description: 'The weekly unique number of comments added to the score' })
      .exactOptional(),
  })
  .meta({
    description:
      "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
    examples: [{ monthly: 30, total: 42, unique: 35, weekly: 10 }],
  })

export type ScoreCommentsCounts = z.infer<typeof ScoreCommentsCountsSchema>

export const ScorePrivacySchema = z
  .enum(['public', 'private', 'organizationPublic', 'privateLink'])
  .meta({
    description:
      'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
  })

export type ScorePrivacy = z.infer<typeof ScorePrivacySchema>

export const ScoreSourceSchema = z
  .object({
    googleDrive: z
      .string()
      .meta({
        description:
          'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ googleDrive: '0B-0000000000000001' }] })

export type ScoreSource = z.infer<typeof ScoreSourceSchema>

export const ScoreCreationSchema = z
  .object({
    collection: z
      .string()
      .meta({
        description:
          'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        examples: ['<score-partwise version="3.0"></score-partwise>'],
      })
      .exactOptional(),
    dataEncoding: z
      .literal('base64')
      .meta({
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({ description: 'If this is an imported file, its filename' })
      .exactOptional(),
    googleDriveFolder: z
      .string()
      .meta({
        description:
          'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
      })
      .exactOptional(),
    privacy: ScorePrivacySchema,
    source: ScoreSourceSchema.exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A new created score',
    examples: [
      {
        data: '<score-partwise version="3.0"></score-partwise>',
        googleDriveFolder: '0B-0000000000000000',
        privacy: 'private',
        title: 'My new score',
      },
    ],
  })

export type ScoreCreation = z.infer<typeof ScoreCreationSchema>

export const ScoreCreationTypeSchema = z
  .enum(['original', 'arrangement', 'other'])
  .meta({ description: 'The type of creation (an orginal, an arrangement)' })

export type ScoreCreationType = z.infer<typeof ScoreCreationTypeSchema>

export const ScoreSummarySchema = z
  .object({
    htmlUrl: z
      .url()
      .meta({ description: 'The url where the score can be viewed in a web browser' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the score' }).exactOptional(),
    privacy: ScorePrivacySchema.exactOptional(),
    sharingKey: z
      .string()
      .meta({
        description:
          'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the score' }).exactOptional(),
    user: UserPublicSummarySchema.exactOptional(),
  })
  .meta({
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
  })

export type ScoreSummary = z.infer<typeof ScoreSummarySchema>

export const ScoreLicenseSchema = z
  .enum([
    'copyright',
    'cc0',
    'cc-by',
    'cc-by-sa',
    'cc-by-nd',
    'cc-by-nc',
    'cc-by-nc-sa',
    'cc-by-nc-nd',
  ])
  .meta({
    description:
      'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
  })

export type ScoreLicense = z.infer<typeof ScoreLicenseSchema>

export const ScoreLikesCountsSchema = z
  .object({
    monthly: z
      .number()
      .meta({ description: 'The number of new likes during the last month' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'The total number of likes of the score' })
      .exactOptional(),
    weekly: z
      .number()
      .meta({ description: 'The number of new likes during the last week' })
      .exactOptional(),
  })
  .meta({
    description:
      'A computed version of the weekly, monthly and total of number of likes\nfor a score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  })

export type ScoreLikesCounts = z.infer<typeof ScoreLikesCountsSchema>

export const ScorePlaysCountsSchema = z
  .object({
    monthly: z
      .number()
      .meta({ description: 'The monthly number of plays of the score' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'The total number of plays of the score' })
      .exactOptional(),
    weekly: z
      .number()
      .meta({ description: 'The weekly number of plays of the score' })
      .exactOptional(),
  })
  .meta({
    description:
      'A computed version of the total, weekly, and monthly number of plays of\nthe score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  })

export type ScorePlaysCounts = z.infer<typeof ScorePlaysCountsSchema>

export const ScoreViewsCountsSchema = z
  .object({
    monthly: z
      .number()
      .meta({ description: 'The monthly number of views of the score' })
      .exactOptional(),
    total: z
      .number()
      .meta({ description: 'The total number of views of the score' })
      .exactOptional(),
    weekly: z
      .number()
      .meta({ description: 'The weekly number of views of the score' })
      .exactOptional(),
  })
  .meta({
    description:
      'A computed version of the total, weekly, and monthly number of views of\nthe score\n',
    examples: [{ monthly: 30, total: 42, weekly: 10 }],
  })

export type ScoreViewsCounts = z.infer<typeof ScoreViewsCountsSchema>

export const ScoreDetailsSchema = z
  .intersection(
    ScoreSummarySchema,
    z.object({
      arranger: z.string().meta({ description: 'Arranger of the score' }).exactOptional(),
      collaborators: z
        .array(ResourceCollaboratorSchema)
        .meta({ description: 'The list of the collaborators of the score' })
        .exactOptional(),
      collections: z
        .array(z.string())
        .meta({
          description:
            'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
        })
        .exactOptional(),
      comments: ScoreCommentsCountsSchema.exactOptional(),
      composer: z.string().meta({ description: 'Composer of the score' }).exactOptional(),
      creationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date when the score was created' })
        .exactOptional(),
      creationType: ScoreCreationTypeSchema.exactOptional(),
      description: z.string().meta({ description: 'Description of the creation' }).exactOptional(),
      durationTime: z
        .number()
        .meta({ description: 'In seconds, an approximative duration of the score' })
        .exactOptional(),
      googleDriveFileId: z
        .string()
        .meta({
          description:
            'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
        })
        .exactOptional(),
      instruments: z
        .array(z.string())
        .meta({
          description:
            "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
        })
        .exactOptional(),
      license: ScoreLicenseSchema.exactOptional(),
      licenseText: z
        .string()
        .meta({ description: 'Additional license text written on the exported/printed score' })
        .exactOptional(),
      likes: ScoreLikesCountsSchema.exactOptional(),
      lyricist: z.string().meta({ description: 'Lyricist of the score' }).exactOptional(),
      mainTempoQpm: z
        .number()
        .meta({ description: 'The main tempo of the score (in QPM)' })
        .exactOptional(),
      modificationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date of the last revision of the score' })
        .exactOptional(),
      numberMeasures: z
        .int()
        .meta({ description: 'The number of measures in the score' })
        .exactOptional(),
      organization: z
        .string()
        .meta({
          description:
            'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
        })
        .exactOptional(),
      parentScore: z
        .string()
        .meta({
          description: 'If the score has been forked, the unique identifier of the parent score.\n',
        })
        .exactOptional(),
      plays: ScorePlaysCountsSchema.exactOptional(),
      publicationDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date when the score was published on Flat' })
        .exactOptional(),
      rights: ResourceRightsSchema.exactOptional(),
      samples: z
        .array(z.string())
        .meta({
          description:
            'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
        })
        .exactOptional(),
      subtitle: z.string().meta({ description: 'Subtitle of the score' }).exactOptional(),
      tags: z
        .array(z.string().regex(/^[a-zA-Z0-9]{1,30}$/))
        .meta({ description: 'Tags describing the score' })
        .exactOptional(),
      views: ScoreViewsCountsSchema.exactOptional(),
    }),
  )
  .meta({ description: 'The score and all its details' })

export type ScoreDetails = z.infer<typeof ScoreDetailsSchema>

export const ScoreForkSchema = z
  .object({
    collection: z
      .string()
      .default('root')
      .meta({
        description:
          'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options to fork the score' })

export type ScoreFork = z.infer<typeof ScoreForkSchema>

export const ScoreModificationSchema = z
  .object({
    arranger: z.string().meta({ description: 'The arranger of the score' }).exactOptional(),
    composer: z.string().meta({ description: 'The composer of the score' }).exactOptional(),
    creationType: ScoreCreationTypeSchema.exactOptional(),
    description: z
      .string()
      .max(2000)
      .meta({ description: 'Description of the creation' })
      .exactOptional(),
    license: ScoreLicenseSchema.exactOptional(),
    licenseText: z
      .string()
      .meta({ description: 'The rights info written on the score' })
      .exactOptional(),
    lyricist: z.string().meta({ description: 'The lyricist of the score' }).exactOptional(),
    privacy: ScorePrivacySchema.exactOptional(),
    sharingKey: z
      .string()
      .regex(/^[a-f0-9]{128}$/)
      .meta({
        description:
          'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
      })
      .exactOptional(),
    subtitle: z.string().meta({ description: 'The subtitle of the score' }).exactOptional(),
    tags: z.array(z.string()).meta({ description: 'Tags describing the score' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the score' }).exactOptional(),
  })
  .meta({ description: 'Edit the score metadata', examples: [{ privacy: 'private' }] })

export type ScoreModification = z.infer<typeof ScoreModificationSchema>

export const ScoreRevisionStatisticsSchema = z
  .object({
    additions: z
      .number()
      .meta({ description: 'The number of additions operations in the last revision' })
      .exactOptional(),
    deletions: z
      .number()
      .meta({ description: 'The number of deletions operations in the last revision' })
      .exactOptional(),
  })
  .meta({
    description: 'The statistics related to the score revision (additions and deletions)\n',
    examples: [{ additions: 24, deletions: 5 }],
  })

export type ScoreRevisionStatistics = z.infer<typeof ScoreRevisionStatisticsSchema>

export const ScoreRevisionSchema = z
  .object({
    autosave: z
      .boolean()
      .meta({
        description:
          'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
      })
      .exactOptional(),
    collaborators: z
      .array(
        z
          .string()
          .meta({
            description:
              'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
          }),
      )
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when this revision was created' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description associated to the revision' })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'The last event (action id) of the revision' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the revision.' }).exactOptional(),
    statistics: ScoreRevisionStatisticsSchema.exactOptional(),
    user: z
      .string()
      .meta({ description: 'The user identifier who created the revision' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ScoreRevision = z.infer<typeof ScoreRevisionSchema>

export const ScoreRevisionCreationSchema = z
  .object({
    autosave: z
      .boolean()
      .meta({ description: 'Must be set to `true` if the revision was created automatically.\n' })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        examples: ['<score-partwise version="3.0"></score-partwise>'],
      }),
    dataEncoding: z
      .literal('base64')
      .meta({
        description:
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description associated to the revision' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ScoreRevisionCreation = z.infer<typeof ScoreRevisionCreationSchema>

export const ScoreTrackStateSchema = z
  .enum(['draft', 'completed', 'deleted'])
  .default('draft')
  .meta({ description: 'State of the track' })

export type ScoreTrackState = z.infer<typeof ScoreTrackStateSchema>

export const ScoreTrackPointSchema = z
  .object({
    measureUuid: z.uuid().meta({ description: 'The measure unique identifier' }).exactOptional(),
    time: z.number().meta({ description: 'The corresponding time in seconds' }),
    type: z
      .enum(['measure', 'end'])
      .meta({
        description:
          'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
      }),
  })
  .meta({
    description: 'A track synchronization point',
    examples: [{ measureUuid: '5132a788-69e6-d0c6-84ec-4bd858658d7c', time: 0, type: 'measure' }],
  })

export type ScoreTrackPoint = z.infer<typeof ScoreTrackPointSchema>

export const ScoreTrackTypeSchema = z
  .enum(['audio', 'soundcloud', 'youtube', 'vimeo'])
  .meta({ description: 'The type of an audio track' })

export type ScoreTrackType = z.infer<typeof ScoreTrackTypeSchema>

export const ScoreTrackSchema = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of the track' })
      .exactOptional(),
    creator: z
      .string()
      .meta({ description: 'The unique identifier of the track creator' })
      .exactOptional(),
    default: z
      .boolean()
      .meta({ description: 'True if the track should be used as default audio source' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the score track' })
      .exactOptional(),
    mediaId: z
      .string()
      .meta({
        description:
          'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
      })
      .exactOptional(),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The modification date of the track' })
      .exactOptional(),
    score: z.string().meta({ description: 'The unique identifier of the score' }).exactOptional(),
    state: ScoreTrackStateSchema.exactOptional(),
    synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
    title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
    type: ScoreTrackTypeSchema.exactOptional(),
    url: z.string().meta({ description: 'The URL of the track' }).exactOptional(),
  })
  .meta({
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
  })

export type ScoreTrack = z.infer<typeof ScoreTrackSchema>

export const ScoreTrackCreationSchema = z
  .object({
    default: z
      .boolean()
      .meta({ description: 'True if the track should be used as default audio source' })
      .exactOptional(),
    state: ScoreTrackStateSchema.exactOptional(),
    synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
    title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
    url: z.string().meta({ description: 'The URL of the track' }).exactOptional(),
  })
  .meta({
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
  })

export type ScoreTrackCreation = z.infer<typeof ScoreTrackCreationSchema>

export const ScoreTrackUpdateSchema = z
  .object({
    default: z
      .boolean()
      .meta({ description: 'True if the track should be used as default audio source' })
      .exactOptional(),
    state: ScoreTrackStateSchema.exactOptional(),
    synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
    title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
  })
  .meta({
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
  })

export type ScoreTrackUpdate = z.infer<typeof ScoreTrackUpdateSchema>

export const UserAdminUpdateSchema = z
  .object({
    email: z.email().meta({ description: 'Email of the account' }).exactOptional(),
    firstname: z.string().max(60).meta({ description: 'First name of the user' }).exactOptional(),
    lastname: z.string().max(60).meta({ description: 'Last name of the user' }).exactOptional(),
    organizationRole: OrganizationRolesSchema.exactOptional(),
    password: z
      .string()
      .min(6)
      .max(1000)
      .meta({ description: 'Password of the account' })
      .exactOptional(),
    username: z
      .string()
      .regex(/^[A-Za-z0-9\-_.]+$/)
      .min(1)
      .max(30)
      .meta({ description: 'Username of the account' })
      .exactOptional(),
  })
  .meta({ description: 'User update as an organization admin' })

export type UserAdminUpdate = z.infer<typeof UserAdminUpdateSchema>

export const UserCreationSchema = z
  .object({
    email: z.email().meta({ description: 'Email of the new account' }).exactOptional(),
    firstname: z.string().max(60).meta({ description: 'First name of the user' }).exactOptional(),
    lastname: z.string().max(60).meta({ description: 'Last name of the user' }).exactOptional(),
    locale: FlatLocalesSchema.exactOptional(),
    password: z.string().min(6).max(1000).meta({ description: 'Password of the new account' }),
    username: z
      .string()
      .regex(/^[A-Za-z0-9\-_.]+$/)
      .min(1)
      .max(30)
      .meta({ description: 'Username of the new account' }),
  })
  .meta({ description: 'User creation' })

export type UserCreation = z.infer<typeof UserCreationSchema>

export const UserDetailsSchema = z
  .intersection(
    UserPublicSchema,
    z.object({
      coverPictureFile: z
        .string()
        .nullable()
        .meta({ description: 'The ID of the user profile cover picture' })
        .exactOptional(),
      id: z.string().meta({ description: 'Identifier of the user' }).exactOptional(),
      locale: FlatLocalesSchema.exactOptional(),
      pictureFile: z
        .string()
        .nullable()
        .meta({ description: 'The ID of the user profile picture' })
        .exactOptional(),
      privateProfile: z
        .boolean()
        .meta({
          description: 'Tell either this user profile is private or not (individual accounts only)',
        })
        .exactOptional(),
      type: z.enum(['user', 'guest']).meta({ description: 'The type of account' }).exactOptional(),
    }),
  )
  .meta({ description: 'User details' })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const UserDetailsAdminSchema = z
  .intersection(
    UserPublicSummarySchema,
    z.object({
      email: z.email().meta({ description: 'Email of the user' }).exactOptional(),
      lastActivityDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date of the last user activity' })
        .exactOptional(),
      license: z
        .object({
          active: z.boolean().meta({ description: 'ID of the current license' }).exactOptional(),
          expirationDate: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date when the license expires' })
            .exactOptional(),
          id: z.string().meta({ description: 'ID of the current license' }).exactOptional(),
          mode: LicenseModeSchema.exactOptional(),
          source: LicenseSourcesSchema.exactOptional(),
        })
        .meta({ description: 'Current active license of the user' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'User details (view for organization teacher / admin)' })

export type UserDetailsAdmin = z.infer<typeof UserDetailsAdminSchema>

export const AssignmentParamsSchema = z.string()
export const ClassParamsSchema = z.string()
export const CommentParamsSchema = z.string()
export const GroupParamsSchema = z.string()
export const GroupIdsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(50)
export const NextParamsSchema = z.string()
export const NoActiveLicenseParamsSchema = z.stringbool()
export const PostParamsSchema = z.string()
export const PreviousParamsSchema = z.string()
export const RoleParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.enum(['user', 'teacher', 'admin'])),
)
export const SearchInputQueryParamsSchema = z.string()
export const SortDirectionParamsSchema = z.enum(['asc', 'desc'])
export const SubmissionParamsSchema = z.string()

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
  query: z.object({
    state: z.enum(['active', 'inactive', 'archived']).default('active').exactOptional(),
  }),
  response: z.array(ClassDetailsSchema),
})

export const postClassesHandler = defineHandler({
  json: ClassCreationSchema,
  response: ClassDetailsSchema,
})

export const postClassesEnrollEnrollmentCodeHandler = defineHandler({
  param: z.object({ enrollmentCode: z.string() }),
  response: ClassDetailsSchema,
})

export const getClassesClassHandler = defineHandler({
  param: z.object({ class: z.string() }),
  response: ClassDetailsSchema,
})

export const putClassesClassHandler = defineHandler({
  param: z.object({ class: z.string() }),
  json: ClassUpdateSchema,
  response: ClassDetailsSchema,
})

export const postClassesClassActivateHandler = defineHandler({
  param: z.object({ class: z.string() }),
  response: ClassDetailsSchema,
})

export const postClassesClassArchiveHandler = defineHandler({
  param: z.object({ class: z.string() }),
  response: ClassDetailsSchema,
})

export const deleteClassesClassArchiveHandler = defineHandler({
  param: z.object({ class: z.string() }),
  response: ClassDetailsSchema,
})

export const getClassesClassAssignmentsHandler = defineHandler({
  param: z.object({ class: z.string() }),
  response: z.array(AssignmentSchema),
})

export const postClassesClassAssignmentsHandler = defineHandler({
  param: z.object({ class: z.string() }),
  json: AssignmentCreationSchema,
  response: AssignmentSchema,
})

export const postClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
  response: AssignmentSchema,
})

export const deleteClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
  response: AssignmentSchema,
})

export const postClassesClassAssignmentsAssignmentCopyHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
  json: AssignmentCopySchema,
  response: AssignmentSchema,
})

export const getClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
  response: z.array(AssignmentSubmissionSchema),
})

export const putClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
  json: AssignmentSubmissionUpdateSchema,
  response: AssignmentSubmissionSchema,
})

export const getClassesClassAssignmentsAssignmentSubmissionsCsvHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsExcelHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
  response: AssignmentSubmissionSchema,
})

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
  json: AssignmentSubmissionUpdateSchema,
  response: AssignmentSubmissionSchema,
})

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    response: z.array(AssignmentSubmissionCommentSchema),
  })

export const postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    json: AssignmentSubmissionCommentCreationSchema,
    response: AssignmentSubmissionCommentSchema,
  })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: z.object({
      class: z.string(),
      assignment: z.string(),
      submission: z.string(),
      comment: z.string(),
    }),
    json: AssignmentSubmissionCommentCreationSchema,
    response: AssignmentSubmissionCommentSchema,
  })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: z.object({
      class: z.string(),
      assignment: z.string(),
      submission: z.string(),
      comment: z.string(),
    }),
  })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler =
  defineHandler({
    param: z.object({ class: z.string(), assignment: z.string(), submission: z.string() }),
    response: z.array(AssignmentSubmissionHistorySchema),
  })

export const getClassesClassStudentsUserSubmissionsHandler = defineHandler({
  param: z.object({ class: z.string(), user: z.string() }),
  response: z.array(AssignmentSubmissionSchema),
})

export const putClassesClassUsersUserHandler = defineHandler({
  param: z.object({ class: z.string(), user: z.string() }),
})

export const deleteClassesClassUsersUserHandler = defineHandler({
  param: z.object({ class: z.string(), user: z.string() }),
})

export const getCollectionsHandler = defineHandler({
  query: z.object({
    parent: z.string().default('root').exactOptional(),
    sort: z.enum(['creationDate', 'title']).exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  }),
  response: z.array(CollectionSchema),
})

export const postCollectionsHandler = defineHandler({
  json: CollectionCreationSchema,
  response: CollectionSchema,
})

export const getCollectionsCollectionHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: CollectionSchema,
})

export const putCollectionsCollectionHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  json: CollectionModificationSchema,
  response: CollectionSchema,
})

export const deleteCollectionsCollectionHandler = defineHandler({
  param: z.object({ collection: z.string() }),
})

export const getCollectionsCollectionScoresHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  query: z.object({
    sharingKey: z.string().exactOptional(),
    sort: z.enum(['creationDate', 'modificationDate', 'title']).exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  }),
  response: z.array(ScoreDetailsSchema),
})

export const putCollectionsCollectionScoresScoreHandler = defineHandler({
  param: z.object({ collection: z.string(), score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: ScoreDetailsSchema,
})

export const deleteCollectionsCollectionScoresScoreHandler = defineHandler({
  param: z.object({ collection: z.string(), score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
})

export const postCollectionsCollectionUntrashHandler = defineHandler({
  param: z.object({ collection: z.string() }),
})

export const getGroupsGroupHandler = defineHandler({
  param: z.object({ group: z.string() }),
  response: GroupDetailsSchema,
})

export const getGroupsGroupScoresHandler = defineHandler({
  param: z.object({ group: z.string() }),
  query: z.object({ parent: z.string().exactOptional() }),
  response: z.array(ScoreDetailsSchema),
})

export const getGroupsGroupUsersHandler = defineHandler({
  param: z.object({ group: z.string() }),
  query: z.object({
    source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional(),
  }),
  response: z.array(UserPublicSchema),
})

export const getMeHandler = defineHandler({
  query: z.object({ onlyId: z.stringbool().default(false).exactOptional() }),
  response: UserDetailsSchema,
})

export const getOrganizationsInvitationsHandler = defineHandler({
  query: z.object({
    role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(50)
      .exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  }),
  response: z.array(OrganizationInvitationSchema),
})

export const postOrganizationsInvitationsHandler = defineHandler({
  json: OrganizationInvitationCreationSchema,
  response: OrganizationInvitationSchema,
})

export const deleteOrganizationsInvitationsInvitationHandler = defineHandler({
  param: z.object({ invitation: z.string() }),
})

export const getOrganizationsLtiCredentialsHandler = defineHandler({
  response: z.array(LtiCredentialsSchema),
})

export const postOrganizationsLtiCredentialsHandler = defineHandler({
  json: LtiCredentialsCreationSchema,
  response: LtiCredentialsSchema,
})

export const deleteOrganizationsLtiCredentialsCredentialsHandler = defineHandler({
  param: z.object({ credentials: z.string() }),
})

export const getOrganizationsUsersHandler = defineHandler({
  query: z.object({
    sort: z.string().exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
    role: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['user', 'teacher', 'admin'])),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    group: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    noActiveLicense: z.stringbool().exactOptional(),
    licenseExpirationDate: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    onlyIds: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(UserDetailsAdminSchema),
})

export const postOrganizationsUsersHandler = defineHandler({
  json: UserCreationSchema,
  response: UserDetailsAdminSchema,
})

export const getOrganizationsUsersCountHandler = defineHandler({
  query: z.object({
    role: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['user', 'teacher', 'admin'])),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
    group: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    noActiveLicense: z.stringbool().exactOptional(),
  }),
  response: z.int(),
})

export const putOrganizationsUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  json: UserAdminUpdateSchema,
  response: UserDetailsAdminSchema,
})

export const deleteOrganizationsUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ convertToIndividual: z.stringbool().exactOptional() }),
})

export const postScoresHandler = defineHandler({
  json: ScoreCreationSchema,
  response: ScoreDetailsSchema,
})

export const getScoresScoreHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: ScoreDetailsSchema,
})

export const putScoresScoreHandler = defineHandler({
  param: z.object({ score: z.string() }),
  json: ScoreModificationSchema,
  response: ScoreDetailsSchema,
})

export const deleteScoresScoreHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ now: z.stringbool().default(false).exactOptional() }),
})

export const getScoresScoreCollaboratorsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: z.array(ResourceCollaboratorSchema),
})

export const postScoresScoreCollaboratorsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  json: ResourceCollaboratorCreationSchema,
  response: ResourceCollaboratorSchema,
})

export const getScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: z.object({ score: z.string(), collaborator: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: ResourceCollaboratorSchema,
})

export const deleteScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: z.object({ score: z.string(), collaborator: z.string() }),
})

export const getScoresScoreCommentsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({
    sharingKey: z.string().exactOptional(),
    type: z.enum(['document', 'inline']).exactOptional(),
    sort: z.literal('date').exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
  }),
  response: z.array(ScoreCommentSchema),
})

export const postScoresScoreCommentsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  json: ScoreCommentCreationSchema,
  response: ScoreCommentSchema,
})

export const putScoresScoreCommentsCommentHandler = defineHandler({
  param: z.object({ score: z.string(), comment: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  json: ScoreCommentUpdateSchema,
  response: ScoreCommentSchema,
})

export const deleteScoresScoreCommentsCommentHandler = defineHandler({
  param: z.object({ score: z.string(), comment: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
})

export const putScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: z.object({ score: z.string(), comment: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
})

export const deleteScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: z.object({ score: z.string(), comment: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
})

export const postScoresScoreForkHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  json: ScoreForkSchema,
  response: ScoreDetailsSchema,
})

export const getScoresScoreRevisionsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: z.array(ScoreRevisionSchema),
})

export const postScoresScoreRevisionsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  json: ScoreRevisionCreationSchema,
  response: ScoreRevisionSchema,
})

export const getScoresScoreRevisionsRevisionHandler = defineHandler({
  param: z.object({ score: z.string(), revision: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: ScoreRevisionSchema,
})

export const getScoresScoreRevisionsRevisionFormatHandler = defineHandler({
  param: z.object({
    score: z.string(),
    revision: z.string(),
    format: z.enum([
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
  query: z.object({
    sharingKey: z.string().exactOptional(),
    parts: z.string().exactOptional(),
    onlyCached: z.stringbool().exactOptional(),
    url: z.stringbool().exactOptional(),
  }),
  response: z.file(),
})

export const getScoresScoreSubmissionsHandler = defineHandler({
  param: z.object({ score: z.string() }),
  response: z.array(AssignmentSubmissionSchema),
})

export const getScoresScoreTracksHandler = defineHandler({
  param: z.object({ score: z.string() }),
  query: z.object({
    sharingKey: z.string().exactOptional(),
    assignment: z.string().exactOptional(),
    listAutoTrack: z.stringbool().exactOptional(),
  }),
  response: z.array(ScoreTrackSchema),
})

export const postScoresScoreTracksHandler = defineHandler({
  param: z.object({ score: z.string() }),
  json: ScoreTrackCreationSchema,
  response: ScoreTrackSchema,
})

export const getScoresScoreTracksTrackHandler = defineHandler({
  param: z.object({ score: z.string(), track: z.string() }),
  query: z.object({ sharingKey: z.string().exactOptional() }),
  response: ScoreTrackSchema,
})

export const putScoresScoreTracksTrackHandler = defineHandler({
  param: z.object({ score: z.string(), track: z.string() }),
  json: ScoreTrackUpdateSchema,
  response: ScoreTrackSchema,
})

export const deleteScoresScoreTracksTrackHandler = defineHandler({
  param: z.object({ score: z.string(), track: z.string() }),
})

export const postScoresScoreUntrashHandler = defineHandler({
  param: z.object({ score: z.string() }),
})

export const getUsersUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: UserPublicSchema,
})

export const getUsersUserLikesHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ ids: z.stringbool().exactOptional() }),
  response: z.array(ScoreDetailsSchema),
})

export const getUsersUserScoresHandler = defineHandler({
  param: z.object({ user: z.string() }),
  query: z.object({ parent: z.string().exactOptional() }),
  response: z.array(ScoreDetailsSchema),
})
