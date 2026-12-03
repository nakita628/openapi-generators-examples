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

export const FileUploadAnswerSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.String({ description: 'Output only. The ID of the Google Drive file.', readOnly: true }),
    ),
    fileName: Type.Optional(
      Type.String({
        description: 'Output only. The file name, as stored in Google Drive on upload.',
        readOnly: true,
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description: 'Output only. The MIME type of the file, as stored in Google Drive on upload.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FileUploadAnswer',
    description: 'Info for a single file submitted to a file upload question.',
  },
)

export type FileUploadAnswer = Static<typeof FileUploadAnswerSchema>

export const FileUploadAnswersSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Array(FileUploadAnswerSchema, {
        description: 'Output only. All submitted files for a FileUpload question.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'FileUploadAnswers', description: 'All submitted files for a FileUpload question.' },
)

export type FileUploadAnswers = Static<typeof FileUploadAnswersSchema>

export const TextLinkSchema = Type.Object(
  {
    displayText: Type.Optional(Type.String({ description: 'Required. Display text for the URI.' })),
    uri: Type.Optional(Type.String({ description: 'Required. The URI.' })),
  },
  { ref: 'TextLink', description: 'Link for text.' },
)

export type TextLink = Static<typeof TextLinkSchema>

export const VideoLinkSchema = Type.Object(
  {
    displayText: Type.Optional(
      Type.String({ description: 'Required. The display text for the link.' }),
    ),
    youtubeUri: Type.Optional(Type.String({ description: 'The URI of a YouTube video.' })),
  },
  { ref: 'VideoLink', description: 'Link to a video.' },
)

export type VideoLink = Static<typeof VideoLinkSchema>

export const ExtraMaterialSchema = Type.Object(
  { link: Type.Optional(TextLinkSchema), video: Type.Optional(VideoLinkSchema) },
  { ref: 'ExtraMaterial', description: 'Supplementary material to the feedback.' },
)

export type ExtraMaterial = Static<typeof ExtraMaterialSchema>

export const FeedbackSchema = Type.Object(
  {
    material: Type.Optional(
      Type.Array(ExtraMaterialSchema, {
        description:
          'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'Required. The main text of the feedback.' })),
  },
  { ref: 'Feedback', description: 'Feedback for a respondent about their response to a question.' },
)

export type Feedback = Static<typeof FeedbackSchema>

export const GradeSchema = Type.Object(
  {
    correct: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
        readOnly: true,
      }),
    ),
    feedback: Type.Optional(FeedbackSchema),
    score: Type.Optional(
      Type.Number({
        description: 'Output only. The numeric score awarded for the answer.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Grade',
    description: "Grade information associated with a respondent's answer to a question.",
  },
)

export type Grade = Static<typeof GradeSchema>

export const TextAnswerSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TextAnswer', description: 'An answer to a question represented as text.' },
)

export type TextAnswer = Static<typeof TextAnswerSchema>

export const TextAnswersSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Array(TextAnswerSchema, {
        description:
          'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TextAnswers', description: "A question's answers as text." },
)

export type TextAnswers = Static<typeof TextAnswersSchema>

export const AnswerSchema = Type.Object(
  {
    fileUploadAnswers: Type.Optional(FileUploadAnswersSchema),
    grade: Type.Optional(GradeSchema),
    questionId: Type.Optional(
      Type.String({
        description: "Output only. The question's ID. See also Question.question_id.",
        readOnly: true,
      }),
    ),
    textAnswers: Type.Optional(TextAnswersSchema),
  },
  { ref: 'Answer', description: 'The submitted answer for a question.' },
)

export type Answer = Static<typeof AnswerSchema>

export const MediaPropertiesSchema = Type.Object(
  {
    alignment: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALIGNMENT_UNSPECIFIED'),
          Type.Literal('LEFT'),
          Type.Literal('RIGHT'),
          Type.Literal('CENTER'),
        ],
        { description: 'Position of the media.' },
      ),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
      }),
    ),
  },
  { ref: 'MediaProperties', description: 'Properties of the media.' },
)

