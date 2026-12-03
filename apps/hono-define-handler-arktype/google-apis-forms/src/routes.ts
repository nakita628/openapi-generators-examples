import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FileUploadAnswerSchema = type({
  'fileId?': type('string').describe('Output only. The ID of the Google Drive file.'),
  'fileName?': type('string').describe(
    'Output only. The file name, as stored in Google Drive on upload.',
  ),
  'mimeType?': type('string').describe(
    'Output only. The MIME type of the file, as stored in Google Drive on upload.',
  ),
}).describe('Info for a single file submitted to a file upload question.')

export type FileUploadAnswer = typeof FileUploadAnswerSchema.infer

export const FileUploadAnswersSchema = type({
  'answers?': type(FileUploadAnswerSchema)
    .array()
    .describe('Output only. All submitted files for a FileUpload question.'),
}).describe('All submitted files for a FileUpload question.')

export type FileUploadAnswers = typeof FileUploadAnswersSchema.infer

export const TextLinkSchema = type({
  'displayText?': type('string').describe('Required. Display text for the URI.'),
  'uri?': type('string').describe('Required. The URI.'),
}).describe('Link for text.')

export type TextLink = typeof TextLinkSchema.infer

export const VideoLinkSchema = type({
  'displayText?': type('string').describe('Required. The display text for the link.'),
  'youtubeUri?': type('string').describe('The URI of a YouTube video.'),
}).describe('Link to a video.')

export type VideoLink = typeof VideoLinkSchema.infer

export const ExtraMaterialSchema = type({
  'link?': TextLinkSchema.describe('Text feedback.'),
  'video?': VideoLinkSchema.describe('Video feedback.'),
}).describe('Supplementary material to the feedback.')

export type ExtraMaterial = typeof ExtraMaterialSchema.infer

export const FeedbackSchema = type({
  'material?': type(ExtraMaterialSchema)
    .array()
    .describe(
      'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
    ),
  'text?': type('string').describe('Required. The main text of the feedback.'),
}).describe('Feedback for a respondent about their response to a question.')

export type Feedback = typeof FeedbackSchema.infer

export const GradeSchema = type({
  'correct?': type('boolean').describe(
    'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
  ),
  'feedback?': FeedbackSchema.describe('Output only. Additional feedback given for an answer.'),
  'score?': type('number').describe('Output only. The numeric score awarded for the answer.'),
}).describe("Grade information associated with a respondent's answer to a question.")

export type Grade = typeof GradeSchema.infer

export const TextAnswerSchema = type({
  'value?': type('string').describe(
    'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
  ),
}).describe('An answer to a question represented as text.')

export type TextAnswer = typeof TextAnswerSchema.infer

export const TextAnswersSchema = type({
  'answers?': type(TextAnswerSchema)
    .array()
    .describe(
      'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
    ),
}).describe("A question's answers as text.")

export type TextAnswers = typeof TextAnswersSchema.infer

export const AnswerSchema = type({
  'fileUploadAnswers?': FileUploadAnswersSchema.describe(
    'Output only. The answers to a file upload question.',
  ),
  'grade?': GradeSchema.describe('Output only. The grade for the answer if the form was a quiz.'),
  'questionId?': type('string').describe(
    "Output only. The question's ID. See also Question.question_id.",
  ),
  'textAnswers?': TextAnswersSchema.describe('Output only. The specific answers as text.'),
}).describe('The submitted answer for a question.')

export type Answer = typeof AnswerSchema.infer

export const MediaPropertiesSchema = type({
  'alignment?': type("'ALIGNMENT_UNSPECIFIED' | 'LEFT' | 'RIGHT' | 'CENTER'").describe(
    'Position of the media.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
  ),
}).describe('Properties of the media.')

export type MediaProperties = typeof MediaPropertiesSchema.infer

export const ImageSchema = type({
  'altText?': type('string').describe(
    'A description of the image that is shown on hover and read by screenreaders.',
  ),
  'contentUri?': type('string').describe(
    'Output only. A URI from which you can download the image; this is valid only for a limited time.',
  ),
  'properties?': MediaPropertiesSchema.describe('Properties of an image.'),
  'sourceUri?': type('string').describe(
    'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
  ),
}).describe('Data representing an image.')

