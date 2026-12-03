import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MediaScoreSharingModeSchema = type(
  "'read' | 'write' | 'copy' | 'performance'",
).describe('The sharing mode of the score for classes post and assignments')

export type MediaScoreSharingMode = typeof MediaScoreSharingModeSchema.infer

export const MediaAttachmentSchema = type({
  'authorName?': type('string').describe('The resolved author name of the attachment'),
  'authorUrl?': type('string').describe('The resolved author url of the attachment'),
  'description?': type('string').describe('The resolved description of the attachment'),
  'googleDriveFileId?': type('string').describe('The ID of the Google Drive File'),
  'html?': type('string').describe(
    'If the attachment type is `rich` or `video`, the HTML code of the\nmedia to display\n',
  ),
  'htmlHeight?': type('string').describe('If the `html` is available, the height of the widget'),
  'htmlWidth?': type('string').describe('If the `html` is available, the width of the widget'),
  'iconUrl?': type('string').describe('The URL of the icon'),
  'lockScoreTemplate?': type('boolean').describe(
    "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
  ),
  'mimeType?': type('string').describe('The mine type of the file'),
  'revision?': type('string').describe('An unique revision identifier of a score'),
  'score?': type('string').describe('An unique Flat score identifier'),
  'sharingMode?': MediaScoreSharingModeSchema,
  'thumbnailHeight?': type('number.integer').describe(
    'If the `thumbnailUrl` is available, the width of the thumbnail\n',
  ),
  'thumbnailUrl?': type('string').describe(
    'If the attachment type is `rich`, `video`, `photo` or `link`, a\ndisplayable thumbnail for this attachment\n',
  ),
  'thumbnailWidth?': type('number.integer').describe(
    'If the `thumbnailUrl` is available, the width of the thumbnail\n',
  ),
  'title?': type('string').describe('The resolved title of the attachment'),
  'track?': type('string').describe('A unique track identifier'),
  'type?': type(
    "'rich' | 'photo' | 'video' | 'link' | 'flat' | 'googleDrive' | 'worksheet' | 'performance'",
  ).describe(
    'The type of the assignment resolved:\n* `rich`, `photo`, `video` are attachment types that are automatically resolved from a `link` attachment.\n* A `flat` attachment is a score document where the unique identifier will be specified in the `score` property. Its sharing mode will be provided in the `sharingMode` property.\n',
  ),
  'url?': type('string').describe('The url of the attachment'),
  'worksheet?': type('string').describe('An unique worksheet identifier'),
}).describe(
  'Media attachment. The API will automatically resolve the details, oEmbed,\nand media available if possible and return them in this object\n',
)

export type MediaAttachment = typeof MediaAttachmentSchema.infer

export const GoogleClassroomCourseworkSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this coursework in the Classroom web UI',
  ),
  'id?': type('string').describe('Identifier of the coursework assigned by Classroom'),
  'state?': type('string').describe('State of the coursework'),
  'topicId?': type('string | null').describe(
    'Identifier of the topic where the assignment is created',
  ),
}).describe('A coursework on Google Classroom')

export type GoogleClassroomCoursework = typeof GoogleClassroomCourseworkSchema.infer

export const MicrosoftGraphAssignmentSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this assignement in the Microsoft Teams web UI',
  ),
  'categories?': type(type('string').describe('A Microsoft Teams assignment category ID'))
    .array()
    .describe('List of categories where this assignment is published under'),
  'id?': type('string').describe('Identifier of the assignement assigned by Microsoft Teams'),
  'state?': type('string').describe('State of the assignment'),
}).describe('A Microsoft Teams asignment')

export type MicrosoftGraphAssignment = typeof MicrosoftGraphAssignmentSchema.infer

export const GoogleClassroomSubmissionSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this coursework in the Classroom web UI',
  ),
  'id?': type('string').describe('Identifier of the coursework submission assigned by Classroom'),
  'state?': type('string').describe('State of the submission on Google Classroom'),
}).describe('A coursework submission on Google Classroom')

export type GoogleClassroomSubmission = typeof GoogleClassroomSubmissionSchema.infer

export const MicrosoftGraphSubmissionSchema = type({
  'alternateLink?': type('string').describe(
    'Absolute link to this submission in the Microsoft Teams web UI',
  ),
  'id?': type('string').describe('Identifier of the submission assigned by Microsoft Teams'),
  'state?': type('string').describe('State of the submission'),
}).describe('A Microsoft Teams submission')

export type MicrosoftGraphSubmission = typeof MicrosoftGraphSubmissionSchema.infer

export const AssignmentSubmissionStateSchema = type("'created' | 'turnedIn' | 'returned'").describe(
  'State of the submission',
)

export type AssignmentSubmissionState = typeof AssignmentSubmissionStateSchema.infer

export const AssignmentSubmissionSchema = type({
  'assignment?': type('string').describe('Unique identifier of the assignment'),
  'attachments?': type(MediaAttachmentSchema).array(),
  'classroom?': type('string').describe(
    'Unique identifier of the classroom where the assignment was posted\n',
  ),
  'creationDate?': type('string').describe('The date when the submission was created'),
  'creator?': type('string').describe(
    'The User identifier of the student who created the submission',
  ),
  'draftGrade?': type('number | null').describe(
    'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
  ),
  'googleClassroom?': GoogleClassroomSubmissionSchema,
  'grade?': type('number | null').describe('Optional grade. If unset, no grade was set.'),
  'id?': type('string').describe('Unique identifier of the submission'),
  'maxPoints?': type('number').describe(
    'Optional max points for the grade. If set, a corresponding `draftGrade` or `grade` will be set.',
  ),
  'microsoftGraph?': MicrosoftGraphSubmissionSchema,
  'returnCreator?': type('string').describe(
    'The User unique identifier of the teacher who returned the submission\n',
  ),
  'returnDate?': type('string').describe('The date when the teacher returned the work'),
  'state?': AssignmentSubmissionStateSchema,
  'submissionDate?': type('string').describe('The date when the student submitted his work'),
}).describe('Assignment Submission')

export type AssignmentSubmission = typeof AssignmentSubmissionSchema.infer

export const AssignmentTypeSchema = type(
  "'none' | 'newScore' | 'scoreTemplate' | 'sharedWriting' | 'worksheet' | 'performance'",
).describe('Type of the assignment')

export type AssignmentType = typeof AssignmentTypeSchema.infer

export const AssignmentSchema = type({
  'attachments?': type(MediaAttachmentSchema).array(),
  'canvas?': type({
    'alternateLink?': type('string').describe('Link to Canvas assignment'),
    'id?': type('string').describe('Unique identifier of the course on Canvas assignment'),
  }).describe('A Canvas LMS assignment'),
  'classroom?': type('string').describe(
    'The unique identifier of the class where this assignment was posted',
  ),
  'cover?': type('string').describe('The URL of the cover to display'),
  'coverFile?': type('string').describe('The id of the cover to display'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of this assignment'),
  'creator?': type('string').describe(
    'The User unique identifier of the creator of this assignment\n',
  ),
  'description?': type('string').describe('Description and content of the assignment'),
  'dueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The due date of this assignment, late submissions will be marked as\npaste due.\n'),
  'googleClassroom?': GoogleClassroomCourseworkSchema,
  'lti?': type({ 'id?': type('string').describe('Resource ID in the LMS') }).describe(
    'An LTI assignment',
  ),
  'maxPoints?': type('number').describe(
    'If set, the grading will be enabled for the assignement\n',
  ),
  'mfc?': type({
    'alternateLink?': type('string').describe('Link to MusicFirst Classroom task'),
    'id?': type('string').describe('Unique identifier of the course on MusicFirst Task'),
  }).describe('A MusicFirst Classroom assignment'),
  'microsoftGraph?': MicrosoftGraphAssignmentSchema,
  'scheduledDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
  ),
  'state?': type("'draft' | 'active' | 'archived'").describe('State of the assignment'),
  'submissions?': type(AssignmentSubmissionSchema).array(),
  'title?': type('string').describe('Title of the assignment'),
  'type?': AssignmentTypeSchema,
}).describe('Assignment details')