export type MediaProperties = Static<typeof MediaPropertiesSchema>

export const ImageSchema = Type.Object(
  {
    altText: Type.Optional(
      Type.String({
        description: 'A description of the image that is shown on hover and read by screenreaders.',
      }),
    ),
    contentUri: Type.Optional(
      Type.String({
        description:
          'Output only. A URI from which you can download the image; this is valid only for a limited time.',
        readOnly: true,
      }),
    ),
    properties: Type.Optional(MediaPropertiesSchema),
    sourceUri: Type.Optional(
      Type.String({
        description:
          'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
      }),
    ),
  },
  { ref: 'Image', description: 'Data representing an image.' },
)

export type Image = Static<typeof ImageSchema>

export const ImageItemSchema = Type.Object(
  { image: Type.Optional(ImageSchema) },
  { ref: 'ImageItem', description: 'An item containing an image.' },
)

export type ImageItem = Static<typeof ImageItemSchema>

export const PageBreakItemSchema = Type.Object(
  {},
  {
    ref: 'PageBreakItem',
    description:
      'A page break. The title and description of this item are shown at the top of the new page.',
  },
)

export type PageBreakItem = Static<typeof PageBreakItemSchema>

export const OptionSchema = Type.Object(
  {
    goToAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('GO_TO_ACTION_UNSPECIFIED'),
          Type.Literal('NEXT_SECTION'),
          Type.Literal('RESTART_FORM'),
          Type.Literal('SUBMIT_FORM'),
        ],
        { description: 'Section navigation type.' },
      ),
    ),
    goToSectionId: Type.Optional(
      Type.String({ description: 'Item ID of section header to go to.' }),
    ),
    image: Type.Optional(ImageSchema),
    isOther: Type.Optional(
      Type.Boolean({
        description:
          'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'Required. The choice as presented to the user.' }),
    ),
  },
  { ref: 'Option', description: 'An option for a Choice question.' },
)

export type Option = Static<typeof OptionSchema>

export const ChoiceQuestionSchema = Type.Object(
  {
    options: Type.Optional(
      Type.Array(OptionSchema, {
        description: 'Required. List of options that a respondent must choose from.',
      }),
    ),
    shuffle: Type.Optional(
      Type.Boolean({
        description:
          "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHOICE_TYPE_UNSPECIFIED'),
          Type.Literal('RADIO'),
          Type.Literal('CHECKBOX'),
          Type.Literal('DROP_DOWN'),
        ],
        { description: 'Required. The type of choice question.' },
      ),
    ),
  },
  { ref: 'ChoiceQuestion', description: 'A radio/checkbox/dropdown question.' },
)

export type ChoiceQuestion = Static<typeof ChoiceQuestionSchema>

export const GridSchema = Type.Object(
  {
    columns: Type.Optional(ChoiceQuestionSchema),
    shuffleQuestions: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
      }),
    ),
  },
  {
    ref: 'Grid',
    description:
      'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
  },
)

export type Grid = Static<typeof GridSchema>

export const DateQuestionSchema = Type.Object(
  {
    includeTime: Type.Optional(
      Type.Boolean({ description: 'Whether to include the time as part of the question.' }),
    ),
    includeYear: Type.Optional(
      Type.Boolean({ description: 'Whether to include the year as part of the question.' }),
    ),
  },
  {
    ref: 'DateQuestion',
    description: 'A date question. Date questions default to just month + day.',
  },
)

export type DateQuestion = Static<typeof DateQuestionSchema>

export const FileUploadQuestionSchema = Type.Object(
  {
    folderId: Type.Optional(
      Type.String({
        description: 'Required. The ID of the Drive folder where uploaded files are stored.',
      }),
    ),
    maxFileSize: Type.Optional(
      Type.String({
        description:
          'Maximum number of bytes allowed for any single file uploaded to this question.',
      }),
    ),
    maxFiles: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of files that can be uploaded for this question in a single response.',
      }),
    ),
    types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FILE_TYPE_UNSPECIFIED'),
          Type.Literal('ANY'),
          Type.Literal('DOCUMENT'),
          Type.Literal('PRESENTATION'),
          Type.Literal('SPREADSHEET'),
          Type.Literal('DRAWING'),
          Type.Literal('PDF'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('AUDIO'),
        ]),
        { description: 'File types accepted by this question.' },
      ),
    ),
  },
  {
    ref: 'FileUploadQuestion',
    description:
      'A file upload question. The API currently does not support creating file upload questions.',
  },
)