export type Image = typeof ImageSchema.infer

export const ImageItemSchema = type({
  'image?': ImageSchema.describe('Required. The image displayed in the item.'),
}).describe('An item containing an image.')

export type ImageItem = typeof ImageItemSchema.infer

export const PageBreakItemSchema = type({}).describe(
  'A page break. The title and description of this item are shown at the top of the new page.',
)

export type PageBreakItem = typeof PageBreakItemSchema.infer

export const OptionSchema = type({
  'goToAction?': type(
    "'GO_TO_ACTION_UNSPECIFIED' | 'NEXT_SECTION' | 'RESTART_FORM' | 'SUBMIT_FORM'",
  ).describe('Section navigation type.'),
  'goToSectionId?': type('string').describe('Item ID of section header to go to.'),
  'image?': ImageSchema.describe('Display image as an option.'),
  'isOther?': type('boolean').describe(
    'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
  ),
  'value?': type('string').describe('Required. The choice as presented to the user.'),
}).describe('An option for a Choice question.')

export type Option = typeof OptionSchema.infer

export const ChoiceQuestionSchema = type({
  'options?': type(OptionSchema)
    .array()
    .describe('Required. List of options that a respondent must choose from.'),
  'shuffle?': type('boolean').describe(
    "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
  ),
  'type?': type("'CHOICE_TYPE_UNSPECIFIED' | 'RADIO' | 'CHECKBOX' | 'DROP_DOWN'").describe(
    'Required. The type of choice question.',
  ),
}).describe('A radio/checkbox/dropdown question.')

export type ChoiceQuestion = typeof ChoiceQuestionSchema.infer

export const GridSchema = type({
  'columns?': ChoiceQuestionSchema.describe(
    'Required. The choices shared by each question in the grid. In other words, the values of the columns. Only `CHECK_BOX` and `RADIO` choices are allowed.',
  ),
  'shuffleQuestions?': type('boolean').describe(
    'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
  ),
}).describe(
  'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
)

export type Grid = typeof GridSchema.infer

export const DateQuestionSchema = type({
  'includeTime?': type('boolean').describe('Whether to include the time as part of the question.'),
  'includeYear?': type('boolean').describe('Whether to include the year as part of the question.'),
}).describe('A date question. Date questions default to just month + day.')

export type DateQuestion = typeof DateQuestionSchema.infer

export const FileUploadQuestionSchema = type({
  'folderId?': type('string').describe(
    'Required. The ID of the Drive folder where uploaded files are stored.',
  ),
  'maxFileSize?': type('string').describe(
    'Maximum number of bytes allowed for any single file uploaded to this question.',
  ),
  'maxFiles?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of files that can be uploaded for this question in a single response.',
  ),
  'types?': type(
    "'FILE_TYPE_UNSPECIFIED' | 'ANY' | 'DOCUMENT' | 'PRESENTATION' | 'SPREADSHEET' | 'DRAWING' | 'PDF' | 'IMAGE' | 'VIDEO' | 'AUDIO'",
  )
    .array()
    .describe('File types accepted by this question.'),
}).describe(
  'A file upload question. The API currently does not support creating file upload questions.',
)

export type FileUploadQuestion = typeof FileUploadQuestionSchema.infer

export const CorrectAnswerSchema = type({
  'value?': type('string').describe(
    'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
  ),
}).describe(
  'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
)

export type CorrectAnswer = typeof CorrectAnswerSchema.infer

export const CorrectAnswersSchema = type({
  'answers?': type(CorrectAnswerSchema)
    .array()
    .describe(
      'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
    ),
}).describe('The answer key for a question.')

export type CorrectAnswers = typeof CorrectAnswersSchema.infer