export type Assignment = typeof AssignmentSchema.infer

export const AssignmentCopySchema = type({
  'assignment?': type('string').describe(
    'An optional destination assignment where the original assignement will be copied. Must be a draft.',
  ),
  'classroom?': type('string').describe(
    'The destination classroom where the assignment will be copied',
  ),
  'scheduledDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
  ),
}).describe('Assignment copy operation')

export type AssignmentCopy = typeof AssignmentCopySchema.infer

export const ClassAttachmentCreationSchema = type({
  'googleDriveFileId?': type('string').describe('The ID of the Google Drive File'),
  'lockScoreTemplate?': type('boolean').describe(
    "To be used with a score attached in `sharingMode` `copy` (score used as template). If true, students won't be able to change the original notes of the template.",
  ),
  'score?': type('string').describe(
    'A unique Flat score identifier. The user creating the assignment must at least have read access to the document. If the user has admin rights, new group permissions will be automatically added for the\nteachers and students of the class.\n',
  ),
  'sharingMode?': MediaScoreSharingModeSchema,
  'type?': type("'flat' | 'link' | 'googleDrive' | 'worksheet'").describe(
    'The type of the attachment posted',
  ),
  'url?': type('string').describe('The URL of the attachment.'),
  'worksheet?': type('string').describe('An unique worksheet identifier'),
}).describe(
  'Attachment creation for an assignment or stream post.\nThis attachment must contain a `score` or an `url`, all the details of this one will be resolved and returned as `ClassAttachment` once the assignment or stream post is created.\n',
)

export type ClassAttachmentCreation = typeof ClassAttachmentCreationSchema.infer

export const AssignmentCreationSchema = type({
  'assignedStudents?': type('string[]').describe(
    'Identifiers for the students that have access to the assignment',
  ),
  'assigneeMode?': type("'everyone' | 'selected'").describe(
    'Possible modes of assigning assignments',
  ),
  'attachments?': type(ClassAttachmentCreationSchema).array(),
  'cover?': type('string | null').describe('The URL of the cover to display'),
  'coverFile?': type('string | null').describe('The id of the cover to display'),
  'description?': type('string').describe('Description and content of the assignment'),
  'dueDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
    ),
  'googleClassroom?': type({
    'topicId?': type('string | null').describe(
      'Identifier of the topic where the assignment is created',
    ),
  }).describe('Google Classroom options for this assignment'),
  'maxPoints?': type('number >= 0 & number <= 100 | null').describe(
    'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
  ),
  'microsoftGraph?': type({
    'categories?': type('string[] | null').describe(
      'List of categories this assignment belongs to',
    ),
  }).describe('Microsoft Graph options for this assignment'),
  'nbPlaybackAuthorized?': type('number | null').describe(
    'The number of playback authorized on the scores of the assignment.',
  ),
  'scheduledDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
    ),
  'state?': type("'draft' | 'active'").describe('State of the assignment'),
  'title?': type('string').describe('Title of the assignment'),
  'toolset?': type('string | null').describe('The id of the associated toolset'),
  'type?': AssignmentTypeSchema,
}).describe('Assignment creation details')

export type AssignmentCreation = typeof AssignmentCreationSchema.infer

export const AssignmentSubmissionCommentSchema = type({
  'comment?': type('string').describe('The comment text'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the comment was posted'),
  'id?': type('string').describe('The comment unique identifier'),
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of the last comment modification'),
  'submission?': type('string').describe('The submission unique identifier'),
  'unread?': type('boolean').describe('True if the comment is unread by the current user'),
  'user?': type('string').describe('The author unique identifier'),
}).describe('Feedback comment added to an assignment submission')

export type AssignmentSubmissionComment = typeof AssignmentSubmissionCommentSchema.infer

export const AssignmentSubmissionCommentCreationSchema = type({
  comment: type('string').describe('The comment text'),
}).describe('Creation of a assignment submission comment')

export type AssignmentSubmissionCommentCreation =
  typeof AssignmentSubmissionCommentCreationSchema.infer

export const AssignmentSubmissionHistorySchema = type({
  'attachment?': type({
    'revision?': type('string').describe('The revision identifier that changed'),
    'score?': type('string').describe('The score identifier that changed'),
  }),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the submission was changed'),
  'draftGrade?': type('number').describe(
    'The numerator of the grade at this time in the submission grade history',
  ),
  'grade?': type('number').describe(
    'The numerator of the grade at this time in the submission grade history',
  ),
  'maxPoints?': type('number').describe(
    'The denominator of the grade at this time in the submission grade history',
  ),
  'state?': AssignmentSubmissionStateSchema,
  'users?': type('string[]').describe('The user(s) unique identifier(s) who made the change'),
}).describe('History item of the submission')

export type AssignmentSubmissionHistory = typeof AssignmentSubmissionHistorySchema.infer

export const AssignmentSubmissionUpdateSchema = type({
  'attachments?': type(ClassAttachmentCreationSchema).array(),
  'comments?': type({
    'total?': type('number').describe('The total number of comments added to the submission'),
    'unread?': type('number').describe('The number of unread comments for the current user'),
  }),
  'draftGrade?': type('number >= 0 & number <= 100 | null').describe(
    'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
  ),
  'grade?': type('number >= 0 & number <= 100 | null').describe(
    'Optional grade. If unset, no grade was set.',
  ),
  'return?': type('boolean').describe('If `true`, the submission will be marked as done'),
  'submit?': type('boolean').describe('If `true`, the submission will be marked as done'),
}).describe('Assignment Submission creation')

export type AssignmentSubmissionUpdate = typeof AssignmentSubmissionUpdateSchema.infer

export const ClassCreationSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the new class'),
  'section?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The section of the new class'),
}).describe('Creation of a classroom')

export type ClassCreation = typeof ClassCreationSchema.infer

export const ClassStateSchema = type("'active' | 'inactive' | 'archived'").describe(
  'The state of a classroom',
)

export type ClassState = typeof ClassStateSchema.infer

export const GroupTypeSchema = type("'generic' | 'classTeachers' | 'classStudents'").describe(
  'The type of the group',
)

export type GroupType = typeof GroupTypeSchema.infer

export const GroupDetailsSchema = type({
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the group was create'),
  'id?': type('string').describe('The unique identifier of the group'),
  'name?': type('string').describe('The displayable name of the group'),
  'organization?': type('string').describe(
    'The unique identifier of the Organization owning the group',
  ),
  'readOnly?': type('boolean').describe(
    '`true` if the properties and members of this group are in in read-only\n',
  ),
  'type?': GroupTypeSchema,
  'usersCount?': type('number').describe('The number of students in this group'),
}).describe('The details of a group')

export type GroupDetails = typeof GroupDetailsSchema.infer