export type FileUploadQuestion = Static<typeof FileUploadQuestionSchema>

export const CorrectAnswerSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
      }),
    ),
  },
  {
    ref: 'CorrectAnswer',
    description:
      'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
  },
)

export type CorrectAnswer = Static<typeof CorrectAnswerSchema>

export const CorrectAnswersSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Array(CorrectAnswerSchema, {
        description:
          'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
      }),
    ),
  },
  { ref: 'CorrectAnswers', description: 'The answer key for a question.' },
)

export type CorrectAnswers = Static<typeof CorrectAnswersSchema>

export const GradingSchema = Type.Object(
  {
    correctAnswers: Type.Optional(CorrectAnswersSchema),
    generalFeedback: Type.Optional(FeedbackSchema),
    pointValue: Type.Optional(
      Type.Integer({
        description:
          'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
      }),
    ),
    whenRight: Type.Optional(FeedbackSchema),
    whenWrong: Type.Optional(FeedbackSchema),
  },
  { ref: 'Grading', description: 'Grading for a single question' },
)

export type Grading = Static<typeof GradingSchema>

export const RowQuestionSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'Required. The title for the single row in the QuestionGroupItem.',
      }),
    ),
  },
  {
    ref: 'RowQuestion',
    description: 'Configuration for a question that is part of a question group.',
  },
)

export type RowQuestion = Static<typeof RowQuestionSchema>

export const ScaleQuestionSchema = Type.Object(
  {
    high: Type.Optional(
      Type.Integer({ description: 'Required. The highest possible value for the scale.' }),
    ),
    highLabel: Type.Optional(
      Type.String({
        description: 'The label to display describing the highest point on the scale.',
      }),
    ),
    low: Type.Optional(
      Type.Integer({ description: 'Required. The lowest possible value for the scale.' }),
    ),
    lowLabel: Type.Optional(
      Type.String({
        description: 'The label to display describing the lowest point on the scale.',
      }),
    ),
  },
  {
    ref: 'ScaleQuestion',
    description: 'A scale question. The user has a range of numeric values to choose from.',
  },
)

export type ScaleQuestion = Static<typeof ScaleQuestionSchema>

export const TextQuestionSchema = Type.Object(
  {
    paragraph: Type.Optional(
      Type.Boolean({
        description:
          'Whether the question is a paragraph question or not. If not, the question is a short text question.',
      }),
    ),
  },
  { ref: 'TextQuestion', description: 'A text-based question.' },
)

export type TextQuestion = Static<typeof TextQuestionSchema>

export const TimeQuestionSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Boolean({
        description:
          '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
      }),
    ),
  },
  { ref: 'TimeQuestion', description: 'A time question.' },
)

export type TimeQuestion = Static<typeof TimeQuestionSchema>

export const QuestionSchema = Type.Object(
  {
    choiceQuestion: Type.Optional(ChoiceQuestionSchema),
    dateQuestion: Type.Optional(DateQuestionSchema),
    fileUploadQuestion: Type.Optional(FileUploadQuestionSchema),
    grading: Type.Optional(GradingSchema),
    questionId: Type.Optional(
      Type.String({
        description:
          'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Whether the question must be answered in order for a respondent to submit their response.',
      }),
    ),
    rowQuestion: Type.Optional(RowQuestionSchema),
    scaleQuestion: Type.Optional(ScaleQuestionSchema),
    textQuestion: Type.Optional(TextQuestionSchema),
    timeQuestion: Type.Optional(TimeQuestionSchema),
  },
  {
    ref: 'Question',
    description: 'Any question. The specific type of question is known by its `kind`.',
  },
)

export type Question = Static<typeof QuestionSchema>

