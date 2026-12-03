import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const FileUploadAnswerSchema = Schema.Struct({
  fileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of the Google Drive file.',
      readOnly: true,
    }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The file name, as stored in Google Drive on upload.',
      readOnly: true,
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The MIME type of the file, as stored in Google Drive on upload.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Info for a single file submitted to a file upload question.' })

export type FileUploadAnswer = Schema.Schema.Type<typeof FileUploadAnswerSchema>

export const FileUploadAnswersSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(FileUploadAnswerSchema).annotate({
      description: 'Output only. All submitted files for a FileUpload question.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'All submitted files for a FileUpload question.' })

export type FileUploadAnswers = Schema.Schema.Type<typeof FileUploadAnswersSchema>

export const TextLinkSchema = Schema.Struct({
  displayText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Display text for the URI.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The URI.' })),
}).annotate({ description: 'Link for text.' })

export type TextLink = Schema.Schema.Type<typeof TextLinkSchema>

export const VideoLinkSchema = Schema.Struct({
  displayText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The display text for the link.' }),
  ),
  youtubeUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of a YouTube video.' }),
  ),
}).annotate({ description: 'Link to a video.' })

export type VideoLink = Schema.Schema.Type<typeof VideoLinkSchema>

export const ExtraMaterialSchema = Schema.Struct({
  link: Schema.optionalKey(TextLinkSchema.annotate({ description: 'Text feedback.' })),
  video: Schema.optionalKey(VideoLinkSchema.annotate({ description: 'Video feedback.' })),
}).annotate({ description: 'Supplementary material to the feedback.' })

export type ExtraMaterial = Schema.Schema.Type<typeof ExtraMaterialSchema>

export const FeedbackSchema = Schema.Struct({
  material: Schema.optionalKey(
    Schema.Array(ExtraMaterialSchema).annotate({
      description:
        'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The main text of the feedback.' }),
  ),
}).annotate({ description: 'Feedback for a respondent about their response to a question.' })

export type Feedback = Schema.Schema.Type<typeof FeedbackSchema>

export const GradeSchema = Schema.Struct({
  correct: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
      readOnly: true,
    }),
  ),
  feedback: Schema.optionalKey(
    FeedbackSchema.annotate({
      description: 'Output only. Additional feedback given for an answer.',
      readOnly: true,
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. The numeric score awarded for the answer.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: "Grade information associated with a respondent's answer to a question.",
})

export type Grade = Schema.Schema.Type<typeof GradeSchema>

export const TextAnswerSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An answer to a question represented as text.' })

export type TextAnswer = Schema.Schema.Type<typeof TextAnswerSchema>

export const TextAnswersSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(TextAnswerSchema).annotate({
      description:
        'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "A question's answers as text." })

export type TextAnswers = Schema.Schema.Type<typeof TextAnswersSchema>

export const AnswerSchema = Schema.Struct({
  fileUploadAnswers: Schema.optionalKey(
    FileUploadAnswersSchema.annotate({
      description: 'Output only. The answers to a file upload question.',
      readOnly: true,
    }),
  ),
  grade: Schema.optionalKey(
    GradeSchema.annotate({
      description: 'Output only. The grade for the answer if the form was a quiz.',
      readOnly: true,
    }),
  ),
  questionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The question's ID. See also Question.question_id.",
      readOnly: true,
    }),
  ),
  textAnswers: Schema.optionalKey(
    TextAnswersSchema.annotate({
      description: 'Output only. The specific answers as text.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The submitted answer for a question.' })

export type Answer = Schema.Schema.Type<typeof AnswerSchema>

export const MediaPropertiesSchema = Schema.Struct({
  alignment: Schema.optionalKey(
    Schema.Literals(['ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT', 'CENTER']).annotate({
      description: 'Position of the media.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
    }),
  ),
}).annotate({ description: 'Properties of the media.' })

export type MediaProperties = Schema.Schema.Type<typeof MediaPropertiesSchema>

export const ImageSchema = Schema.Struct({
  altText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the image that is shown on hover and read by screenreaders.',
    }),
  ),
  contentUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A URI from which you can download the image; this is valid only for a limited time.',
      readOnly: true,
    }),
  ),
  properties: Schema.optionalKey(
    MediaPropertiesSchema.annotate({ description: 'Properties of an image.' }),
  ),
  sourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
    }),
  ),
}).annotate({ description: 'Data representing an image.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const ImageItemSchema = Schema.Struct({
  image: Schema.optionalKey(
    ImageSchema.annotate({ description: 'Required. The image displayed in the item.' }),
  ),
}).annotate({ description: 'An item containing an image.' })