export const ClassDetailsSchema = type({
  'assignmentsCount?': type('number').describe('The number of assignments created in the class'),
  'canvas?': type({
    'domain?': type('string').describe('Canvas instance domain (e.g. "canvas.instructure.com")'),
    'id?': type('string').describe('Unique identifier of the course on Canvas'),
  }).describe('Meta information provided by Canvs LMS'),
  'clever?': type({
    'creationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The creation date of the section on clever'),
    'id?': type('string').describe('Clever section unique identifier'),
    'modificationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The last modification date of the section on clever'),
    'subject?': type(
      "'english/language arts' | 'math' | 'science' | 'social studies' | 'language' | 'homeroom/advisory' | 'interventions/online learning' | 'technology and engineering' | 'PE and health' | 'arts and music' | 'other'",
    ).describe('Normalized subject of the course'),
    'termEndDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('End date of the term'),
    'termName?': type('string').describe('Name of the term when this course happens'),
    'termStartDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Beginning date of the term'),
  }).describe('Clever.com section-related information'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the class was create'),
  'description?': type('string').describe('An optionnal description for this class'),
  'enrollmentCode?': type('string').describe(
    '[Teachers only] The enrollment code that can be used by the students to join the class\n',
  ),
  'googleClassroom?': type({
    'alternateLink?': type('string').describe(
      'Absolute link to this course in the Classroom web UI',
    ),
    'id?': type('string').describe('The course identifier on Google Classroom'),
  }).describe('Google Classroom course-related information'),
  'googleDrive?': type({
    'teacherFolderAlternateLink?': type('string').describe(
      "[Teachers only] The Drive URL of the teachers' folder\n",
    ),
    'teacherFolderId?': type('string').describe(
      "[Teachers only] The Drive directory identifier of the teachers' folder\n",
    ),
  }).describe('Google Drive course-related information provided by Google Classroom'),
  'id?': type('string').describe('The unique identifier of the class'),
  'issues?': type({
    'sync?': type(
      type({
        'email?': type('string').describe(
          'The email address of the user concerned by this sync issue',
        ),
        'id?': type('string').describe('The account user identifier'),
        'reason?': type("'otherOrgnanization' | 'personalSubscription'").describe(
          'The reason why the account cannot be synced',
        ),
      }).describe('A sync issue'),
    )
      .array()
      .describe('Synchronization issues for the class'),
  }).describe('Detected issues for this class'),
  'lti?': type({
    'contextId?': type('string').describe('Unique context identifier provided'),
    'contextLabel?': type('string').describe('Context label'),
    'contextTitle?': type('string').describe('Context title'),
  }).describe('Meta information provided by the LTI consumer'),
  'mfc?': type({
    'alternateLink?': type('string').describe('Link to MusicFirst Classroom class'),
    'id?': type('string').describe('Unique identifier of the course on MusicFirst Classroom'),
  }).describe('Meta information provided by Canvs LMS'),
  'microsoftGraph?': type({
    'id?': type('string').describe('The course identifier on Microsoft Graph'),
  }),
  'name?': type('string').describe('The name of the class'),
  'organization?': type('string').describe(
    'The unique identifier of the Organization owning this class',
  ),
  'owner?': type('string').describe('The unique identifier of the User owning this class'),
  'section?': type('string').describe('The section of the class'),
  'state?': ClassStateSchema,
  'studentsGroup?': GroupDetailsSchema,
  'teachersGroup?': GroupDetailsSchema,
  'theme?': type('string').describe('The theme identifier using in Flat User Interface'),
}).describe('A classroom')

export type ClassDetails = typeof ClassDetailsSchema.infer

export const ClassRolesSchema = type("'teacher' | 'student'").describe(
  "User's Class Role (for Edu users only)",
)

export type ClassRoles = typeof ClassRolesSchema.infer

export const ClassUpdateSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the class'),
  'section?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The section of the class'),
}).describe('Update of a classroom')

export type ClassUpdate = typeof ClassUpdateSchema.infer

export const ResourceRightsSchema = type({
  'aclAdmin?': type('boolean').describe(
    '`True` if the current user can manage the current document (i.e. share, delete)\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
  ),
  'aclRead?': type('boolean').describe(
    '`True` if the current user can read the current document\n',
  ),
  'aclWrite?': type('boolean').describe(
    '`True` if the current user can modify the current document.\n\nIf this is a right of a Collection, the capabilities of the associated user can be lower than this permission, check out the `capabilities` property as the end-user to have the complete possibilities with the collection.\n',
  ),
  'isCollaborator?': type('boolean').describe(
    '`True` if the current user is a collaborator of the current document (direct or via group).\n',
  ),
}).describe('The rights of the current user on a score or collection')

export type ResourceRights = typeof ResourceRightsSchema.infer

export const GroupSchema = type({
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the group'),
  'id?': type('string').describe('The unique identifier of the group'),
  'name?': type('string').describe('The display name of the group'),
  'organization?': type('string').describe(
    'If the group is related to an organization, this field will contain\nthe unique identifier of the organization\n',
  ),
  'readOnly?': type('boolean').describe('`True` if the group is set in read-only\n'),
  'type?': type("'generic' | 'classTeachers' | 'classStudents'").describe(
    'The type of the group:\n* `generic`: A group created by a Flat user\n* `classTeachers`: A group created automaticaly by Flat that contains\n  the teachers of a class\n* `classStudents`: A group created automaticaly by Flat that contains\n  the studnets of a class\n',
  ),
  'usersCount?': type('number').describe('The number of users in this group'),
}).describe('A group of users')

export type Group = typeof GroupSchema.infer

export const UserBasicsSchema = type({
  'firstname?': type('string').describe('Firstname of the user (for education users)'),
  'id?': type('string').describe('The user unique identifier'),
  'isFlatTeam?': type('boolean').describe("Will be 'true' if user is part of the Flat Team"),
  'isPowerUser?': type('boolean').describe(
    "User license status. 'true' if user is an individual Power user",
  ),
  'lastname?': type('string').describe('Lastname of the user (for education users)'),
  'name?': type('string').describe('A displayable name for the user (for consumer users)'),
  'picture?': type('string | null').describe('The URL of the picture to display'),
  'printableName?': type('string').describe(
    'The name that can be directly printed (name, firstname & lastname, or username)',
  ),
  'type?': type("'user' | 'guest'").describe('The type of user account'),
  'username?': type('string').describe('The user name (unique for the organization)'),
})

export type UserBasics = typeof UserBasicsSchema.infer

export const OrganizationRolesSchema = type("'admin' | 'billing' | 'teacher' | 'user'").describe(
  "User's Organization Role (for Edu users only)",
)

export type OrganizationRoles = typeof OrganizationRolesSchema.infer

export const UserPublicSummarySchema = type(UserBasicsSchema)
  .and(
    type({
      'classRole?': ClassRolesSchema,
      'htmlUrl?': type('string').describe('Link to user profile (for Indiv. users only)'),
      'organization?': type('string').describe('Organization ID (for Edu users only)'),
      'organizationRole?': OrganizationRolesSchema,
    }),
  )
  .describe('Public User details summary')

export type UserPublicSummary = typeof UserPublicSummarySchema.infer

export const UserPublicSchema = type(UserPublicSummarySchema)
  .and(
    type({
      'bio?': type('string').describe("User's biography"),
      'coverPicture?': type('string').describe('Cover picture (backgroud) for the profile'),
      'followersCount?': type('number.integer').describe('Number of followers the user have'),
      'followingCount?': type('number.integer').describe('Number of people the user follow'),
      'instruments?': type('string[]').describe(
        'An array of the instrument identifiers.\nThe format of the strings is `{instrument-group}.{instrument-id}`.\n',
      ),
      'likedScoresCount?': type('number.integer').describe(
        'Number of the scores liked by the user',
      ),
      'ownedPublicScoresCount?': type('number.integer').describe(
        'Number of public scores the user have',
      ),
      'profileTheme?': type('string').describe('Theme (background) for the profile'),
      'registrationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date the user signed up'),
    }),
  )
  .describe('Public User details')

export type UserPublic = typeof UserPublicSchema.infer

