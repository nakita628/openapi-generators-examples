import { t } from 'elysia'

export const FileUploadAnswerSchema = t.Object(
  {
    fileId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The ID of the Google Drive file.', readOnly: true }),
    ),
    fileName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The file name, as stored in Google Drive on upload.',
        readOnly: true,
      }),
    ),
    mimeType: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The MIME type of the file, as stored in Google Drive on upload.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Info for a single file submitted to a file upload question.' },
)

export const FileUploadAnswersSchema = t.Object(
  {
    answers: t.ReadonlyOptional(
      t.Array(FileUploadAnswerSchema, {
        description: 'Output only. All submitted files for a FileUpload question.',
        readOnly: true,
      }),
    ),
  },
  { description: 'All submitted files for a FileUpload question.' },
)

export const TextLinkSchema = t.Object(
  {
    displayText: t.Optional(t.String({ description: 'Required. Display text for the URI.' })),
    uri: t.Optional(t.String({ description: 'Required. The URI.' })),
  },
  { description: 'Link for text.' },
)

export const VideoLinkSchema = t.Object(
  {
    displayText: t.Optional(t.String({ description: 'Required. The display text for the link.' })),
    youtubeUri: t.Optional(t.String({ description: 'The URI of a YouTube video.' })),
  },
  { description: 'Link to a video.' },
)

export const ExtraMaterialSchema = t.Object(
  { link: t.Optional(TextLinkSchema), video: t.Optional(VideoLinkSchema) },
  { description: 'Supplementary material to the feedback.' },
)

export const FeedbackSchema = t.Object(
  {
    material: t.Optional(
      t.Array(ExtraMaterialSchema, {
        description:
          'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
      }),
    ),
    text: t.Optional(t.String({ description: 'Required. The main text of the feedback.' })),
  },
  { description: 'Feedback for a respondent about their response to a question.' },
)

export const GradeSchema = t.Object(
  {
    correct: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
        readOnly: true,
      }),
    ),
    feedback: t.ReadonlyOptional(FeedbackSchema),
    score: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. The numeric score awarded for the answer.',
        readOnly: true,
      }),
    ),
  },
  { description: "Grade information associated with a respondent's answer to a question." },
)

export const TextAnswerSchema = t.Object(
  {
    value: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An answer to a question represented as text.' },
)

export const TextAnswersSchema = t.Object(
  {
    answers: t.ReadonlyOptional(
      t.Array(TextAnswerSchema, {
        description:
          'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
        readOnly: true,
      }),
    ),
  },
  { description: "A question's answers as text." },
)

export const AnswerSchema = t.Object(
  {
    fileUploadAnswers: t.ReadonlyOptional(FileUploadAnswersSchema),
    grade: t.ReadonlyOptional(GradeSchema),
    questionId: t.ReadonlyOptional(
      t.String({
        description: "Output only. The question's ID. See also Question.question_id.",
        readOnly: true,
      }),
    ),
    textAnswers: t.ReadonlyOptional(TextAnswersSchema),
  },
  { description: 'The submitted answer for a question.' },
)

export const MediaPropertiesSchema = t.Object(
  {
    alignment: t.Optional(
      t.UnionEnum(['ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT', 'CENTER'], {
        description: 'Position of the media.',
        default: undefined,
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
      }),
    ),
  },
  { description: 'Properties of the media.' },
)

export const ImageSchema = t.Object(
  {
    altText: t.Optional(
      t.String({
        description: 'A description of the image that is shown on hover and read by screenreaders.',
      }),
    ),
    contentUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A URI from which you can download the image; this is valid only for a limited time.',
        readOnly: true,
      }),
    ),
    properties: t.Optional(MediaPropertiesSchema),
    sourceUri: t.Optional(
      t.String({
        description:
          'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
      }),
    ),
  },
  { description: 'Data representing an image.' },
)

export const ImageItemSchema = t.Object(
  { image: t.Optional(ImageSchema) },
  { description: 'An item containing an image.' },
)

export const PageBreakItemSchema = t.Object(
  {},
  {
    description:
      'A page break. The title and description of this item are shown at the top of the new page.',
  },
)

export const OptionSchema = t.Object(
  {
    goToAction: t.Optional(
      t.UnionEnum(['GO_TO_ACTION_UNSPECIFIED', 'NEXT_SECTION', 'RESTART_FORM', 'SUBMIT_FORM'], {
        description: 'Section navigation type.',
        default: undefined,
      }),
    ),
    goToSectionId: t.Optional(t.String({ description: 'Item ID of section header to go to.' })),
    image: t.Optional(ImageSchema),
    isOther: t.Optional(
      t.Boolean({
        description:
          'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
      }),
    ),
    value: t.Optional(t.String({ description: 'Required. The choice as presented to the user.' })),
  },
  { description: 'An option for a Choice question.' },
)