export type ImageItem = Schema.Schema.Type<typeof ImageItemSchema>

export const PageBreakItemSchema = Schema.Struct({}).annotate({
  description:
    'A page break. The title and description of this item are shown at the top of the new page.',
})

export type PageBreakItem = Schema.Schema.Type<typeof PageBreakItemSchema>

export const OptionSchema = Schema.Struct({
  goToAction: Schema.optionalKey(
    Schema.Literals([
      'GO_TO_ACTION_UNSPECIFIED',
      'NEXT_SECTION',
      'RESTART_FORM',
      'SUBMIT_FORM',
    ]).annotate({ description: 'Section navigation type.' }),
  ),
  goToSectionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Item ID of section header to go to.' }),
  ),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'Display image as an option.' })),
  isOther: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The choice as presented to the user.' }),
  ),
}).annotate({ description: 'An option for a Choice question.' })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const ChoiceQuestionSchema = Schema.Struct({
  options: Schema.optionalKey(
    Schema.Array(OptionSchema).annotate({
      description: 'Required. List of options that a respondent must choose from.',
    }),
  ),
  shuffle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['CHOICE_TYPE_UNSPECIFIED', 'RADIO', 'CHECKBOX', 'DROP_DOWN']).annotate({
      description: 'Required. The type of choice question.',
    }),
  ),
}).annotate({ description: 'A radio/checkbox/dropdown question.' })

export type ChoiceQuestion = Schema.Schema.Type<typeof ChoiceQuestionSchema>

export const GridSchema = Schema.Struct({
  columns: Schema.optionalKey(
    ChoiceQuestionSchema.annotate({
      description:
        'Required. The choices shared by each question in the grid. In other words, the values of the columns. Only `CHECK_BOX` and `RADIO` choices are allowed.',
    }),
  ),
  shuffleQuestions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
    }),
  ),
}).annotate({
  description:
    'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
})

export type Grid = Schema.Schema.Type<typeof GridSchema>

export const DateQuestionSchema = Schema.Struct({
  includeTime: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to include the time as part of the question.',
    }),
  ),
  includeYear: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to include the year as part of the question.',
    }),
  ),
}).annotate({ description: 'A date question. Date questions default to just month + day.' })

export type DateQuestion = Schema.Schema.Type<typeof DateQuestionSchema>

export const FileUploadQuestionSchema = Schema.Struct({
  folderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The ID of the Drive folder where uploaded files are stored.',
    }),
  ),
  maxFileSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum number of bytes allowed for any single file uploaded to this question.',
    }),
  ),
  maxFiles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of files that can be uploaded for this question in a single response.',
    }),
  ),
  types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'File types accepted by this question.' }),
  ),
}).annotate({
  description:
    'A file upload question. The API currently does not support creating file upload questions.',
})

export type FileUploadQuestion = Schema.Schema.Type<typeof FileUploadQuestionSchema>

export const CorrectAnswerSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
    }),
  ),
}).annotate({
  description:
    'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
})

export type CorrectAnswer = Schema.Schema.Type<typeof CorrectAnswerSchema>

export const CorrectAnswersSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Array(CorrectAnswerSchema).annotate({
      description:
        'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
    }),
  ),
}).annotate({ description: 'The answer key for a question.' })

export type CorrectAnswers = Schema.Schema.Type<typeof CorrectAnswersSchema>

export const GradingSchema = Schema.Struct({
  correctAnswers: Schema.optionalKey(
    CorrectAnswersSchema.annotate({
      description:
        'Required. The answer key for the question. Responses are automatically graded based on this field.',
    }),
  ),
  generalFeedback: Schema.optionalKey(
    FeedbackSchema.annotate({
      description:
        "The feedback displayed for all answers. This is commonly used for short answer questions when a quiz owner wants to quickly give respondents some sense of whether they answered the question correctly before they've had a chance to officially grade the response. General feedback cannot be set for automatically graded multiple choice questions.",
    }),
  ),
  pointValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
    }),
  ),
  whenRight: Schema.optionalKey(
    FeedbackSchema.annotate({
      description:
        'The feedback displayed for correct responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
    }),
  ),
  whenWrong: Schema.optionalKey(
    FeedbackSchema.annotate({
      description:
        'The feedback displayed for incorrect responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
    }),
  ),
}).annotate({ description: 'Grading for a single question' })