export const ResourceCollaboratorSchema = type(ResourceRightsSchema)
  .and(
    type({
      'collection?': type('string').describe(
        'If this object is a permission of a collection, this property will contain the unique identifier of the collection',
      ),
      'group?': GroupSchema,
      'id?': type('string').describe('The unique identifier of the permission'),
      'invited?': type('boolean').describe(
        'If this property is `true`, this is still a pending invitation\n',
      ),
      'score?': type('string').describe(
        'If this object is a permission of a score, this property will contain the unique identifier of the score',
      ),
      'user?': UserPublicSchema,
      'userEmail?': type('string').describe(
        'If the collaborator is not a user of Flat yet, this field will contain his email.\n',
      ),
    }),
  )
  .describe(
    'A collaborator of a score. The `userEmail` and `group` are only available if the requesting user is a collaborator of the related score (in this case these permissions will eventualy not be listed and exposed publicly).\n',
  )

export type ResourceCollaborator = typeof ResourceCollaboratorSchema.infer

export const CollectionPrivacySchema = type("'private'").describe(
  'The collection main privacy mode.\n- `private`: The collection is private and can be only accessed, modified and administred by specified collaborators users.\n',
)

export type CollectionPrivacy = typeof CollectionPrivacySchema.infer

export const CollectionTypeSchema = type(
  "'root' | 'regular' | 'sharedWithMe' | 'sharedWithGroup' | 'trash'",
).describe(
  'Type of the collection.\nThe type will influence the capabilitied available on the collections and how this collection is/can be populated.\n',
)

export type CollectionType = typeof CollectionTypeSchema.infer

export const CollectionSchema = type({
  'app?': type('string').describe(
    'If this directory is dedicated to an app, the unique idenfier of this app',
  ),
  'capabilities?': type({
    'canAddScores?': type('boolean').describe(
      'Whether the current user can add scores to the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `DELETE /v2/scores/{score}` to trash a score.\n',
    ),
    'canDelete?': type('boolean').describe('Whether the current user can delete the collection\n'),
    'canDeleteScores?': type('boolean').describe(
      'Whether the current user can delete scores from the collection\n\nIf this collection has the `type` `trash`, this property will be set to `false`. Use `POST /v2/scores/{score}/untrash` to restore a score.\n',
    ),
    'canEdit?': type('boolean').describe(
      'Whether the current user can modify the metadata for the collection\n',
    ),
    'canShare?': type('boolean').describe(
      'Whether the current user can modify the sharing settings for the collection\n',
    ),
  }).describe(
    'Capabilities the current user has on this collection. Each capability corresponds to a fine-grained action that a user may take.',
  ),
  'collaborators?': type(ResourceCollaboratorSchema)
    .array()
    .describe('The list of the collaborators of the collection'),
  'collections?': type('string[]').describe(
    'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
  ),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the collection was created'),
  'htmlUrl?': type('string.url').describe(
    'The url where the collection can be viewed in a web browser',
  ),
  'id?': type('string').describe('Unique identifier of the collection'),
  'privacy?': CollectionPrivacySchema,
  'rights?': ResourceRightsSchema,
  'sharingKey?': type('string').describe(
    'The private sharing key of the collection (available when the `privacy` mode is set to `privateLink`)',
  ),
  'title?': type('string').describe('The title of the collection'),
  'type?': CollectionTypeSchema,
  'user?': UserPublicSummarySchema,
}).describe('Collection of scores')

export type Collection = typeof CollectionSchema.infer

export const CollectionCreationSchema = type({
  privacy: CollectionPrivacySchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The title of the collection'),
})

export type CollectionCreation = typeof CollectionCreationSchema.infer

export const CollectionModificationSchema = type({
  'privacy?': CollectionPrivacySchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The title of the collection'),
}).describe('Edit the collection metadata')

export type CollectionModification = typeof CollectionModificationSchema.infer

export const FlatErrorResponseSchema = type({
  'code?': type('string').describe('A corresponding code for this error'),
  'id?': type('string').describe('An unique error identifier generated for the request'),
  'message?': type('string').describe('A printable message for this message'),
  'param?': type('string').describe('The related parameter that caused the error'),
}).describe('An API Error response')

export type FlatErrorResponse = typeof FlatErrorResponseSchema.infer

export const FlatLocalesSchema = type
  .enumerated(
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
  )
  .describe('The user language')

export type FlatLocales = typeof FlatLocalesSchema.infer

export const LicenseModeSchema = type("'credit' | 'site'").describe('Mode of the license')

export type LicenseMode = typeof LicenseModeSchema.infer

export const LicenseSourcesSchema = type(
  "'order' | 'trial' | 'voucher' | 'distributor' | 'subscription' | 'appStore'",
).describe('Source of the license')

export type LicenseSources = typeof LicenseSourcesSchema.infer

export const LmsNameSchema = type(
  "'canvas' | 'moodle' | 'schoology' | 'blackboard' | 'desire2learn' | 'sakai' | 'schoolbox' | 'other'",
).describe('LMS name')

export type LmsName = typeof LmsNameSchema.infer

export const LtiCredentialsSchema = type({
  'consumerKey?': type('string').describe('OAuth 1 Consumer Key'),
  'consumerSecret?': type('string').describe('OAuth 1 Consumer Secret'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of thse credentials'),
  'creator?': type('string').describe(
    'Unique identifier of the user who created these credentials',
  ),
  'id?': type('string').describe('The unique identifier of this couple of credentials'),
  'lastUsage?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time these credentials were used'),
  'lms?': LmsNameSchema,
  'name?': type('string').describe('Name of the couple of credentials'),
  'organization?': type('string').describe(
    'The unique identifier of the Organization associated to these credentials',
  ),
}).describe('A couple of LTI 1.x OAuth credentials')

export type LtiCredentials = typeof LtiCredentialsSchema.infer

export const LtiCredentialsCreationSchema = type({
  lms: LmsNameSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Name of the couple of credentials'),
}).describe('Creation of a couple of LTI 1.x OAuth credentials')

export type LtiCredentialsCreation = typeof LtiCredentialsCreationSchema.infer

export const OrganizationInvitationSchema = type({
  'customCode?': type('string').describe('Enrollment code to use when joining this organization'),
  'email?': type('string').describe('The email address this invitation was sent to'),
  'id?': type('string').describe('The invitation unique identifier'),
  'invitedBy?': type('string').describe(
    'The unique identifier of the User who created this invitation',
  ),
  'organization?': type('string').describe(
    'The unique identifier of the Organization owning this class',
  ),
  'organizationRole?': OrganizationRolesSchema,
  'usedBy?': type('string').describe('The unique identifier of the User who used this invitation'),
}).describe('Details of an invitation to join an organization')

export type OrganizationInvitation = typeof OrganizationInvitationSchema.infer

export const OrganizationInvitationCreationSchema = type({
  'email?': type('string').describe('The email address you want to send the invitation to'),
  'organizationRole?': OrganizationRolesSchema,
}).describe('The parameters to create an organization invitation')

export type OrganizationInvitationCreation = typeof OrganizationInvitationCreationSchema.infer

export const ResourceCollaboratorCreationSchema = type({
  'aclAdmin?': type('boolean').describe(
    '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
  ),
  'aclRead?': type('boolean').describe(
    '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
  ),
  'aclWrite?': type('boolean').describe('`True` if the related user can modify the score.\n'),
  'group?': type('string').describe('The unique identifier of a Flat group'),
  'user?': type('string').describe('The unique identifier of a Flat user'),
  'userEmail?': type('string').describe('Fill this field to invite an individual user by email.\n'),
  'userToken?': type('string').describe('Token received in an invitation to join the score.\n'),
}).describe('Add a collaborator to a resource.')

export type ResourceCollaboratorCreation = typeof ResourceCollaboratorCreationSchema.infer

export const ScoreCommentContextSchema = type({
  measureUuids: type('string[]').describe('The list of measure UUIds'),
  partUuid: type('string').describe('The unique identifier (UUID) of the score part'),
  'staffIdx?': type('number').describe(
    '(Deprecated, use `staffUuid`) The identififer of the staff',
  ),
  'staffUuid?': type('string').describe('The unique identififer (UUID) of the staff'),
  startDpq: 'number',
  startTimePos: 'number',
  stopDpq: 'number',
  stopTimePos: 'number',
}).describe(
  'The context of the comment (for inline/contextualized comments). A context will include all the information related to the location of the comment (i.e. score parts, range of measure, time position).\n',
)