export const GradingSchema = type({
  'correctAnswers?': CorrectAnswersSchema.describe(
    'Required. The answer key for the question. Responses are automatically graded based on this field.',
  ),
  'generalFeedback?': FeedbackSchema.describe(
    "The feedback displayed for all answers. This is commonly used for short answer questions when a quiz owner wants to quickly give respondents some sense of whether they answered the question correctly before they've had a chance to officially grade the response. General feedback cannot be set for automatically graded multiple choice questions.",
  ),
  'pointValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
  ),
  'whenRight?': FeedbackSchema.describe(
    'The feedback displayed for correct responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
  ),
  'whenWrong?': FeedbackSchema.describe(
    'The feedback displayed for incorrect responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
  ),
}).describe('Grading for a single question')

export type Grading = typeof GradingSchema.infer

export const RowQuestionSchema = type({
  'title?': type('string').describe(
    'Required. The title for the single row in the QuestionGroupItem.',
  ),
}).describe('Configuration for a question that is part of a question group.')

export type RowQuestion = typeof RowQuestionSchema.infer

export const ScaleQuestionSchema = type({
  'high?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The highest possible value for the scale.',
  ),
  'highLabel?': type('string').describe(
    'The label to display describing the highest point on the scale.',
  ),
  'low?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. The lowest possible value for the scale.',
  ),
  'lowLabel?': type('string').describe(
    'The label to display describing the lowest point on the scale.',
  ),
}).describe('A scale question. The user has a range of numeric values to choose from.')

export type ScaleQuestion = typeof ScaleQuestionSchema.infer

export const TextQuestionSchema = type({
  'paragraph?': type('boolean').describe(
    'Whether the question is a paragraph question or not. If not, the question is a short text question.',
  ),
}).describe('A text-based question.')

export type TextQuestion = typeof TextQuestionSchema.infer

export const TimeQuestionSchema = type({
  'duration?': type('boolean').describe(
    '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
  ),
}).describe('A time question.')

export type TimeQuestion = typeof TimeQuestionSchema.infer

export const QuestionSchema = type({
  'choiceQuestion?': ChoiceQuestionSchema.describe(
    'A respondent can choose from a pre-defined set of options.',
  ),
  'dateQuestion?': DateQuestionSchema.describe('A respondent can enter a date.'),
  'fileUploadQuestion?': FileUploadQuestionSchema.describe(
    'A respondent can upload one or more files.',
  ),
  'grading?': GradingSchema.describe('Grading setup for the question.'),
  'questionId?': type('string').describe(
    'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
  ),
  'required?': type('boolean').describe(
    'Whether the question must be answered in order for a respondent to submit their response.',
  ),
  'rowQuestion?': RowQuestionSchema.describe('A row of a QuestionGroupItem.'),
  'scaleQuestion?': ScaleQuestionSchema.describe('A respondent can choose a number from a range.'),
  'textQuestion?': TextQuestionSchema.describe('A respondent can enter a free text response.'),
  'timeQuestion?': TimeQuestionSchema.describe('A respondent can enter a time.'),
}).describe('Any question. The specific type of question is known by its `kind`.')

export type Question = typeof QuestionSchema.infer

export const QuestionGroupItemSchema = type({
  'grid?': GridSchema.describe(
    'The question group is a grid with rows of multiple choice questions that share the same options. When `grid` is set, all questions in the group must be of kind `row`.',
  ),
  'image?': ImageSchema.describe(
    'The image displayed within the question group above the specific questions.',
  ),
  'questions?': type(QuestionSchema)
    .array()
    .describe(
      'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
    ),
}).describe('Defines a question that comprises multiple questions grouped together.')

export type QuestionGroupItem = typeof QuestionGroupItemSchema.infer

export const QuestionItemSchema = type({
  'image?': ImageSchema.describe('The image displayed within the question.'),
  'question?': QuestionSchema.describe('Required. The displayed question.'),
}).describe('A form item containing a single question.')

export type QuestionItem = typeof QuestionItemSchema.infer

export const TextItemSchema = type({}).describe('A text item.')

export type TextItem = typeof TextItemSchema.infer

export const VideoSchema = type({
  'properties?': MediaPropertiesSchema.describe('Properties of a video.'),
  'youtubeUri?': type('string').describe('Required. A YouTube URI.'),
}).describe('Data representing a video.')

export type Video = typeof VideoSchema.infer