export type Grading = Schema.Schema.Type<typeof GradingSchema>

export const RowQuestionSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The title for the single row in the QuestionGroupItem.',
    }),
  ),
}).annotate({ description: 'Configuration for a question that is part of a question group.' })

export type RowQuestion = Schema.Schema.Type<typeof RowQuestionSchema>

export const ScaleQuestionSchema = Schema.Struct({
  high: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The highest possible value for the scale.',
    }),
  ),
  highLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display describing the highest point on the scale.',
    }),
  ),
  low: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The lowest possible value for the scale.',
    }),
  ),
  lowLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display describing the lowest point on the scale.',
    }),
  ),
}).annotate({
  description: 'A scale question. The user has a range of numeric values to choose from.',
})

export type ScaleQuestion = Schema.Schema.Type<typeof ScaleQuestionSchema>

export const TextQuestionSchema = Schema.Struct({
  paragraph: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the question is a paragraph question or not. If not, the question is a short text question.',
    }),
  ),
}).annotate({ description: 'A text-based question.' })

export type TextQuestion = Schema.Schema.Type<typeof TextQuestionSchema>

export const TimeQuestionSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
    }),
  ),
}).annotate({ description: 'A time question.' })

export type TimeQuestion = Schema.Schema.Type<typeof TimeQuestionSchema>

export const QuestionSchema = Schema.Struct({
  choiceQuestion: Schema.optionalKey(
    ChoiceQuestionSchema.annotate({
      description: 'A respondent can choose from a pre-defined set of options.',
    }),
  ),
  dateQuestion: Schema.optionalKey(
    DateQuestionSchema.annotate({ description: 'A respondent can enter a date.' }),
  ),
  fileUploadQuestion: Schema.optionalKey(
    FileUploadQuestionSchema.annotate({
      description: 'A respondent can upload one or more files.',
    }),
  ),
  grading: Schema.optionalKey(
    GradingSchema.annotate({ description: 'Grading setup for the question.' }),
  ),
  questionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the question must be answered in order for a respondent to submit their response.',
    }),
  ),
  rowQuestion: Schema.optionalKey(
    RowQuestionSchema.annotate({ description: 'A row of a QuestionGroupItem.' }),
  ),
  scaleQuestion: Schema.optionalKey(
    ScaleQuestionSchema.annotate({ description: 'A respondent can choose a number from a range.' }),
  ),
  textQuestion: Schema.optionalKey(
    TextQuestionSchema.annotate({ description: 'A respondent can enter a free text response.' }),
  ),
  timeQuestion: Schema.optionalKey(
    TimeQuestionSchema.annotate({ description: 'A respondent can enter a time.' }),
  ),
}).annotate({ description: 'Any question. The specific type of question is known by its `kind`.' })

export type Question = Schema.Schema.Type<typeof QuestionSchema>

export const QuestionGroupItemSchema = Schema.Struct({
  grid: Schema.optionalKey(
    GridSchema.annotate({
      description:
        'The question group is a grid with rows of multiple choice questions that share the same options. When `grid` is set, all questions in the group must be of kind `row`.',
    }),
  ),
  image: Schema.optionalKey(
    ImageSchema.annotate({
      description: 'The image displayed within the question group above the specific questions.',
    }),
  ),
  questions: Schema.optionalKey(
    Schema.Array(QuestionSchema).annotate({
      description:
        'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
    }),
  ),
}).annotate({
  description: 'Defines a question that comprises multiple questions grouped together.',
})

export type QuestionGroupItem = Schema.Schema.Type<typeof QuestionGroupItemSchema>

export const QuestionItemSchema = Schema.Struct({
  image: Schema.optionalKey(
    ImageSchema.annotate({ description: 'The image displayed within the question.' }),
  ),
  question: Schema.optionalKey(
    QuestionSchema.annotate({ description: 'Required. The displayed question.' }),
  ),
}).annotate({ description: 'A form item containing a single question.' })

export type QuestionItem = Schema.Schema.Type<typeof QuestionItemSchema>

export const TextItemSchema = Schema.Struct({}).annotate({ description: 'A text item.' })

export type TextItem = Schema.Schema.Type<typeof TextItemSchema>