export type ScoreCommentContext = typeof ScoreCommentContextSchema.infer

export const ScoreCommentSchema = type({
  'comment?': type('string').describe(
    'The comment text that can includes mentions using the following\nformat: `@[id:username]`.\n',
  ),
  'context?': ScoreCommentContextSchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the comment was posted'),
  'id?': type('string').describe('The comment unique identifier'),
  'mentions?': type('string[]').describe('The list of user identifier mentioned on the score'),
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of the last comment modification'),
  'rawComment?': type('string').describe(
    'A raw version of the comment, that can be displayed without parsing\nthe mentions.\n',
  ),
  'replyTo?': type('string').describe(
    'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
  ),
  'resolved?': type('boolean').describe(
    'For inline comments, the comment can be marked as resolved and will be hidden in the future responses\n',
  ),
  'resolvedBy?': type('string').describe(
    'If the user is marked as resolved, this will contain the unique identifier of the User who marked this comment as resolved\n',
  ),
  'revision?': type('string').describe('The unique identifier of revision the comment was posted'),
  'score?': type('string').describe(
    'The unique identifier of the score where the comment was posted',
  ),
  'spam?': type('boolean').describe(
    '`true  if the message has been detected as spam and hidden from other users\n',
  ),
  'type?': type("'document' | 'inline'").describe('The type of the comment'),
  'user?': type('string').describe('The author unique identifier'),
}).describe('Comment added on a sheet music')

export type ScoreComment = typeof ScoreCommentSchema.infer

export const ScoreCommentCreationSchema = type({
  comment: type('string').describe(
    'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
  ),
  'context?': ScoreCommentContextSchema,
  'mentions?': type('string[]').describe('The list of user identifiers mentioned in this comment'),
  'rawComment?': type('string').describe(
    'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
  ),
  'replyTo?': type('string').describe(
    'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
  ),
  'revision?': type('string').describe(
    'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
  ),
}).describe('Creation of a comment')

export type ScoreCommentCreation = typeof ScoreCommentCreationSchema.infer

export const ScoreCommentUpdateSchema = type({
  'comment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
    ),
  'context?': ScoreCommentContextSchema,
  'rawComment?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
    ),
  'revision?': type('string').describe(
    'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
  ),
}).describe('Update of a comment')

export type ScoreCommentUpdate = typeof ScoreCommentUpdateSchema.infer

export const ScoreCommentsCountsSchema = type({
  'monthly?': type('number').describe('The monthly unique number of comments added to the score'),
  'total?': type('number').describe('The total number of comments added to the score'),
  'unique?': type('number').describe('The unique (1/user) number of comments added to the score'),
  'weekly?': type('number').describe('The weekly unique number of comments added to the score'),
}).describe(
  "A computed version of the total, unique, weekly and monthly number of\ncomments added on the documents (this doesn't include inline comments).\n",
)

export type ScoreCommentsCounts = typeof ScoreCommentsCountsSchema.infer

export const ScorePrivacySchema = type(
  "'public' | 'private' | 'organizationPublic' | 'privateLink'",
).describe(
  'The score main privacy mode.\n\n- `public`: The score is public on the Internet. This one can be accessible at the url `https://flat.io/score/{score}` and can be modified and administred by specified collaborators users.\n- `private`: The score is private and can be only accessed, modified and administred by specified collaborators users.\n- `privateLink`: The score is private but can be accessed using a private link `htmlUrl` or the private key in the property `sharingKey`.\n- `organizationPublic`: _Available only with [Flat for Education](https://flat.io/edu)._ The score is public in the organization: users of the same organization can access to this one. The score can be modified and administred by specified collaborators users.\n\nThe score can also be individually shared to a set of users or groups using the different collaborators API methods.\n\nWhen a file is synchronized from an external source (e.g. Google Drive) and the sharing options are changed on the source, Flat will chose the best privacy mode for the file.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, some of the modes may not be available if disabled by an administrator of the organization (e.g. by default the `public` mode is not available).\n',
)

export type ScorePrivacy = typeof ScorePrivacySchema.infer

export const ScoreSourceSchema = type({
  'googleDrive?': type('string').describe(
    'If the score is a file on Google Drive, this field property must contain its identifier. To use this method, the Drive file must be public or the Flat Drive App must have access to the file.\n',
  ),
})

export type ScoreSource = typeof ScoreSourceSchema.infer

export const ScoreCreationSchema = type({
  'collection?': type('string').describe(
    'Unique identifier of a collection where the score will be created.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
  ),
  'data?': type('string').describe(
    'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
  ),
  'dataEncoding?': type("'base64'").describe(
    'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
  ),
  'filename?': type('string').describe('If this is an imported file, its filename'),
  'googleDriveFolder?': type('string').describe(
    'If the user uses Google Drive and this properties is specified, the file will be created in this directory. The currently user creating the file must be granted to write in this directory.\n',
  ),
  privacy: ScorePrivacySchema,
  'source?': ScoreSourceSchema,
  'title?': type('string').describe(
    'The title of the new score. If the title is too long, the API may trim this one.\n\nIf this title is not specified, the API will try to (in this order):\n  - Use the title contained in the file (e.g. [`movement-title`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-movement-title.htm) or [`credit-words`](https://usermanuals.musicxml.com/MusicXML/Content/EL-MusicXML-credit-words.htm) for [MusicXML](http://www.musicxml.com/) files).\n  - Use the name of the file for files from a specified `source` (e.g. Google Drive) or the one in the `filename` property\n  - Set a default title (e.g. "New Music Score")\n',
  ),
}).describe('A new created score')

export type ScoreCreation = typeof ScoreCreationSchema.infer

export const ScoreCreationTypeSchema = type("'original' | 'arrangement' | 'other'").describe(
  'The type of creation (an orginal, an arrangement)',
)

export type ScoreCreationType = typeof ScoreCreationTypeSchema.infer

export const ScoreSummarySchema = type({
  'htmlUrl?': type('string.url').describe('The url where the score can be viewed in a web browser'),
  'id?': type('string').describe('The unique identifier of the score'),
  'privacy?': ScorePrivacySchema,
  'sharingKey?': type('string').describe(
    'The private sharing key of the score (available when the `privacy` mode is set to `privateLink`)',
  ),
  'title?': type('string').describe('The title of the score'),
  'user?': UserPublicSummarySchema,
}).describe('A summary of the score details')

export type ScoreSummary = typeof ScoreSummarySchema.infer

export const ScoreLicenseSchema = type(
  "'copyright' | 'cc0' | 'cc-by' | 'cc-by-sa' | 'cc-by-nd' | 'cc-by-nc' | 'cc-by-nc-sa' | 'cc-by-nc-nd'",
).describe(
  'License of the creation. Read more about the Creative Commons licenses on https://creativecommons.org/licenses/\n',
)

export type ScoreLicense = typeof ScoreLicenseSchema.infer

export const ScoreLikesCountsSchema = type({
  'monthly?': type('number').describe('The number of new likes during the last month'),
  'total?': type('number').describe('The total number of likes of the score'),
  'weekly?': type('number').describe('The number of new likes during the last week'),
}).describe('A computed version of the weekly, monthly and total of number of likes\nfor a score\n')

export type ScoreLikesCounts = typeof ScoreLikesCountsSchema.infer

export const ScorePlaysCountsSchema = type({
  'monthly?': type('number').describe('The monthly number of plays of the score'),
  'total?': type('number').describe('The total number of plays of the score'),
  'weekly?': type('number').describe('The weekly number of plays of the score'),
}).describe('A computed version of the total, weekly, and monthly number of plays of\nthe score\n')