export const QuestionGroupItemSchema = Type.Object(
  {
    grid: Type.Optional(GridSchema),
    image: Type.Optional(ImageSchema),
    questions: Type.Optional(
      Type.Array(QuestionSchema, {
        description:
          'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
      }),
    ),
  },
  {
    ref: 'QuestionGroupItem',
    description: 'Defines a question that comprises multiple questions grouped together.',
  },
)

export type QuestionGroupItem = Static<typeof QuestionGroupItemSchema>

export const QuestionItemSchema = Type.Object(
  { image: Type.Optional(ImageSchema), question: Type.Optional(QuestionSchema) },
  { ref: 'QuestionItem', description: 'A form item containing a single question.' },
)

export type QuestionItem = Static<typeof QuestionItemSchema>

export const TextItemSchema = Type.Object({}, { ref: 'TextItem', description: 'A text item.' })

export type TextItem = Static<typeof TextItemSchema>

export const VideoSchema = Type.Object(
  {
    properties: Type.Optional(MediaPropertiesSchema),
    youtubeUri: Type.Optional(Type.String({ description: 'Required. A YouTube URI.' })),
  },
  { ref: 'Video', description: 'Data representing a video.' },
)

export type Video = Static<typeof VideoSchema>

export const VideoItemSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ description: 'The text displayed below the video.' })),
    video: Type.Optional(VideoSchema),
  },
  { ref: 'VideoItem', description: 'An item containing a video.' },
)

export type VideoItem = Static<typeof VideoItemSchema>

export const ItemSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the item.' })),
    imageItem: Type.Optional(ImageItemSchema),
    itemId: Type.Optional(
      Type.String({
        description:
          'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      }),
    ),
    pageBreakItem: Type.Optional(PageBreakItemSchema),
    questionGroupItem: Type.Optional(QuestionGroupItemSchema),
    questionItem: Type.Optional(QuestionItemSchema),
    textItem: Type.Optional(TextItemSchema),
    title: Type.Optional(Type.String({ description: 'The title of the item.' })),
    videoItem: Type.Optional(VideoItemSchema),
  },
  {
    ref: 'Item',
    description: 'A single item of the form. `kind` defines which kind of item it is.',
  },
)

export type Item = Static<typeof ItemSchema>

export const LocationSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({
        description:
          'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
      }),
    ),
  },
  { ref: 'Location', description: 'A specific location in a form.' },
)

export type Location = Static<typeof LocationSchema>

export const CreateItemRequestSchema = Type.Object(
  { item: Type.Optional(ItemSchema), location: Type.Optional(LocationSchema) },
  { ref: 'CreateItemRequest', description: 'Create an item in a form.' },
)

export type CreateItemRequest = Static<typeof CreateItemRequestSchema>

export const DeleteItemRequestSchema = Type.Object(
  { location: Type.Optional(LocationSchema) },
  { ref: 'DeleteItemRequest', description: 'Delete an item in a form.' },
)

export type DeleteItemRequest = Static<typeof DeleteItemRequestSchema>

export const MoveItemRequestSchema = Type.Object(
  { newLocation: Type.Optional(LocationSchema), originalLocation: Type.Optional(LocationSchema) },
  { ref: 'MoveItemRequest', description: 'Move an item in a form.' },
)

export type MoveItemRequest = Static<typeof MoveItemRequestSchema>

export const InfoSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the form.' })),
    documentTitle: Type.Optional(
      Type.String({
        description:
          'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Required. The title of the form which is visible to responders.',
      }),
    ),
  },
  { ref: 'Info', description: 'The general information for a form.' },
)

export type Info = Static<typeof InfoSchema>

export const UpdateFormInfoRequestSchema = Type.Object(
  {
    info: Type.Optional(InfoSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      }),
    ),
  },
  { ref: 'UpdateFormInfoRequest', description: "Update Form's Info." },
)

export type UpdateFormInfoRequest = Static<typeof UpdateFormInfoRequestSchema>

export const UpdateItemRequestSchema = Type.Object(
  {
    item: Type.Optional(ItemSchema),
    location: Type.Optional(LocationSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Required. Only values named in this mask are changed.' }),
    ),
  },
  { ref: 'UpdateItemRequest', description: 'Update an item in a form.' },
)