export const VideoItemSchema = type({
  'caption?': type('string').describe('The text displayed below the video.'),
  'video?': VideoSchema.describe('Required. The video displayed in the item.'),
}).describe('An item containing a video.')

export type VideoItem = typeof VideoItemSchema.infer

export const ItemSchema = type({
  'description?': type('string').describe('The description of the item.'),
  'imageItem?': ImageItemSchema.describe('Displays an image on the page.'),
  'itemId?': type('string').describe(
    'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
  ),
  'pageBreakItem?': PageBreakItemSchema.describe('Starts a new page with a title.'),
  'questionGroupItem?': QuestionGroupItemSchema.describe(
    'Poses one or more questions to the user with a single major prompt.',
  ),
  'questionItem?': QuestionItemSchema.describe('Poses a question to the user.'),
  'textItem?': TextItemSchema.describe('Displays a title and description on the page.'),
  'title?': type('string').describe('The title of the item.'),
  'videoItem?': VideoItemSchema.describe('Displays a video on the page.'),
}).describe('A single item of the form. `kind` defines which kind of item it is.')

export type Item = typeof ItemSchema.infer

export const LocationSchema = type({
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
  ),
}).describe('A specific location in a form.')

export type Location = typeof LocationSchema.infer

export const CreateItemRequestSchema = type({
  'item?': ItemSchema.describe('Required. The item to create.'),
  'location?': LocationSchema.describe('Required. Where to place the new item.'),
}).describe('Create an item in a form.')

export type CreateItemRequest = typeof CreateItemRequestSchema.infer

export const DeleteItemRequestSchema = type({
  'location?': LocationSchema.describe('Required. The location of the item to delete.'),
}).describe('Delete an item in a form.')

export type DeleteItemRequest = typeof DeleteItemRequestSchema.infer

export const MoveItemRequestSchema = type({
  'newLocation?': LocationSchema.describe('Required. The new location for the item.'),
  'originalLocation?': LocationSchema.describe('Required. The location of the item to move.'),
}).describe('Move an item in a form.')

export type MoveItemRequest = typeof MoveItemRequestSchema.infer

export const InfoSchema = type({
  'description?': type('string').describe('The description of the form.'),
  'documentTitle?': type('string').describe(
    'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
  ),
  'title?': type('string').describe(
    'Required. The title of the form which is visible to responders.',
  ),
}).describe('The general information for a form.')

export type Info = typeof InfoSchema.infer

export const UpdateFormInfoRequestSchema = type({
  'info?': InfoSchema.describe('The info to update.'),
  'updateMask?': type('string').describe(
    'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
  ),
}).describe("Update Form's Info.")

export type UpdateFormInfoRequest = typeof UpdateFormInfoRequestSchema.infer

export const UpdateItemRequestSchema = type({
  'item?': ItemSchema.describe(
    'Required. New values for the item. Note that item and question IDs are used if they are provided (and are in the field mask). If an ID is blank (and in the field mask) a new ID is generated. This means you can modify an item by getting the form via forms.get, modifying your local copy of that item to be how you want it, and using UpdateItemRequest to write it back, with the IDs being the same (or not in the field mask).',
  ),
  'location?': LocationSchema.describe('Required. The location identifying the item to update.'),
  'updateMask?': type('string').describe('Required. Only values named in this mask are changed.'),
}).describe('Update an item in a form.')

export type UpdateItemRequest = typeof UpdateItemRequestSchema.infer

export const QuizSettingsSchema = type({
  'isQuiz?': type('boolean').describe(
    'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
  ),
}).describe(
  'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
)

export type QuizSettings = typeof QuizSettingsSchema.infer

export const FormSettingsSchema = type({
  'quizSettings?': QuizSettingsSchema.describe('Settings related to quiz forms and grading.'),
}).describe("A form's settings.")

export type FormSettings = typeof FormSettingsSchema.infer

export const UpdateSettingsRequestSchema = type({
  'settings?': FormSettingsSchema.describe('Required. The settings to update with.'),
  'updateMask?': type('string').describe(
    'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
  ),
}).describe("Update Form's FormSettings.")