export type ScorePlaysCounts = typeof ScorePlaysCountsSchema.infer

export const ScoreViewsCountsSchema = type({
  'monthly?': type('number').describe('The monthly number of views of the score'),
  'total?': type('number').describe('The total number of views of the score'),
  'weekly?': type('number').describe('The weekly number of views of the score'),
}).describe('A computed version of the total, weekly, and monthly number of views of\nthe score\n')

export type ScoreViewsCounts = typeof ScoreViewsCountsSchema.infer

export const ScoreDetailsSchema = type(ScoreSummarySchema)
  .and(
    type({
      'arranger?': type('string').describe('Arranger of the score'),
      'collaborators?': type(ResourceCollaboratorSchema)
        .array()
        .describe('The list of the collaborators of the score'),
      'collections?': type('string[]').describe(
        'The List of parent collections, which includes all the collections this score is included. Please note that you might not have access to all of them.',
      ),
      'comments?': ScoreCommentsCountsSchema,
      'composer?': type('string').describe('Composer of the score'),
      'creationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the score was created'),
      'creationType?': ScoreCreationTypeSchema,
      'description?': type('string').describe('Description of the creation'),
      'durationTime?': type('number').describe(
        'In seconds, an approximative duration of the score',
      ),
      'googleDriveFileId?': type('string').describe(
        'If the user uses Google Drive and the score exists on Google Drive, this field will contain the unique identifier of the Flat score on Google Drive. You can access the document using the url: `https://drive.google.com/open?id={googleDriveFileId}`\n',
      ),
      'instruments?': type('string[]').describe(
        "An array of the instrument identifiers used in the last version of the score. This is mainly used to display a list of the instruments in the Flat's UI or instruments icons. The format of the strings is `{instrument-group}.{instrument-id}`.\n",
      ),
      'license?': ScoreLicenseSchema,
      'licenseText?': type('string').describe(
        'Additional license text written on the exported/printed score',
      ),
      'likes?': ScoreLikesCountsSchema,
      'lyricist?': type('string').describe('Lyricist of the score'),
      'mainTempoQpm?': type('number').describe('The main tempo of the score (in QPM)'),
      'modificationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date of the last revision of the score'),
      'numberMeasures?': type('number.integer').describe('The number of measures in the score'),
      'organization?': type('string').describe(
        'If the score has been created in an organization, the identifier of this organization. This property is especially used with the score privacy `organizationPublic`.\n',
      ),
      'parentScore?': type('string').describe(
        'If the score has been forked, the unique identifier of the parent score.\n',
      ),
      'plays?': ScorePlaysCountsSchema,
      'publicationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the score was published on Flat'),
      'rights?': ResourceRightsSchema,
      'samples?': type('string[]').describe(
        'An array of the audio samples identifiers used the different score parts.\nThe format of the strings is `{instrument-group}.{sample-id}`.\n',
      ),
      'subtitle?': type('string').describe('Subtitle of the score'),
      'tags?': type(type('string').and(/^[a-zA-Z0-9]{1,30}$/))
        .array()
        .describe('Tags describing the score'),
      'views?': ScoreViewsCountsSchema,
    }),
  )
  .describe('The score and all its details')

export type ScoreDetails = typeof ScoreDetailsSchema.infer

export const ScoreForkSchema = type({
  'collection?': type('string').describe(
    'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
  ),
}).describe('Options to fork the score')

export type ScoreFork = typeof ScoreForkSchema.infer

export const ScoreModificationSchema = type({
  'arranger?': type('string').describe('The arranger of the score'),
  'composer?': type('string').describe('The composer of the score'),
  'creationType?': ScoreCreationTypeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Description of the creation'),
  'license?': ScoreLicenseSchema,
  'licenseText?': type('string').describe('The rights info written on the score'),
  'lyricist?': type('string').describe('The lyricist of the score'),
  'privacy?': ScorePrivacySchema,
  'sharingKey?': type('string')
    .and(/^[a-f0-9]{128}$/)
    .describe(
      'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
    ),
  'subtitle?': type('string').describe('The subtitle of the score'),
  'tags?': type('string[]').describe('Tags describing the score'),
  'title?': type('string').describe('The title of the score'),
}).describe('Edit the score metadata')

export type ScoreModification = typeof ScoreModificationSchema.infer

export const ScoreRevisionStatisticsSchema = type({
  'additions?': type('number').describe('The number of additions operations in the last revision'),
  'deletions?': type('number').describe('The number of deletions operations in the last revision'),
}).describe('The statistics related to the score revision (additions and deletions)\n')

export type ScoreRevisionStatistics = typeof ScoreRevisionStatisticsSchema.infer

export const ScoreRevisionSchema = type({
  'autosave?': type('boolean').describe(
    'True if this revision was automatically generated by Flat and not on\npurpose by the user.\n',
  ),
  'collaborators?': type(
    type('string').describe(
      'The list of user identifier or collaborators who worked on this\nrevision. This is list is built from the history of the revision\nspecified during the creation of the revision.\n',
    ),
  ).array(),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when this revision was created'),
  'description?': type('string').describe('A description associated to the revision'),
  'event?': type('string').describe('The last event (action id) of the revision'),
  'id?': type('string').describe('The unique identifier of the revision.'),
  'statistics?': ScoreRevisionStatisticsSchema,
  'user?': type('string').describe('The user identifier who created the revision'),
}).describe('A score revision metadata')

export type ScoreRevision = typeof ScoreRevisionSchema.infer

export const ScoreRevisionCreationSchema = type({
  'autosave?': type('boolean').describe(
    'Must be set to `true` if the revision was created automatically.\n',
  ),
  data: type('string').describe(
    'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
  ),
  'dataEncoding?': type("'base64'").describe(
    'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
  ),
  'description?': type('string').describe('A description associated to the revision'),
}).describe('A new created revision')

export type ScoreRevisionCreation = typeof ScoreRevisionCreationSchema.infer

export const ScoreTrackStateSchema = type("'draft' | 'completed' | 'deleted'").describe(
  'State of the track',
)

export type ScoreTrackState = typeof ScoreTrackStateSchema.infer

export const ScoreTrackPointSchema = type({
  'measureUuid?': type('string.uuid').describe('The measure unique identifier'),
  time: type('number').describe('The corresponding time in seconds'),
  type: type("'measure' | 'end'").describe(
    'The type of the synchronization point. If the type is `measure`, the measure uuid must be present in `measureUuid`',
  ),
}).describe('A track synchronization point')

export type ScoreTrackPoint = typeof ScoreTrackPointSchema.infer

export const ScoreTrackTypeSchema = type("'audio' | 'soundcloud' | 'youtube' | 'vimeo'").describe(
  'The type of an audio track',
)

export type ScoreTrackType = typeof ScoreTrackTypeSchema.infer

export const ScoreTrackSchema = type({
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the track'),
  'creator?': type('string').describe('The unique identifier of the track creator'),
  'default?': type('boolean').describe('True if the track should be used as default audio source'),
  'id?': type('string').describe('The unique identifier of the score track'),
  'mediaId?': type('string').describe(
    'The unique identifier of the track when hosted on an external service.\nFor example, if the url is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, `mediaId` will be `dQw4w9WgXcQ`\n',
  ),
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The modification date of the track'),
  'score?': type('string').describe('The unique identifier of the score'),
  'state?': ScoreTrackStateSchema,
  'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
  'title?': type('string').describe('Title of the track'),
  'type?': ScoreTrackTypeSchema,
  'url?': type('string').describe('The URL of the track'),
}).describe('An audio track for a score')

export type ScoreTrack = typeof ScoreTrackSchema.infer