export type UpdateItemRequest = Static<typeof UpdateItemRequestSchema>

export const QuizSettingsSchema = Type.Object(
  {
    isQuiz: Type.Optional(
      Type.Boolean({
        description:
          'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
      }),
    ),
  },
  {
    ref: 'QuizSettings',
    description:
      'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
  },
)

export type QuizSettings = Static<typeof QuizSettingsSchema>

export const FormSettingsSchema = Type.Object(
  { quizSettings: Type.Optional(QuizSettingsSchema) },
  { ref: 'FormSettings', description: "A form's settings." },
)

export type FormSettings = Static<typeof FormSettingsSchema>

export const UpdateSettingsRequestSchema = Type.Object(
  {
    settings: Type.Optional(FormSettingsSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      }),
    ),
  },
  { ref: 'UpdateSettingsRequest', description: "Update Form's FormSettings." },
)

export type UpdateSettingsRequest = Static<typeof UpdateSettingsRequestSchema>

export const RequestSchema = Type.Object(
  {
    createItem: Type.Optional(CreateItemRequestSchema),
    deleteItem: Type.Optional(DeleteItemRequestSchema),
    moveItem: Type.Optional(MoveItemRequestSchema),
    updateFormInfo: Type.Optional(UpdateFormInfoRequestSchema),
    updateItem: Type.Optional(UpdateItemRequestSchema),
    updateSettings: Type.Optional(UpdateSettingsRequestSchema),
  },
  { ref: 'Request', description: 'The kinds of update requests that can be made.' },
)

export type Request = Static<typeof RequestSchema>

export const WriteControlSchema = Type.Object(
  {
    requiredRevisionId: Type.Optional(
      Type.String({
        description:
          'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
      }),
    ),
    targetRevisionId: Type.Optional(
      Type.String({
        description:
          'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
      }),
    ),
  },
  { ref: 'WriteControl', description: 'Provides control over how write requests are executed.' },
)

export type WriteControl = Static<typeof WriteControlSchema>

export const BatchUpdateFormRequestSchema = Type.Object(
  {
    includeFormInResponse: Type.Optional(
      Type.Boolean({
        description: 'Whether to return an updated version of the model in the response.',
      }),
    ),
    requests: Type.Optional(
      Type.Array(RequestSchema, { description: 'Required. The update requests of this batch.' }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  {
    ref: 'BatchUpdateFormRequest',
    description:
      'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
  },
)

export type BatchUpdateFormRequest = Static<typeof BatchUpdateFormRequestSchema>

export const FormSchema = Type.Object(
  {
    formId: Type.Optional(
      Type.String({ description: 'Output only. The form ID.', readOnly: true }),
    ),
    info: Type.Optional(InfoSchema),
    items: Type.Optional(
      Type.Array(ItemSchema, {
        description:
          "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
      }),
    ),
    linkedSheetId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
        readOnly: true,
      }),
    ),
    responderUri: Type.Optional(
      Type.String({
        description:
          'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
        readOnly: true,
      }),
    ),
    settings: Type.Optional(FormSettingsSchema),
  },
  {
    ref: 'Form',
    description:
      'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
  },
)

export type Form = Static<typeof FormSchema>

export const CreateItemResponseSchema = Type.Object(
  {
    itemId: Type.Optional(Type.String({ description: 'The ID of the created item.' })),
    questionId: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
      }),
    ),
  },
  { ref: 'CreateItemResponse', description: 'The result of creating an item.' },
)

export type CreateItemResponse = Static<typeof CreateItemResponseSchema>

export const ResponseSchema = Type.Object(
  { createItem: Type.Optional(CreateItemResponseSchema) },
  { ref: 'Response', description: 'A single response from an update.' },
)

export type Response = Static<typeof ResponseSchema>