export const ChoiceQuestionSchema = t.Object(
  {
    options: t.Optional(
      t.Array(OptionSchema, {
        description: 'Required. List of options that a respondent must choose from.',
      }),
    ),
    shuffle: t.Optional(
      t.Boolean({
        description:
          "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['CHOICE_TYPE_UNSPECIFIED', 'RADIO', 'CHECKBOX', 'DROP_DOWN'], {
        description: 'Required. The type of choice question.',
        default: undefined,
      }),
    ),
  },
  { description: 'A radio/checkbox/dropdown question.' },
)

export const GridSchema = t.Object(
  {
    columns: t.Optional(ChoiceQuestionSchema),
    shuffleQuestions: t.Optional(
      t.Boolean({
        description:
          'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
      }),
    ),
  },
  {
    description:
      'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
  },
)

export const DateQuestionSchema = t.Object(
  {
    includeTime: t.Optional(
      t.Boolean({ description: 'Whether to include the time as part of the question.' }),
    ),
    includeYear: t.Optional(
      t.Boolean({ description: 'Whether to include the year as part of the question.' }),
    ),
  },
  { description: 'A date question. Date questions default to just month + day.' },
)

export const FileUploadQuestionSchema = t.Object(
  {
    folderId: t.Optional(
      t.String({
        description: 'Required. The ID of the Drive folder where uploaded files are stored.',
      }),
    ),
    maxFileSize: t.Optional(
      t.String({
        description:
          'Maximum number of bytes allowed for any single file uploaded to this question.',
      }),
    ),
    maxFiles: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of files that can be uploaded for this question in a single response.',
      }),
    ),
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FILE_TYPE_UNSPECIFIED',
            'ANY',
            'DOCUMENT',
            'PRESENTATION',
            'SPREADSHEET',
            'DRAWING',
            'PDF',
            'IMAGE',
            'VIDEO',
            'AUDIO',
          ],
          { default: undefined },
        ),
        { description: 'File types accepted by this question.' },
      ),
    ),
  },
  {
    description:
      'A file upload question. The API currently does not support creating file upload questions.',
  },
)

export const CorrectAnswerSchema = t.Object(
  {
    value: t.Optional(
      t.String({
        description:
          'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
      }),
    ),
  },
  {
    description:
      'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
  },
)

export const CorrectAnswersSchema = t.Object(
  {
    answers: t.Optional(
      t.Array(CorrectAnswerSchema, {
        description:
          'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
      }),
    ),
  },
  { description: 'The answer key for a question.' },
)

export const GradingSchema = t.Object(
  {
    correctAnswers: t.Optional(CorrectAnswersSchema),
    generalFeedback: t.Optional(FeedbackSchema),
    pointValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
      }),
    ),
    whenRight: t.Optional(FeedbackSchema),
    whenWrong: t.Optional(FeedbackSchema),
  },
  { description: 'Grading for a single question' },
)

export const RowQuestionSchema = t.Object(
  {
    title: t.Optional(
      t.String({ description: 'Required. The title for the single row in the QuestionGroupItem.' }),
    ),
  },
  { description: 'Configuration for a question that is part of a question group.' },
)

export const ScaleQuestionSchema = t.Object(
  {
    high: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The highest possible value for the scale.',
      }),
    ),
    highLabel: t.Optional(
      t.String({ description: 'The label to display describing the highest point on the scale.' }),
    ),
    low: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The lowest possible value for the scale.',
      }),
    ),
    lowLabel: t.Optional(
      t.String({ description: 'The label to display describing the lowest point on the scale.' }),
    ),
  },
  { description: 'A scale question. The user has a range of numeric values to choose from.' },
)

export const TextQuestionSchema = t.Object(
  {
    paragraph: t.Optional(
      t.Boolean({
        description:
          'Whether the question is a paragraph question or not. If not, the question is a short text question.',
      }),
    ),
  },
  { description: 'A text-based question.' },
)

export const TimeQuestionSchema = t.Object(
  {
    duration: t.Optional(
      t.Boolean({
        description:
          '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
      }),
    ),
  },
  { description: 'A time question.' },
)