export type UpdateSettingsRequest = typeof UpdateSettingsRequestSchema.infer

export const RequestSchema = type({
  'createItem?': CreateItemRequestSchema.describe('Create a new item.'),
  'deleteItem?': DeleteItemRequestSchema.describe('Delete an item.'),
  'moveItem?': MoveItemRequestSchema.describe('Move an item to a specified location.'),
  'updateFormInfo?': UpdateFormInfoRequestSchema.describe("Update Form's Info."),
  'updateItem?': UpdateItemRequestSchema.describe('Update an item.'),
  'updateSettings?': UpdateSettingsRequestSchema.describe("Updates the Form's settings."),
}).describe('The kinds of update requests that can be made.')

export type Request = typeof RequestSchema.infer

export const WriteControlSchema = type({
  'requiredRevisionId?': type('string').describe(
    'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
  ),
  'targetRevisionId?': type('string').describe(
    'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
  ),
}).describe('Provides control over how write requests are executed.')

export type WriteControl = typeof WriteControlSchema.infer

export const BatchUpdateFormRequestSchema = type({
  'includeFormInResponse?': type('boolean').describe(
    'Whether to return an updated version of the model in the response.',
  ),
  'requests?': type(RequestSchema).array().describe('Required. The update requests of this batch.'),
  'writeControl?': WriteControlSchema.describe(
    'Provides control over how write requests are executed.',
  ),
}).describe(
  'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
)

export type BatchUpdateFormRequest = typeof BatchUpdateFormRequestSchema.infer

export const FormSchema = type({
  'formId?': type('string').describe('Output only. The form ID.'),
  'info?': InfoSchema.describe('Required. The title and description of the form.'),
  'items?': type(ItemSchema)
    .array()
    .describe(
      "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
    ),
  'linkedSheetId?': type('string').describe(
    'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
  ),
  'responderUri?': type('string').describe(
    'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
  ),
  'revisionId?': type('string').describe(
    'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
  ),
  'settings?': FormSettingsSchema.describe(
    "The form's settings. This must be updated with UpdateSettingsRequest; it is ignored during `forms.create` and UpdateFormInfoRequest.",
  ),
}).describe(
  'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
)

export type Form = typeof FormSchema.infer

export const CreateItemResponseSchema = type({
  'itemId?': type('string').describe('The ID of the created item.'),
  'questionId?': type('string[]').describe(
    'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
  ),
}).describe('The result of creating an item.')

export type CreateItemResponse = typeof CreateItemResponseSchema.infer

export const ResponseSchema = type({
  'createItem?': CreateItemResponseSchema.describe('The result of creating an item.'),
}).describe('A single response from an update.')

export type Response = typeof ResponseSchema.infer

export const BatchUpdateFormResponseSchema = type({
  'form?': FormSchema.describe(
    'Based on the bool request field `include_form_in_response`, a form with all applied mutations/updates is returned or not. This may be later than the revision ID created by these changes.',
  ),
  'replies?': type(ResponseSchema)
    .array()
    .describe(
      'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
    ),
  'writeControl?': WriteControlSchema.describe(
    'The updated write control after applying the request.',
  ),
}).describe('Response to a BatchUpdateFormRequest.')

export type BatchUpdateFormResponse = typeof BatchUpdateFormResponseSchema.infer

export const CloudPubsubTopicSchema = type({
  'topicName?': type('string').describe(
    'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
  ),
}).describe('A Pub/Sub topic.')

export type CloudPubsubTopic = typeof CloudPubsubTopicSchema.infer

export const WatchTargetSchema = type({
  'topic?': CloudPubsubTopicSchema.describe(
    'A Pub/Sub topic. To receive notifications, the topic must grant publish privileges to the Forms service account `serviceAccount:forms-notifications@system.gserviceaccount.com`. Only the project that owns a topic may create a watch with it. Pub/Sub delivery guarantees should be considered.',
  ),
}).describe('The target for notification delivery.')

export type WatchTarget = typeof WatchTargetSchema.infer