export const ScoreTrackCreationSchema = type({
  'default?': type('boolean').describe('True if the track should be used as default audio source'),
  'state?': ScoreTrackStateSchema,
  'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
  'title?': type('string').describe('Title of the track'),
  'url?': type('string').describe('The URL of the track'),
}).describe(
  'Creation of a new track. This one must contain the URL of the track or the corresponding file\n',
)

export type ScoreTrackCreation = typeof ScoreTrackCreationSchema.infer

export const ScoreTrackUpdateSchema = type({
  'default?': type('boolean').describe('True if the track should be used as default audio source'),
  'state?': ScoreTrackStateSchema,
  'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
  'title?': type('string').describe('Title of the track'),
}).describe('Update an existing track.\n')

export type ScoreTrackUpdate = typeof ScoreTrackUpdateSchema.infer

export const UserAdminUpdateSchema = type({
  'email?': type('string.email').describe('Email of the account'),
  'firstname?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('First name of the user'),
  'lastname?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Last name of the user'),
  'organizationRole?': OrganizationRolesSchema,
  'password?': type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Password of the account'),
  'username?': type('string')
    .and(/^[A-Za-z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Username of the account'),
}).describe('User update as an organization admin')

export type UserAdminUpdate = typeof UserAdminUpdateSchema.infer

export const UserCreationSchema = type({
  'email?': type('string.email').describe('Email of the new account'),
  'firstname?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('First name of the user'),
  'lastname?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Last name of the user'),
  'locale?': FlatLocalesSchema,
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Password of the new account'),
  username: type('string')
    .and(/^[A-Za-z0-9\-_.]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Username of the new account'),
}).describe('User creation')

export type UserCreation = typeof UserCreationSchema.infer

export const UserDetailsSchema = type(UserPublicSchema)
  .and(
    type({
      'coverPictureFile?': type('string | null').describe(
        'The ID of the user profile cover picture',
      ),
      'id?': type('string').describe('Identifier of the user'),
      'locale?': FlatLocalesSchema,
      'pictureFile?': type('string | null').describe('The ID of the user profile picture'),
      'privateProfile?': type('boolean').describe(
        'Tell either this user profile is private or not (individual accounts only)',
      ),
      'type?': type("'user' | 'guest'").describe('The type of account'),
    }),
  )
  .describe('User details')

export type UserDetails = typeof UserDetailsSchema.infer

export const UserDetailsAdminSchema = type(UserPublicSummarySchema)
  .and(
    type({
      'email?': type('string.email').describe('Email of the user'),
      'lastActivityDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date of the last user activity'),
      'license?': type({
        'active?': type('boolean').describe('ID of the current license'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when the license expires'),
        'id?': type('string').describe('ID of the current license'),
        'mode?': LicenseModeSchema,
        'source?': LicenseSourcesSchema,
      }).describe('Current active license of the user'),
    }),
  )
  .describe('User details (view for organization teacher / admin)')

export type UserDetailsAdmin = typeof UserDetailsAdminSchema.infer

export const AssignmentParamsSchema = type('string')
export const ClassParamsSchema = type('string')
export const CommentParamsSchema = type('string')
export const GroupParamsSchema = type('string')
export const GroupIdsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const NextParamsSchema = type('string')
export const NoActiveLicenseParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PostParamsSchema = type('string')
export const PreviousParamsSchema = type('string')
export const RoleParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type("'user' | 'teacher' | 'admin'").array(),
)
export const SearchInputQueryParamsSchema = type('string')
export const SortDirectionParamsSchema = type("'asc' | 'desc'")
export const SubmissionParamsSchema = type('string')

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
  query: { '~standard': type({ 'state?': "'active' | 'inactive' | 'archived'" })['~standard'] },
  response: { '~standard': type(ClassDetailsSchema).array()['~standard'] },
})

export const postClassesHandler = defineHandler({
  json: { '~standard': ClassCreationSchema['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const postClassesEnrollEnrollmentCodeHandler = defineHandler({
  param: { '~standard': type({ enrollmentCode: 'string' })['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const getClassesClassHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const putClassesClassHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  json: { '~standard': ClassUpdateSchema['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const postClassesClassActivateHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const postClassesClassArchiveHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const deleteClassesClassArchiveHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  response: { '~standard': ClassDetailsSchema['~standard'] },
})

export const getClassesClassAssignmentsHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentSchema).array()['~standard'] },
})

export const postClassesClassAssignmentsHandler = defineHandler({
  param: { '~standard': type({ class: 'string' })['~standard'] },
  json: { '~standard': AssignmentCreationSchema['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const postClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const deleteClassesClassAssignmentsAssignmentArchiveHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const postClassesClassAssignmentsAssignmentCopyHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
  json: { '~standard': AssignmentCopySchema['~standard'] },
  response: { '~standard': AssignmentSchema['~standard'] },
})

export const getClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentSubmissionSchema).array()['~standard'] },
})

export const putClassesClassAssignmentsAssignmentSubmissionsHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
  json: { '~standard': AssignmentSubmissionUpdateSchema['~standard'] },
  response: { '~standard': AssignmentSubmissionSchema['~standard'] },
})

export const getClassesClassAssignmentsAssignmentSubmissionsCsvHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
})

export const getClassesClassAssignmentsAssignmentSubmissionsExcelHandler = defineHandler({
  param: { '~standard': type({ class: 'string', assignment: 'string' })['~standard'] },
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: {
    '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })['~standard'],
  },
  response: { '~standard': AssignmentSubmissionSchema['~standard'] },
})

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: {
    '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })['~standard'],
  },
  json: { '~standard': AssignmentSubmissionUpdateSchema['~standard'] },
  response: { '~standard': AssignmentSubmissionSchema['~standard'] },
})

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionHandler = defineHandler({
  param: {
    '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })['~standard'],
  },
})

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: {
      '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(AssignmentSubmissionCommentSchema).array()['~standard'] },
  })

export const postClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsHandler =
  defineHandler({
    param: {
      '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': AssignmentSubmissionCommentCreationSchema['~standard'] },
    response: { '~standard': AssignmentSubmissionCommentSchema['~standard'] },
  })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: {
      '~standard': type({
        class: 'string',
        assignment: 'string',
        submission: 'string',
        comment: 'string',
      })['~standard'],
    },
    json: { '~standard': AssignmentSubmissionCommentCreationSchema['~standard'] },
    response: { '~standard': AssignmentSubmissionCommentSchema['~standard'] },
  })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentHandler =
  defineHandler({
    param: {
      '~standard': type({
        class: 'string',
        assignment: 'string',
        submission: 'string',
        comment: 'string',
      })['~standard'],
    },
  })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryHandler =
  defineHandler({
    param: {
      '~standard': type({ class: 'string', assignment: 'string', submission: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': type(AssignmentSubmissionHistorySchema).array()['~standard'] },
  })

export const getClassesClassStudentsUserSubmissionsHandler = defineHandler({
  param: { '~standard': type({ class: 'string', user: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentSubmissionSchema).array()['~standard'] },
})

export const putClassesClassUsersUserHandler = defineHandler({
  param: { '~standard': type({ class: 'string', user: 'string' })['~standard'] },
})

export const deleteClassesClassUsersUserHandler = defineHandler({
  param: { '~standard': type({ class: 'string', user: 'string' })['~standard'] },
})

export const getCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'parent?': 'string',
      'sort?': "'creationDate' | 'title'",
      'direction?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next?': 'string',
      'previous?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CollectionSchema).array()['~standard'] },
})

export const postCollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreationSchema['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getCollectionsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const putCollectionsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: { '~standard': CollectionModificationSchema['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const deleteCollectionsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
})

export const getCollectionsCollectionScoresHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sharingKey?': 'string',
      'sort?': "'creationDate' | 'modificationDate' | 'title'",
      'direction?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'next?': 'string',
      'previous?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScoreDetailsSchema).array()['~standard'] },
})

export const putCollectionsCollectionScoresScoreHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': ScoreDetailsSchema['~standard'] },
})

export const deleteCollectionsCollectionScoresScoreHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
})

export const postCollectionsCollectionUntrashHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
})

export const getGroupsGroupHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
  response: { '~standard': GroupDetailsSchema['~standard'] },
})

export const getGroupsGroupScoresHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
  query: { '~standard': type({ 'parent?': 'string' })['~standard'] },
  response: { '~standard': type(ScoreDetailsSchema).array()['~standard'] },
})

export const getGroupsGroupUsersHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'source?': "'googleClassroom' | 'microsoftGraph' | 'clever'" })[
      '~standard'
    ],
  },
  response: { '~standard': type(UserPublicSchema).array()['~standard'] },
})

export const getMeHandler = defineHandler({
  query: {
    '~standard': type({
      'onlyId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserDetailsSchema['~standard'] },
})

export const getOrganizationsInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': "'user' | 'teacher' | 'admin'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'next?': 'string',
      'previous?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OrganizationInvitationSchema).array()['~standard'] },
})

export const postOrganizationsInvitationsHandler = defineHandler({
  json: { '~standard': OrganizationInvitationCreationSchema['~standard'] },
  response: { '~standard': OrganizationInvitationSchema['~standard'] },
})

export const deleteOrganizationsInvitationsInvitationHandler = defineHandler({
  param: { '~standard': type({ invitation: 'string' })['~standard'] },
})

export const getOrganizationsLtiCredentialsHandler = defineHandler({
  response: { '~standard': type(LtiCredentialsSchema).array()['~standard'] },
})

export const postOrganizationsLtiCredentialsHandler = defineHandler({
  json: { '~standard': LtiCredentialsCreationSchema['~standard'] },
  response: { '~standard': LtiCredentialsSchema['~standard'] },
})

export const deleteOrganizationsLtiCredentialsCredentialsHandler = defineHandler({
  param: { '~standard': type({ credentials: 'string' })['~standard'] },
})

export const getOrganizationsUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': 'string',
      'direction?': "'asc' | 'desc'",
      'next?': 'string',
      'previous?': 'string',
      'role?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'user' | 'teacher' | 'admin'").array(),
      ),
      'q?': 'string',
      'group?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'licenseExpirationDate?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'onlyIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': type(UserDetailsAdminSchema).array()['~standard'] },
})

export const postOrganizationsUsersHandler = defineHandler({
  json: { '~standard': UserCreationSchema['~standard'] },
  response: { '~standard': UserDetailsAdminSchema['~standard'] },
})

export const getOrganizationsUsersCountHandler = defineHandler({
  query: {
    '~standard': type({
      'role?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'user' | 'teacher' | 'admin'").array(),
      ),
      'q?': 'string',
      'group?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const putOrganizationsUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  json: { '~standard': UserAdminUpdateSchema['~standard'] },
  response: { '~standard': UserDetailsAdminSchema['~standard'] },
})

export const deleteOrganizationsUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'convertToIndividual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postScoresHandler = defineHandler({
  json: { '~standard': ScoreCreationSchema['~standard'] },
  response: { '~standard': ScoreDetailsSchema['~standard'] },
})

export const getScoresScoreHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': ScoreDetailsSchema['~standard'] },
})

export const putScoresScoreHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  json: { '~standard': ScoreModificationSchema['~standard'] },
  response: { '~standard': ScoreDetailsSchema['~standard'] },
})

export const deleteScoresScoreHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getScoresScoreCollaboratorsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': type(ResourceCollaboratorSchema).array()['~standard'] },
})

export const postScoresScoreCollaboratorsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  json: { '~standard': ResourceCollaboratorCreationSchema['~standard'] },
  response: { '~standard': ResourceCollaboratorSchema['~standard'] },
})

export const getScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: { '~standard': type({ score: 'string', collaborator: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': ResourceCollaboratorSchema['~standard'] },
})

export const deleteScoresScoreCollaboratorsCollaboratorHandler = defineHandler({
  param: { '~standard': type({ score: 'string', collaborator: 'string' })['~standard'] },
})

export const getScoresScoreCommentsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sharingKey?': 'string',
      'type?': "'document' | 'inline'",
      'sort?': "'date'",
      'direction?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': type(ScoreCommentSchema).array()['~standard'] },
})

export const postScoresScoreCommentsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  json: { '~standard': ScoreCommentCreationSchema['~standard'] },
  response: { '~standard': ScoreCommentSchema['~standard'] },
})

export const putScoresScoreCommentsCommentHandler = defineHandler({
  param: { '~standard': type({ score: 'string', comment: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  json: { '~standard': ScoreCommentUpdateSchema['~standard'] },
  response: { '~standard': ScoreCommentSchema['~standard'] },
})

export const deleteScoresScoreCommentsCommentHandler = defineHandler({
  param: { '~standard': type({ score: 'string', comment: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
})

export const putScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: { '~standard': type({ score: 'string', comment: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
})

export const deleteScoresScoreCommentsCommentResolvedHandler = defineHandler({
  param: { '~standard': type({ score: 'string', comment: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
})

export const postScoresScoreForkHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  json: { '~standard': ScoreForkSchema['~standard'] },
  response: { '~standard': ScoreDetailsSchema['~standard'] },
})

export const getScoresScoreRevisionsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': type(ScoreRevisionSchema).array()['~standard'] },
})

export const postScoresScoreRevisionsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  json: { '~standard': ScoreRevisionCreationSchema['~standard'] },
  response: { '~standard': ScoreRevisionSchema['~standard'] },
})

export const getScoresScoreRevisionsRevisionHandler = defineHandler({
  param: { '~standard': type({ score: 'string', revision: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': ScoreRevisionSchema['~standard'] },
})

export const getScoresScoreRevisionsRevisionFormatHandler = defineHandler({
  param: {
    '~standard': type({
      score: 'string',
      revision: 'string',
      format:
        "'json' | 'mxl' | 'xml' | 'mp3' | 'wav' | 'midi' | 'thumbnail.png' | 'synchronizationPoints'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sharingKey?': 'string',
      'parts?': 'string',
      'onlyCached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'url?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const getScoresScoreSubmissionsHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  response: { '~standard': type(AssignmentSubmissionSchema).array()['~standard'] },
})

export const getScoresScoreTracksHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sharingKey?': 'string',
      'assignment?': 'string',
      'listAutoTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ScoreTrackSchema).array()['~standard'] },
})

export const postScoresScoreTracksHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
  json: { '~standard': ScoreTrackCreationSchema['~standard'] },
  response: { '~standard': ScoreTrackSchema['~standard'] },
})

export const getScoresScoreTracksTrackHandler = defineHandler({
  param: { '~standard': type({ score: 'string', track: 'string' })['~standard'] },
  query: { '~standard': type({ 'sharingKey?': 'string' })['~standard'] },
  response: { '~standard': ScoreTrackSchema['~standard'] },
})

export const putScoresScoreTracksTrackHandler = defineHandler({
  param: { '~standard': type({ score: 'string', track: 'string' })['~standard'] },
  json: { '~standard': ScoreTrackUpdateSchema['~standard'] },
  response: { '~standard': ScoreTrackSchema['~standard'] },
})

export const deleteScoresScoreTracksTrackHandler = defineHandler({
  param: { '~standard': type({ score: 'string', track: 'string' })['~standard'] },
})

export const postScoresScoreUntrashHandler = defineHandler({
  param: { '~standard': type({ score: 'string' })['~standard'] },
})

export const getUsersUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': UserPublicSchema['~standard'] },
})

export const getUsersUserLikesHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ScoreDetailsSchema).array()['~standard'] },
})

export const getUsersUserScoresHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  query: { '~standard': type({ 'parent?': 'string' })['~standard'] },
  response: { '~standard': type(ScoreDetailsSchema).array()['~standard'] },
})