export const VideoSchema = Schema.Struct({
  properties: Schema.optionalKey(
    MediaPropertiesSchema.annotate({ description: 'Properties of a video.' }),
  ),
  youtubeUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A YouTube URI.' }),
  ),
}).annotate({ description: 'Data representing a video.' })

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoItemSchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text displayed below the video.' }),
  ),
  video: Schema.optionalKey(
    VideoSchema.annotate({ description: 'Required. The video displayed in the item.' }),
  ),
}).annotate({ description: 'An item containing a video.' })

export type VideoItem = Schema.Schema.Type<typeof VideoItemSchema>

export const ItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the item.' }),
  ),
  imageItem: Schema.optionalKey(
    ImageItemSchema.annotate({ description: 'Displays an image on the page.' }),
  ),
  itemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
    }),
  ),
  pageBreakItem: Schema.optionalKey(
    PageBreakItemSchema.annotate({ description: 'Starts a new page with a title.' }),
  ),
  questionGroupItem: Schema.optionalKey(
    QuestionGroupItemSchema.annotate({
      description: 'Poses one or more questions to the user with a single major prompt.',
    }),
  ),
  questionItem: Schema.optionalKey(
    QuestionItemSchema.annotate({ description: 'Poses a question to the user.' }),
  ),
  textItem: Schema.optionalKey(
    TextItemSchema.annotate({ description: 'Displays a title and description on the page.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the item.' })),
  videoItem: Schema.optionalKey(
    VideoItemSchema.annotate({ description: 'Displays a video on the page.' }),
  ),
}).annotate({ description: 'A single item of the form. `kind` defines which kind of item it is.' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const LocationSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
    }),
  ),
}).annotate({ description: 'A specific location in a form.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const CreateItemRequestSchema = Schema.Struct({
  item: Schema.optionalKey(ItemSchema.annotate({ description: 'Required. The item to create.' })),
  location: Schema.optionalKey(
    LocationSchema.annotate({ description: 'Required. Where to place the new item.' }),
  ),
}).annotate({ description: 'Create an item in a form.' })

export type CreateItemRequest = Schema.Schema.Type<typeof CreateItemRequestSchema>

export const DeleteItemRequestSchema = Schema.Struct({
  location: Schema.optionalKey(
    LocationSchema.annotate({ description: 'Required. The location of the item to delete.' }),
  ),
}).annotate({ description: 'Delete an item in a form.' })

export type DeleteItemRequest = Schema.Schema.Type<typeof DeleteItemRequestSchema>

export const MoveItemRequestSchema = Schema.Struct({
  newLocation: Schema.optionalKey(
    LocationSchema.annotate({ description: 'Required. The new location for the item.' }),
  ),
  originalLocation: Schema.optionalKey(
    LocationSchema.annotate({ description: 'Required. The location of the item to move.' }),
  ),
}).annotate({ description: 'Move an item in a form.' })

export type MoveItemRequest = Schema.Schema.Type<typeof MoveItemRequestSchema>

export const InfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the form.' }),
  ),
  documentTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The title of the form which is visible to responders.',
    }),
  ),
}).annotate({ description: 'The general information for a form.' })

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const UpdateFormInfoRequestSchema = Schema.Struct({
  info: Schema.optionalKey(InfoSchema.annotate({ description: 'The info to update.' })),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
    }),
  ),
}).annotate({ description: "Update Form's Info." })

export type UpdateFormInfoRequest = Schema.Schema.Type<typeof UpdateFormInfoRequestSchema>

export const UpdateItemRequestSchema = Schema.Struct({
  item: Schema.optionalKey(
    ItemSchema.annotate({
      description:
        'Required. New values for the item. Note that item and question IDs are used if they are provided (and are in the field mask). If an ID is blank (and in the field mask) a new ID is generated. This means you can modify an item by getting the form via forms.get, modifying your local copy of that item to be how you want it, and using UpdateItemRequest to write it back, with the IDs being the same (or not in the field mask).',
    }),
  ),
  location: Schema.optionalKey(
    LocationSchema.annotate({
      description: 'Required. The location identifying the item to update.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Only values named in this mask are changed.',
    }),
  ),
}).annotate({ description: 'Update an item in a form.' })

export type UpdateItemRequest = Schema.Schema.Type<typeof UpdateItemRequestSchema>

export const QuizSettingsSchema = Schema.Struct({
  isQuiz: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
    }),
  ),
}).annotate({
  description:
    'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
})

export type QuizSettings = Schema.Schema.Type<typeof QuizSettingsSchema>

export const FormSettingsSchema = Schema.Struct({
  quizSettings: Schema.optionalKey(
    QuizSettingsSchema.annotate({ description: 'Settings related to quiz forms and grading.' }),
  ),
}).annotate({ description: "A form's settings." })