export const QuestionSchema = t.Object(
  {
    choiceQuestion: t.Optional(ChoiceQuestionSchema),
    dateQuestion: t.Optional(DateQuestionSchema),
    fileUploadQuestion: t.Optional(FileUploadQuestionSchema),
    grading: t.Optional(GradingSchema),
    questionId: t.Optional(
      t.String({
        description:
          'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      }),
    ),
    required: t.Optional(
      t.Boolean({
        description:
          'Whether the question must be answered in order for a respondent to submit their response.',
      }),
    ),
    rowQuestion: t.Optional(RowQuestionSchema),
    scaleQuestion: t.Optional(ScaleQuestionSchema),
    textQuestion: t.Optional(TextQuestionSchema),
    timeQuestion: t.Optional(TimeQuestionSchema),
  },
  { description: 'Any question. The specific type of question is known by its `kind`.' },
)

export const QuestionGroupItemSchema = t.Object(
  {
    grid: t.Optional(GridSchema),
    image: t.Optional(ImageSchema),
    questions: t.Optional(
      t.Array(QuestionSchema, {
        description:
          'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
      }),
    ),
  },
  { description: 'Defines a question that comprises multiple questions grouped together.' },
)

export const QuestionItemSchema = t.Object(
  { image: t.Optional(ImageSchema), question: t.Optional(QuestionSchema) },
  { description: 'A form item containing a single question.' },
)

export const TextItemSchema = t.Object({}, { description: 'A text item.' })

export const VideoSchema = t.Object(
  {
    properties: t.Optional(MediaPropertiesSchema),
    youtubeUri: t.Optional(t.String({ description: 'Required. A YouTube URI.' })),
  },
  { description: 'Data representing a video.' },
)

export const VideoItemSchema = t.Object(
  {
    caption: t.Optional(t.String({ description: 'The text displayed below the video.' })),
    video: t.Optional(VideoSchema),
  },
  { description: 'An item containing a video.' },
)

export const ItemSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the item.' })),
    imageItem: t.Optional(ImageItemSchema),
    itemId: t.Optional(
      t.String({
        description:
          'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      }),
    ),
    pageBreakItem: t.Optional(PageBreakItemSchema),
    questionGroupItem: t.Optional(QuestionGroupItemSchema),
    questionItem: t.Optional(QuestionItemSchema),
    textItem: t.Optional(TextItemSchema),
    title: t.Optional(t.String({ description: 'The title of the item.' })),
    videoItem: t.Optional(VideoItemSchema),
  },
  { description: 'A single item of the form. `kind` defines which kind of item it is.' },
)

export const LocationSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
      }),
    ),
  },
  { description: 'A specific location in a form.' },
)

export const CreateItemRequestSchema = t.Object(
  { item: t.Optional(ItemSchema), location: t.Optional(LocationSchema) },
  { description: 'Create an item in a form.' },
)

export const DeleteItemRequestSchema = t.Object(
  { location: t.Optional(LocationSchema) },
  { description: 'Delete an item in a form.' },
)

export const MoveItemRequestSchema = t.Object(
  { newLocation: t.Optional(LocationSchema), originalLocation: t.Optional(LocationSchema) },
  { description: 'Move an item in a form.' },
)

export const InfoSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the form.' })),
    documentTitle: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
        readOnly: true,
      }),
    ),
    title: t.Optional(
      t.String({ description: 'Required. The title of the form which is visible to responders.' }),
    ),
  },
  { description: 'The general information for a form.' },
)

export const UpdateFormInfoRequestSchema = t.Object(
  {
    info: t.Optional(InfoSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      }),
    ),
  },
  { description: "Update Form's Info." },
)

export const UpdateItemRequestSchema = t.Object(
  {
    item: t.Optional(ItemSchema),
    location: t.Optional(LocationSchema),
    updateMask: t.Optional(
      t.String({ description: 'Required. Only values named in this mask are changed.' }),
    ),
  },
  { description: 'Update an item in a form.' },
)

export const QuizSettingsSchema = t.Object(
  {
    isQuiz: t.Optional(
      t.Boolean({
        description:
          'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
      }),
    ),
  },
  {
    description:
      'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
  },
)

export const FormSettingsSchema = t.Object(
  { quizSettings: t.Optional(QuizSettingsSchema) },
  { description: "A form's settings." },
)

export const UpdateSettingsRequestSchema = t.Object(
  {
    settings: t.Optional(FormSettingsSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      }),
    ),
  },
  { description: "Update Form's FormSettings." },
)

export const RequestSchema = t.Object(
  {
    createItem: t.Optional(CreateItemRequestSchema),
    deleteItem: t.Optional(DeleteItemRequestSchema),
    moveItem: t.Optional(MoveItemRequestSchema),
    updateFormInfo: t.Optional(UpdateFormInfoRequestSchema),
    updateItem: t.Optional(UpdateItemRequestSchema),
    updateSettings: t.Optional(UpdateSettingsRequestSchema),
  },
  { description: 'The kinds of update requests that can be made.' },
)