export const WatchSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp of when this was created.'),
  'errorType?': type(
    "'ERROR_TYPE_UNSPECIFIED' | 'PROJECT_NOT_AUTHORIZED' | 'NO_USER_ACCESS' | 'OTHER_ERRORS'",
  ).describe(
    'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
  ),
  'eventType?': type("'EVENT_TYPE_UNSPECIFIED' | 'SCHEMA' | 'RESPONSES'").describe(
    'Required. Which event type to watch for.',
  ),
  'expireTime?': type('string').describe(
    'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
  ),
  'id?': type('string').describe(
    'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'SUSPENDED'").describe(
    'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
  ),
  'target?': WatchTargetSchema.describe('Required. Where to send the notification.'),
}).describe(
  "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
)

export type Watch = typeof WatchSchema.infer

export const CreateWatchRequestSchema = type({
  'watch?': WatchSchema.describe(
    'Required. The watch object. No ID should be set on this object; use `watch_id` instead.',
  ),
  'watchId?': type('string').describe(
    'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
  ),
}).describe('Create a new watch.')

export type CreateWatchRequest = typeof CreateWatchRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FormResponseSchema = type({
  'answers?': type({ '[string]': AnswerSchema }).describe(
    'Output only. The actual answers to the questions, keyed by question_id.',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp for the first time the response was submitted.',
  ),
  'formId?': type('string').describe('Output only. The form ID.'),
  'lastSubmittedTime?': type('string').describe(
    'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
  ),
  'respondentEmail?': type('string').describe(
    'Output only. The email address (if collected) for the respondent.',
  ),
  'responseId?': type('string').describe('Output only. The response ID.'),
  'totalScore?': type('number').describe(
    'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
  ),
}).describe('A form response.')

export type FormResponse = typeof FormResponseSchema.infer

export const ListFormResponsesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
  ),
  'responses?': type(FormResponseSchema)
    .array()
    .describe(
      'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
    ),
}).describe('Response to a ListFormResponsesRequest.')

export type ListFormResponsesResponse = typeof ListFormResponsesResponseSchema.infer

export const ListWatchesResponseSchema = type({
  'watches?': type(WatchSchema).array().describe('The returned watches.'),
}).describe('The response of a ListWatchesRequest.')

export type ListWatchesResponse = typeof ListWatchesResponseSchema.infer

export const RenewWatchRequestSchema = type({}).describe('Renew an existing Watch for seven days.')

export type RenewWatchRequest = typeof RenewWatchRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/forms.body':
          'See, edit, create, and delete all your Google Forms forms',
        'https://www.googleapis.com/auth/forms.body.readonly': 'See all your Google Forms forms',
        'https://www.googleapis.com/auth/forms.responses.readonly':
          'See all responses to your Google Forms forms',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/forms.body':
          'See, edit, create, and delete all your Google Forms forms',
        'https://www.googleapis.com/auth/forms.body.readonly': 'See all your Google Forms forms',
        'https://www.googleapis.com/auth/forms.responses.readonly':
          'See all responses to your Google Forms forms',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1FormsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FormSchema['~standard'] },
  response: { '~standard': FormSchema['~standard'] },
})

export const getV1FormsFormIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FormSchema['~standard'] },
})

export const getV1FormsFormIdResponsesHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFormResponsesResponseSchema['~standard'] },
})

export const getV1FormsFormIdResponsesResponseIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string', responseId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FormResponseSchema['~standard'] },
})

export const getV1FormsFormIdWatchesHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWatchesResponseSchema['~standard'] },
})

export const postV1FormsFormIdWatchesHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateWatchRequestSchema['~standard'] },
  response: { '~standard': WatchSchema['~standard'] },
})

export const deleteV1FormsFormIdWatchesWatchIdHandler = defineHandler({
  param: { '~standard': type({ formId: 'string', watchId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1FormsFormIdWatchesWatchIdRenewHandler = defineHandler({
  param: { '~standard': type({ formId: 'string', watchId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RenewWatchRequestSchema['~standard'] },
  response: { '~standard': WatchSchema['~standard'] },
})

export const postV1FormsFormIdBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ formId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdateFormRequestSchema['~standard'] },
  response: { '~standard': BatchUpdateFormResponseSchema['~standard'] },
})