export type FormSettings = Schema.Schema.Type<typeof FormSettingsSchema>

export const UpdateSettingsRequestSchema = Schema.Struct({
  settings: Schema.optionalKey(
    FormSettingsSchema.annotate({ description: 'Required. The settings to update with.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
    }),
  ),
}).annotate({ description: "Update Form's FormSettings." })

export type UpdateSettingsRequest = Schema.Schema.Type<typeof UpdateSettingsRequestSchema>

export const RequestSchema = Schema.Struct({
  createItem: Schema.optionalKey(
    CreateItemRequestSchema.annotate({ description: 'Create a new item.' }),
  ),
  deleteItem: Schema.optionalKey(
    DeleteItemRequestSchema.annotate({ description: 'Delete an item.' }),
  ),
  moveItem: Schema.optionalKey(
    MoveItemRequestSchema.annotate({ description: 'Move an item to a specified location.' }),
  ),
  updateFormInfo: Schema.optionalKey(
    UpdateFormInfoRequestSchema.annotate({ description: "Update Form's Info." }),
  ),
  updateItem: Schema.optionalKey(
    UpdateItemRequestSchema.annotate({ description: 'Update an item.' }),
  ),
  updateSettings: Schema.optionalKey(
    UpdateSettingsRequestSchema.annotate({ description: "Updates the Form's settings." }),
  ),
}).annotate({ description: 'The kinds of update requests that can be made.' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const WriteControlSchema = Schema.Struct({
  requiredRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
    }),
  ),
  targetRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
    }),
  ),
}).annotate({ description: 'Provides control over how write requests are executed.' })

export type WriteControl = Schema.Schema.Type<typeof WriteControlSchema>

export const BatchUpdateFormRequestSchema = Schema.Struct({
  includeFormInResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to return an updated version of the model in the response.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(RequestSchema).annotate({
      description: 'Required. The update requests of this batch.',
    }),
  ),
  writeControl: Schema.optionalKey(
    WriteControlSchema.annotate({
      description: 'Provides control over how write requests are executed.',
    }),
  ),
}).annotate({
  description:
    'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
})

export type BatchUpdateFormRequest = Schema.Schema.Type<typeof BatchUpdateFormRequestSchema>

export const FormSchema = Schema.Struct({
  formId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The form ID.', readOnly: true }),
  ),
  info: Schema.optionalKey(
    InfoSchema.annotate({ description: 'Required. The title and description of the form.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({
      description:
        "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
    }),
  ),
  linkedSheetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
      readOnly: true,
    }),
  ),
  responderUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
      readOnly: true,
    }),
  ),
  settings: Schema.optionalKey(
    FormSettingsSchema.annotate({
      description:
        "The form's settings. This must be updated with UpdateSettingsRequest; it is ignored during `forms.create` and UpdateFormInfoRequest.",
    }),
  ),
}).annotate({
  description:
    'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
})

export type Form = Schema.Schema.Type<typeof FormSchema>

export const CreateItemResponseSchema = Schema.Struct({
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the created item.' }),
  ),
  questionId: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
    }),
  ),
}).annotate({ description: 'The result of creating an item.' })

export type CreateItemResponse = Schema.Schema.Type<typeof CreateItemResponseSchema>

export const ResponseSchema = Schema.Struct({
  createItem: Schema.optionalKey(
    CreateItemResponseSchema.annotate({ description: 'The result of creating an item.' }),
  ),
}).annotate({ description: 'A single response from an update.' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const BatchUpdateFormResponseSchema = Schema.Struct({
  form: Schema.optionalKey(
    FormSchema.annotate({
      description:
        'Based on the bool request field `include_form_in_response`, a form with all applied mutations/updates is returned or not. This may be later than the revision ID created by these changes.',
    }),
  ),
  replies: Schema.optionalKey(
    Schema.Array(ResponseSchema).annotate({
      description:
        'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
    }),
  ),
  writeControl: Schema.optionalKey(
    WriteControlSchema.annotate({
      description: 'The updated write control after applying the request.',
    }),
  ),
}).annotate({ description: 'Response to a BatchUpdateFormRequest.' })

export type BatchUpdateFormResponse = Schema.Schema.Type<typeof BatchUpdateFormResponseSchema>

export const CloudPubsubTopicSchema = Schema.Struct({
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
    }),
  ),
}).annotate({ description: 'A Pub/Sub topic.' })