export const WriteControlSchema = t.Object(
  {
    requiredRevisionId: t.Optional(
      t.String({
        description:
          'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
      }),
    ),
    targetRevisionId: t.Optional(
      t.String({
        description:
          'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
      }),
    ),
  },
  { description: 'Provides control over how write requests are executed.' },
)

export const BatchUpdateFormRequestSchema = t.Object(
  {
    includeFormInResponse: t.Optional(
      t.Boolean({
        description: 'Whether to return an updated version of the model in the response.',
      }),
    ),
    requests: t.Optional(
      t.Array(RequestSchema, { description: 'Required. The update requests of this batch.' }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  {
    description:
      'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
  },
)

export const FormSchema = t.Object(
  {
    formId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The form ID.', readOnly: true }),
    ),
    info: t.Optional(InfoSchema),
    items: t.Optional(
      t.Array(ItemSchema, {
        description:
          "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
      }),
    ),
    linkedSheetId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
        readOnly: true,
      }),
    ),
    responderUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
        readOnly: true,
      }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
        readOnly: true,
      }),
    ),
    settings: t.Optional(FormSettingsSchema),
  },
  {
    description:
      'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
  },
)

export const CreateItemResponseSchema = t.Object(
  {
    itemId: t.Optional(t.String({ description: 'The ID of the created item.' })),
    questionId: t.Optional(
      t.Array(t.String(), {
        description:
          'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
      }),
    ),
  },
  { description: 'The result of creating an item.' },
)

export const ResponseSchema = t.Object(
  { createItem: t.Optional(CreateItemResponseSchema) },
  { description: 'A single response from an update.' },
)

export const BatchUpdateFormResponseSchema = t.Object(
  {
    form: t.Optional(FormSchema),
    replies: t.Optional(
      t.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
      }),
    ),
    writeControl: t.Optional(WriteControlSchema),
  },
  { description: 'Response to a BatchUpdateFormRequest.' },
)

export const CloudPubsubTopicSchema = t.Object(
  {
    topicName: t.Optional(
      t.String({
        description:
          'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
      }),
    ),
  },
  { description: 'A Pub/Sub topic.' },
)

export const WatchTargetSchema = t.Object(
  { topic: t.Optional(CloudPubsubTopicSchema) },
  { description: 'The target for notification delivery.' },
)

export const WatchSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Timestamp of when this was created.', readOnly: true }),
    ),
    errorType: t.ReadonlyOptional(
      t.UnionEnum(
        ['ERROR_TYPE_UNSPECIFIED', 'PROJECT_NOT_AUTHORIZED', 'NO_USER_ACCESS', 'OTHER_ERRORS'],
        {
          description:
            'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    eventType: t.Optional(
      t.UnionEnum(['EVENT_TYPE_UNSPECIFIED', 'SCHEMA', 'RESPONSES'], {
        description: 'Required. Which event type to watch for.',
        default: undefined,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED'], {
        description:
          'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    target: t.Optional(WatchTargetSchema),
  },
  {
    description:
      "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
  },
)

export const CreateWatchRequestSchema = t.Object(
  {
    watch: t.Optional(WatchSchema),
    watchId: t.Optional(
      t.String({
        description:
          'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
      }),
    ),
  },
  { description: 'Create a new watch.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FormResponseSchema = t.Object(
  {
    answers: t.ReadonlyOptional(
      t.Record(t.String(), AnswerSchema, {
        description: 'Output only. The actual answers to the questions, keyed by question_id.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp for the first time the response was submitted.',
        readOnly: true,
      }),
    ),
    formId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The form ID.', readOnly: true }),
    ),
    lastSubmittedTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
        readOnly: true,
      }),
    ),
    respondentEmail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The email address (if collected) for the respondent.',
        readOnly: true,
      }),
    ),
    responseId: t.ReadonlyOptional(
      t.String({ description: 'Output only. The response ID.', readOnly: true }),
    ),
    totalScore: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A form response.' },
)

export const ListFormResponsesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
      }),
    ),
    responses: t.Optional(
      t.Array(FormResponseSchema, {
        description:
          'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
      }),
    ),
  },
  { description: 'Response to a ListFormResponsesRequest.' },
)

export const ListWatchesResponseSchema = t.Object(
  { watches: t.Optional(t.Array(WatchSchema, { description: 'The returned watches.' })) },
  { description: 'The response of a ListWatchesRequest.' },
)

export const RenewWatchRequestSchema = t.Object(
  {},
  { description: 'Renew an existing Watch for seven days.' },
)