export const BatchUpdateFormResponseSchema = Type.Object(
  {
    form: Type.Optional(FormSchema),
    replies: Type.Optional(
      Type.Array(ResponseSchema, {
        description:
          'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
      }),
    ),
    writeControl: Type.Optional(WriteControlSchema),
  },
  { ref: 'BatchUpdateFormResponse', description: 'Response to a BatchUpdateFormRequest.' },
)

export type BatchUpdateFormResponse = Static<typeof BatchUpdateFormResponseSchema>

export const CloudPubsubTopicSchema = Type.Object(
  {
    topicName: Type.Optional(
      Type.String({
        description:
          'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
      }),
    ),
  },
  { ref: 'CloudPubsubTopic', description: 'A Pub/Sub topic.' },
)

export type CloudPubsubTopic = Static<typeof CloudPubsubTopicSchema>

export const WatchTargetSchema = Type.Object(
  { topic: Type.Optional(CloudPubsubTopicSchema) },
  { ref: 'WatchTarget', description: 'The target for notification delivery.' },
)

export type WatchTarget = Static<typeof WatchTargetSchema>

export const WatchSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when this was created.',
        readOnly: true,
      }),
    ),
    errorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('PROJECT_NOT_AUTHORIZED'),
          Type.Literal('NO_USER_ACCESS'),
          Type.Literal('OTHER_ERRORS'),
        ],
        {
          description:
            'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
          readOnly: true,
        },
      ),
    ),
    eventType: Type.Optional(
      Type.Union(
        [Type.Literal('EVENT_TYPE_UNSPECIFIED'), Type.Literal('SCHEMA'), Type.Literal('RESPONSES')],
        { description: 'Required. Which event type to watch for.' },
      ),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('SUSPENDED')],
        {
          description:
            'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
          readOnly: true,
        },
      ),
    ),
    target: Type.Optional(WatchTargetSchema),
  },
  {
    ref: 'Watch',
    description:
      "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
  },
)

export type Watch = Static<typeof WatchSchema>

export const CreateWatchRequestSchema = Type.Object(
  {
    watch: Type.Optional(WatchSchema),
    watchId: Type.Optional(
      Type.String({
        description:
          'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
      }),
    ),
  },
  { ref: 'CreateWatchRequest', description: 'Create a new watch.' },
)

export type CreateWatchRequest = Static<typeof CreateWatchRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FormResponseSchema = Type.Object(
  {
    answers: Type.Optional(
      Type.Record(Type.String(), AnswerSchema, {
        description: 'Output only. The actual answers to the questions, keyed by question_id.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp for the first time the response was submitted.',
        readOnly: true,
      }),
    ),
    formId: Type.Optional(
      Type.String({ description: 'Output only. The form ID.', readOnly: true }),
    ),
    lastSubmittedTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
        readOnly: true,
      }),
    ),
    respondentEmail: Type.Optional(
      Type.String({
        description: 'Output only. The email address (if collected) for the respondent.',
        readOnly: true,
      }),
    ),
    responseId: Type.Optional(
      Type.String({ description: 'Output only. The response ID.', readOnly: true }),
    ),
    totalScore: Type.Optional(
      Type.Number({
        description:
          'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'FormResponse', description: 'A form response.' },
)

export type FormResponse = Static<typeof FormResponseSchema>

export const ListFormResponsesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
      }),
    ),
    responses: Type.Optional(
      Type.Array(FormResponseSchema, {
        description:
          'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
      }),
    ),
  },
  { ref: 'ListFormResponsesResponse', description: 'Response to a ListFormResponsesRequest.' },
)

export type ListFormResponsesResponse = Static<typeof ListFormResponsesResponseSchema>

export const ListWatchesResponseSchema = Type.Object(
  { watches: Type.Optional(Type.Array(WatchSchema, { description: 'The returned watches.' })) },
  { ref: 'ListWatchesResponse', description: 'The response of a ListWatchesRequest.' },
)

export type ListWatchesResponse = Static<typeof ListWatchesResponseSchema>

export const RenewWatchRequestSchema = Type.Object(
  {},
  { ref: 'RenewWatchRequest', description: 'Renew an existing Watch for seven days.' },
)

export type RenewWatchRequest = Static<typeof RenewWatchRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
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
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