export type CloudPubsubTopic = Schema.Schema.Type<typeof CloudPubsubTopicSchema>

export const WatchTargetSchema = Schema.Struct({
  topic: Schema.optionalKey(
    CloudPubsubTopicSchema.annotate({
      description:
        'A Pub/Sub topic. To receive notifications, the topic must grant publish privileges to the Forms service account `serviceAccount:forms-notifications@system.gserviceaccount.com`. Only the project that owns a topic may create a watch with it. Pub/Sub delivery guarantees should be considered.',
    }),
  ),
}).annotate({ description: 'The target for notification delivery.' })

export type WatchTarget = Schema.Schema.Type<typeof WatchTargetSchema>

export const WatchSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when this was created.',
      readOnly: true,
    }),
  ),
  errorType: Schema.optionalKey(
    Schema.Literals([
      'ERROR_TYPE_UNSPECIFIED',
      'PROJECT_NOT_AUTHORIZED',
      'NO_USER_ACCESS',
      'OTHER_ERRORS',
    ]).annotate({
      description:
        'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
      readOnly: true,
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals(['EVENT_TYPE_UNSPECIFIED', 'SCHEMA', 'RESPONSES']).annotate({
      description: 'Required. Which event type to watch for.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED']).annotate({
      description:
        'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    WatchTargetSchema.annotate({ description: 'Required. Where to send the notification.' }),
  ),
}).annotate({
  description:
    "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
})

export type Watch = Schema.Schema.Type<typeof WatchSchema>

export const CreateWatchRequestSchema = Schema.Struct({
  watch: Schema.optionalKey(
    WatchSchema.annotate({
      description:
        'Required. The watch object. No ID should be set on this object; use `watch_id` instead.',
    }),
  ),
  watchId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
    }),
  ),
}).annotate({ description: 'Create a new watch.' })

export type CreateWatchRequest = Schema.Schema.Type<typeof CreateWatchRequestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FormResponseSchema = Schema.Struct({
  answers: Schema.optionalKey(
    Schema.Record(Schema.String, AnswerSchema).annotate({
      description: 'Output only. The actual answers to the questions, keyed by question_id.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp for the first time the response was submitted.',
      readOnly: true,
    }),
  ),
  formId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The form ID.', readOnly: true }),
  ),
  lastSubmittedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
      readOnly: true,
    }),
  ),
  respondentEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The email address (if collected) for the respondent.',
      readOnly: true,
    }),
  ),
  responseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The response ID.', readOnly: true }),
  ),
  totalScore: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A form response.' })

export type FormResponse = Schema.Schema.Type<typeof FormResponseSchema>

export const ListFormResponsesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(FormResponseSchema).annotate({
      description:
        'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
    }),
  ),
}).annotate({ description: 'Response to a ListFormResponsesRequest.' })

export type ListFormResponsesResponse = Schema.Schema.Type<typeof ListFormResponsesResponseSchema>

export const ListWatchesResponseSchema = Schema.Struct({
  watches: Schema.optionalKey(
    Schema.Array(WatchSchema).annotate({ description: 'The returned watches.' }),
  ),
}).annotate({ description: 'The response of a ListWatchesRequest.' })

export type ListWatchesResponse = Schema.Schema.Type<typeof ListWatchesResponseSchema>

export const RenewWatchRequestSchema = Schema.Struct({}).annotate({
  description: 'Renew an existing Watch for seven days.',
})

export type RenewWatchRequest = Schema.Schema.Type<typeof RenewWatchRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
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
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FormSchema),
  response: Schema.toStandardSchemaV1(FormSchema),
})

export const getV1FormsFormIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormSchema),
})

export const getV1FormsFormIdResponsesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFormResponsesResponseSchema),
})

export const getV1FormsFormIdResponsesResponseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ formId: Schema.String, responseId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormResponseSchema),
})

export const getV1FormsFormIdWatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWatchesResponseSchema),
})

export const postV1FormsFormIdWatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateWatchRequestSchema),
  response: Schema.toStandardSchemaV1(WatchSchema),
})

export const deleteV1FormsFormIdWatchesWatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ formId: Schema.String, watchId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1FormsFormIdWatchesWatchIdRenewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ formId: Schema.String, watchId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RenewWatchRequestSchema),
  response: Schema.toStandardSchemaV1(WatchSchema),
})

export const postV1FormsFormIdBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ formId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateFormRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateFormResponseSchema),
})
