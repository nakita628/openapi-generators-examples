import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FileUploadAnswerSchema = z
  .object({
    fileId: z
      .string()
      .meta({ description: 'Output only. The ID of the Google Drive file.', readOnly: true })
      .exactOptional(),
    fileName: z
      .string()
      .meta({
        description: 'Output only. The file name, as stored in Google Drive on upload.',
        readOnly: true,
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description: 'Output only. The MIME type of the file, as stored in Google Drive on upload.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Info for a single file submitted to a file upload question.' })

export type FileUploadAnswer = z.infer<typeof FileUploadAnswerSchema>

export const FileUploadAnswersSchema = z
  .object({
    answers: z
      .array(FileUploadAnswerSchema)
      .meta({
        description: 'Output only. All submitted files for a FileUpload question.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'All submitted files for a FileUpload question.' })

export type FileUploadAnswers = z.infer<typeof FileUploadAnswersSchema>

export const TextLinkSchema = z
  .object({
    displayText: z
      .string()
      .meta({ description: 'Required. Display text for the URI.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'Required. The URI.' }).exactOptional(),
  })
  .meta({ description: 'Link for text.' })

export type TextLink = z.infer<typeof TextLinkSchema>

export const VideoLinkSchema = z
  .object({
    displayText: z
      .string()
      .meta({ description: 'Required. The display text for the link.' })
      .exactOptional(),
    youtubeUri: z.string().meta({ description: 'The URI of a YouTube video.' }).exactOptional(),
  })
  .meta({ description: 'Link to a video.' })

export type VideoLink = z.infer<typeof VideoLinkSchema>

export const ExtraMaterialSchema = z
  .object({
    link: TextLinkSchema.meta({ description: 'Text feedback.' }).exactOptional(),
    video: VideoLinkSchema.meta({ description: 'Video feedback.' }).exactOptional(),
  })
  .meta({ description: 'Supplementary material to the feedback.' })

export type ExtraMaterial = z.infer<typeof ExtraMaterialSchema>

export const FeedbackSchema = z
  .object({
    material: z
      .array(ExtraMaterialSchema)
      .meta({
        description:
          'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'Required. The main text of the feedback.' })
      .exactOptional(),
  })
  .meta({ description: 'Feedback for a respondent about their response to a question.' })

export type Feedback = z.infer<typeof FeedbackSchema>

export const GradeSchema = z
  .object({
    correct: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
        readOnly: true,
      })
      .exactOptional(),
    feedback: FeedbackSchema.meta({
      description: 'Output only. Additional feedback given for an answer.',
      readOnly: true,
    }).exactOptional(),
    score: z
      .number()
      .meta({
        description: 'Output only. The numeric score awarded for the answer.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "Grade information associated with a respondent's answer to a question." })

export type Grade = z.infer<typeof GradeSchema>

export const TextAnswerSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An answer to a question represented as text.' })

export type TextAnswer = z.infer<typeof TextAnswerSchema>

export const TextAnswersSchema = z
  .object({
    answers: z
      .array(TextAnswerSchema)
      .meta({
        description:
          'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: "A question's answers as text." })

export type TextAnswers = z.infer<typeof TextAnswersSchema>

export const AnswerSchema = z
  .object({
    fileUploadAnswers: FileUploadAnswersSchema.meta({
      description: 'Output only. The answers to a file upload question.',
      readOnly: true,
    }).exactOptional(),
    grade: GradeSchema.meta({
      description: 'Output only. The grade for the answer if the form was a quiz.',
      readOnly: true,
    }).exactOptional(),
    questionId: z
      .string()
      .meta({
        description: "Output only. The question's ID. See also Question.question_id.",
        readOnly: true,
      })
      .exactOptional(),
    textAnswers: TextAnswersSchema.meta({
      description: 'Output only. The specific answers as text.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The submitted answer for a question.' })

export type Answer = z.infer<typeof AnswerSchema>

export const MediaPropertiesSchema = z
  .object({
    alignment: z
      .enum(['ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT', 'CENTER'])
      .meta({ description: 'Position of the media.' })
      .exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Properties of the media.' })

export type MediaProperties = z.infer<typeof MediaPropertiesSchema>

export const ImageSchema = z
  .object({
    altText: z
      .string()
      .meta({
        description: 'A description of the image that is shown on hover and read by screenreaders.',
      })
      .exactOptional(),
    contentUri: z
      .string()
      .meta({
        description:
          'Output only. A URI from which you can download the image; this is valid only for a limited time.',
        readOnly: true,
      })
      .exactOptional(),
    properties: MediaPropertiesSchema.meta({
      description: 'Properties of an image.',
    }).exactOptional(),
    sourceUri: z
      .string()
      .meta({
        description:
          'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data representing an image.' })

export type Image = z.infer<typeof ImageSchema>

export const ImageItemSchema = z
  .object({
    image: ImageSchema.meta({
      description: 'Required. The image displayed in the item.',
    }).exactOptional(),
  })
  .meta({ description: 'An item containing an image.' })

export type ImageItem = z.infer<typeof ImageItemSchema>

export const PageBreakItemSchema = z
  .object({})
  .meta({
    description:
      'A page break. The title and description of this item are shown at the top of the new page.',
  })

export type PageBreakItem = z.infer<typeof PageBreakItemSchema>

export const OptionSchema = z
  .object({
    goToAction: z
      .enum(['GO_TO_ACTION_UNSPECIFIED', 'NEXT_SECTION', 'RESTART_FORM', 'SUBMIT_FORM'])
      .meta({ description: 'Section navigation type.' })
      .exactOptional(),
    goToSectionId: z
      .string()
      .meta({ description: 'Item ID of section header to go to.' })
      .exactOptional(),
    image: ImageSchema.meta({ description: 'Display image as an option.' }).exactOptional(),
    isOther: z
      .boolean()
      .meta({
        description:
          'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Required. The choice as presented to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'An option for a Choice question.' })

export type Option = z.infer<typeof OptionSchema>

export const ChoiceQuestionSchema = z
  .object({
    options: z
      .array(OptionSchema)
      .meta({ description: 'Required. List of options that a respondent must choose from.' })
      .exactOptional(),
    shuffle: z
      .boolean()
      .meta({
        description:
          "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
      })
      .exactOptional(),
    type: z
      .enum(['CHOICE_TYPE_UNSPECIFIED', 'RADIO', 'CHECKBOX', 'DROP_DOWN'])
      .meta({ description: 'Required. The type of choice question.' })
      .exactOptional(),
  })
  .meta({ description: 'A radio/checkbox/dropdown question.' })

export type ChoiceQuestion = z.infer<typeof ChoiceQuestionSchema>

export const GridSchema = z
  .object({
    columns: ChoiceQuestionSchema.meta({
      description:
        'Required. The choices shared by each question in the grid. In other words, the values of the columns. Only `CHECK_BOX` and `RADIO` choices are allowed.',
    }).exactOptional(),
    shuffleQuestions: z
      .boolean()
      .meta({
        description:
          'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
  })

export type Grid = z.infer<typeof GridSchema>

export const DateQuestionSchema = z
  .object({
    includeTime: z
      .boolean()
      .meta({ description: 'Whether to include the time as part of the question.' })
      .exactOptional(),
    includeYear: z
      .boolean()
      .meta({ description: 'Whether to include the year as part of the question.' })
      .exactOptional(),
  })
  .meta({ description: 'A date question. Date questions default to just month + day.' })

export type DateQuestion = z.infer<typeof DateQuestionSchema>

export const FileUploadQuestionSchema = z
  .object({
    folderId: z
      .string()
      .meta({
        description: 'Required. The ID of the Drive folder where uploaded files are stored.',
      })
      .exactOptional(),
    maxFileSize: z
      .string()
      .meta({
        description:
          'Maximum number of bytes allowed for any single file uploaded to this question.',
      })
      .exactOptional(),
    maxFiles: z
      .int32()
      .meta({
        description:
          'Maximum number of files that can be uploaded for this question in a single response.',
      })
      .exactOptional(),
    types: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'File types accepted by this question.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A file upload question. The API currently does not support creating file upload questions.',
  })

export type FileUploadQuestion = z.infer<typeof FileUploadQuestionSchema>

export const CorrectAnswerSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
  })

export type CorrectAnswer = z.infer<typeof CorrectAnswerSchema>

export const CorrectAnswersSchema = z
  .object({
    answers: z
      .array(CorrectAnswerSchema)
      .meta({
        description:
          'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The answer key for a question.' })

export type CorrectAnswers = z.infer<typeof CorrectAnswersSchema>

export const GradingSchema = z
  .object({
    correctAnswers: CorrectAnswersSchema.meta({
      description:
        'Required. The answer key for the question. Responses are automatically graded based on this field.',
    }).exactOptional(),
    generalFeedback: FeedbackSchema.meta({
      description:
        "The feedback displayed for all answers. This is commonly used for short answer questions when a quiz owner wants to quickly give respondents some sense of whether they answered the question correctly before they've had a chance to officially grade the response. General feedback cannot be set for automatically graded multiple choice questions.",
    }).exactOptional(),
    pointValue: z
      .int32()
      .meta({
        description:
          'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
      })
      .exactOptional(),
    whenRight: FeedbackSchema.meta({
      description:
        'The feedback displayed for correct responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
    }).exactOptional(),
    whenWrong: FeedbackSchema.meta({
      description:
        'The feedback displayed for incorrect responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
    }).exactOptional(),
  })
  .meta({ description: 'Grading for a single question' })

export type Grading = z.infer<typeof GradingSchema>

export const RowQuestionSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'Required. The title for the single row in the QuestionGroupItem.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for a question that is part of a question group.' })

export type RowQuestion = z.infer<typeof RowQuestionSchema>

export const ScaleQuestionSchema = z
  .object({
    high: z
      .int32()
      .meta({ description: 'Required. The highest possible value for the scale.' })
      .exactOptional(),
    highLabel: z
      .string()
      .meta({ description: 'The label to display describing the highest point on the scale.' })
      .exactOptional(),
    low: z
      .int32()
      .meta({ description: 'Required. The lowest possible value for the scale.' })
      .exactOptional(),
    lowLabel: z
      .string()
      .meta({ description: 'The label to display describing the lowest point on the scale.' })
      .exactOptional(),
  })
  .meta({ description: 'A scale question. The user has a range of numeric values to choose from.' })

export type ScaleQuestion = z.infer<typeof ScaleQuestionSchema>

export const TextQuestionSchema = z
  .object({
    paragraph: z
      .boolean()
      .meta({
        description:
          'Whether the question is a paragraph question or not. If not, the question is a short text question.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A text-based question.' })

export type TextQuestion = z.infer<typeof TextQuestionSchema>

export const TimeQuestionSchema = z
  .object({
    duration: z
      .boolean()
      .meta({
        description:
          '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A time question.' })

export type TimeQuestion = z.infer<typeof TimeQuestionSchema>

export const QuestionSchema = z
  .object({
    choiceQuestion: ChoiceQuestionSchema.meta({
      description: 'A respondent can choose from a pre-defined set of options.',
    }).exactOptional(),
    dateQuestion: DateQuestionSchema.meta({
      description: 'A respondent can enter a date.',
    }).exactOptional(),
    fileUploadQuestion: FileUploadQuestionSchema.meta({
      description: 'A respondent can upload one or more files.',
    }).exactOptional(),
    grading: GradingSchema.meta({ description: 'Grading setup for the question.' }).exactOptional(),
    questionId: z
      .string()
      .meta({
        description:
          'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Whether the question must be answered in order for a respondent to submit their response.',
      })
      .exactOptional(),
    rowQuestion: RowQuestionSchema.meta({
      description: 'A row of a QuestionGroupItem.',
    }).exactOptional(),
    scaleQuestion: ScaleQuestionSchema.meta({
      description: 'A respondent can choose a number from a range.',
    }).exactOptional(),
    textQuestion: TextQuestionSchema.meta({
      description: 'A respondent can enter a free text response.',
    }).exactOptional(),
    timeQuestion: TimeQuestionSchema.meta({
      description: 'A respondent can enter a time.',
    }).exactOptional(),
  })
  .meta({ description: 'Any question. The specific type of question is known by its `kind`.' })

export type Question = z.infer<typeof QuestionSchema>

export const QuestionGroupItemSchema = z
  .object({
    grid: GridSchema.meta({
      description:
        'The question group is a grid with rows of multiple choice questions that share the same options. When `grid` is set, all questions in the group must be of kind `row`.',
    }).exactOptional(),
    image: ImageSchema.meta({
      description: 'The image displayed within the question group above the specific questions.',
    }).exactOptional(),
    questions: z
      .array(QuestionSchema)
      .meta({
        description:
          'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a question that comprises multiple questions grouped together.' })

export type QuestionGroupItem = z.infer<typeof QuestionGroupItemSchema>

export const QuestionItemSchema = z
  .object({
    image: ImageSchema.meta({
      description: 'The image displayed within the question.',
    }).exactOptional(),
    question: QuestionSchema.meta({
      description: 'Required. The displayed question.',
    }).exactOptional(),
  })
  .meta({ description: 'A form item containing a single question.' })

export type QuestionItem = z.infer<typeof QuestionItemSchema>

export const TextItemSchema = z.object({}).meta({ description: 'A text item.' })

export type TextItem = z.infer<typeof TextItemSchema>

export const VideoSchema = z
  .object({
    properties: MediaPropertiesSchema.meta({
      description: 'Properties of a video.',
    }).exactOptional(),
    youtubeUri: z.string().meta({ description: 'Required. A YouTube URI.' }).exactOptional(),
  })
  .meta({ description: 'Data representing a video.' })

export type Video = z.infer<typeof VideoSchema>

export const VideoItemSchema = z
  .object({
    caption: z
      .string()
      .meta({ description: 'The text displayed below the video.' })
      .exactOptional(),
    video: VideoSchema.meta({
      description: 'Required. The video displayed in the item.',
    }).exactOptional(),
  })
  .meta({ description: 'An item containing a video.' })

export type VideoItem = z.infer<typeof VideoItemSchema>

export const ItemSchema = z
  .object({
    description: z.string().meta({ description: 'The description of the item.' }).exactOptional(),
    imageItem: ImageItemSchema.meta({
      description: 'Displays an image on the page.',
    }).exactOptional(),
    itemId: z
      .string()
      .meta({
        description:
          'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
      })
      .exactOptional(),
    pageBreakItem: PageBreakItemSchema.meta({
      description: 'Starts a new page with a title.',
    }).exactOptional(),
    questionGroupItem: QuestionGroupItemSchema.meta({
      description: 'Poses one or more questions to the user with a single major prompt.',
    }).exactOptional(),
    questionItem: QuestionItemSchema.meta({
      description: 'Poses a question to the user.',
    }).exactOptional(),
    textItem: TextItemSchema.meta({
      description: 'Displays a title and description on the page.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the item.' }).exactOptional(),
    videoItem: VideoItemSchema.meta({
      description: 'Displays a video on the page.',
    }).exactOptional(),
  })
  .meta({ description: 'A single item of the form. `kind` defines which kind of item it is.' })

export type Item = z.infer<typeof ItemSchema>

export const LocationSchema = z
  .object({
    index: z
      .int32()
      .meta({
        description:
          'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A specific location in a form.' })

export type Location = z.infer<typeof LocationSchema>

export const CreateItemRequestSchema = z
  .object({
    item: ItemSchema.meta({ description: 'Required. The item to create.' }).exactOptional(),
    location: LocationSchema.meta({
      description: 'Required. Where to place the new item.',
    }).exactOptional(),
  })
  .meta({ description: 'Create an item in a form.' })

export type CreateItemRequest = z.infer<typeof CreateItemRequestSchema>

export const DeleteItemRequestSchema = z
  .object({
    location: LocationSchema.meta({
      description: 'Required. The location of the item to delete.',
    }).exactOptional(),
  })
  .meta({ description: 'Delete an item in a form.' })

export type DeleteItemRequest = z.infer<typeof DeleteItemRequestSchema>

export const MoveItemRequestSchema = z
  .object({
    newLocation: LocationSchema.meta({
      description: 'Required. The new location for the item.',
    }).exactOptional(),
    originalLocation: LocationSchema.meta({
      description: 'Required. The location of the item to move.',
    }).exactOptional(),
  })
  .meta({ description: 'Move an item in a form.' })

export type MoveItemRequest = z.infer<typeof MoveItemRequestSchema>

export const InfoSchema = z
  .object({
    description: z.string().meta({ description: 'The description of the form.' }).exactOptional(),
    documentTitle: z
      .string()
      .meta({
        description:
          'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
        readOnly: true,
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Required. The title of the form which is visible to responders.' })
      .exactOptional(),
  })
  .meta({ description: 'The general information for a form.' })

export type Info = z.infer<typeof InfoSchema>

export const UpdateFormInfoRequestSchema = z
  .object({
    info: InfoSchema.meta({ description: 'The info to update.' }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      })
      .exactOptional(),
  })
  .meta({ description: "Update Form's Info." })

export type UpdateFormInfoRequest = z.infer<typeof UpdateFormInfoRequestSchema>

export const UpdateItemRequestSchema = z
  .object({
    item: ItemSchema.meta({
      description:
        'Required. New values for the item. Note that item and question IDs are used if they are provided (and are in the field mask). If an ID is blank (and in the field mask) a new ID is generated. This means you can modify an item by getting the form via forms.get, modifying your local copy of that item to be how you want it, and using UpdateItemRequest to write it back, with the IDs being the same (or not in the field mask).',
    }).exactOptional(),
    location: LocationSchema.meta({
      description: 'Required. The location identifying the item to update.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Required. Only values named in this mask are changed.' })
      .exactOptional(),
  })
  .meta({ description: 'Update an item in a form.' })

export type UpdateItemRequest = z.infer<typeof UpdateItemRequestSchema>

export const QuizSettingsSchema = z
  .object({
    isQuiz: z
      .boolean()
      .meta({
        description:
          'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
  })

export type QuizSettings = z.infer<typeof QuizSettingsSchema>

export const FormSettingsSchema = z
  .object({
    quizSettings: QuizSettingsSchema.meta({
      description: 'Settings related to quiz forms and grading.',
    }).exactOptional(),
  })
  .meta({ description: "A form's settings." })

export type FormSettings = z.infer<typeof FormSettingsSchema>

export const UpdateSettingsRequestSchema = z
  .object({
    settings: FormSettingsSchema.meta({
      description: 'Required. The settings to update with.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
      })
      .exactOptional(),
  })
  .meta({ description: "Update Form's FormSettings." })

export type UpdateSettingsRequest = z.infer<typeof UpdateSettingsRequestSchema>

export const RequestSchema = z
  .object({
    createItem: CreateItemRequestSchema.meta({ description: 'Create a new item.' }).exactOptional(),
    deleteItem: DeleteItemRequestSchema.meta({ description: 'Delete an item.' }).exactOptional(),
    moveItem: MoveItemRequestSchema.meta({
      description: 'Move an item to a specified location.',
    }).exactOptional(),
    updateFormInfo: UpdateFormInfoRequestSchema.meta({
      description: "Update Form's Info.",
    }).exactOptional(),
    updateItem: UpdateItemRequestSchema.meta({ description: 'Update an item.' }).exactOptional(),
    updateSettings: UpdateSettingsRequestSchema.meta({
      description: "Updates the Form's settings.",
    }).exactOptional(),
  })
  .meta({ description: 'The kinds of update requests that can be made.' })

export type Request = z.infer<typeof RequestSchema>

export const WriteControlSchema = z
  .object({
    requiredRevisionId: z
      .string()
      .meta({
        description:
          'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
      })
      .exactOptional(),
    targetRevisionId: z
      .string()
      .meta({
        description:
          'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides control over how write requests are executed.' })

export type WriteControl = z.infer<typeof WriteControlSchema>

export const BatchUpdateFormRequestSchema = z
  .object({
    includeFormInResponse: z
      .boolean()
      .meta({ description: 'Whether to return an updated version of the model in the response.' })
      .exactOptional(),
    requests: z
      .array(RequestSchema)
      .meta({ description: 'Required. The update requests of this batch.' })
      .exactOptional(),
    writeControl: WriteControlSchema.meta({
      description: 'Provides control over how write requests are executed.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
  })

export type BatchUpdateFormRequest = z.infer<typeof BatchUpdateFormRequestSchema>

export const FormSchema = z
  .object({
    formId: z
      .string()
      .meta({ description: 'Output only. The form ID.', readOnly: true })
      .exactOptional(),
    info: InfoSchema.meta({
      description: 'Required. The title and description of the form.',
    }).exactOptional(),
    items: z
      .array(ItemSchema)
      .meta({
        description:
          "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
      })
      .exactOptional(),
    linkedSheetId: z
      .string()
      .meta({
        description:
          'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
        readOnly: true,
      })
      .exactOptional(),
    responderUri: z
      .string()
      .meta({
        description:
          'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
        readOnly: true,
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
        readOnly: true,
      })
      .exactOptional(),
    settings: FormSettingsSchema.meta({
      description:
        "The form's settings. This must be updated with UpdateSettingsRequest; it is ignored during `forms.create` and UpdateFormInfoRequest.",
    }).exactOptional(),
  })
  .meta({
    description:
      'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
  })

export type Form = z.infer<typeof FormSchema>

export const CreateItemResponseSchema = z
  .object({
    itemId: z.string().meta({ description: 'The ID of the created item.' }).exactOptional(),
    questionId: z
      .array(z.string())
      .meta({
        description:
          'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of creating an item.' })

export type CreateItemResponse = z.infer<typeof CreateItemResponseSchema>

export const ResponseSchema = z
  .object({
    createItem: CreateItemResponseSchema.meta({
      description: 'The result of creating an item.',
    }).exactOptional(),
  })
  .meta({ description: 'A single response from an update.' })

export type Response = z.infer<typeof ResponseSchema>

export const BatchUpdateFormResponseSchema = z
  .object({
    form: FormSchema.meta({
      description:
        'Based on the bool request field `include_form_in_response`, a form with all applied mutations/updates is returned or not. This may be later than the revision ID created by these changes.',
    }).exactOptional(),
    replies: z
      .array(ResponseSchema)
      .meta({
        description:
          'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
      })
      .exactOptional(),
    writeControl: WriteControlSchema.meta({
      description: 'The updated write control after applying the request.',
    }).exactOptional(),
  })
  .meta({ description: 'Response to a BatchUpdateFormRequest.' })

export type BatchUpdateFormResponse = z.infer<typeof BatchUpdateFormResponseSchema>

export const CloudPubsubTopicSchema = z
  .object({
    topicName: z
      .string()
      .meta({
        description:
          'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Pub/Sub topic.' })

export type CloudPubsubTopic = z.infer<typeof CloudPubsubTopicSchema>

export const WatchTargetSchema = z
  .object({
    topic: CloudPubsubTopicSchema.meta({
      description:
        'A Pub/Sub topic. To receive notifications, the topic must grant publish privileges to the Forms service account `serviceAccount:forms-notifications@system.gserviceaccount.com`. Only the project that owns a topic may create a watch with it. Pub/Sub delivery guarantees should be considered.',
    }).exactOptional(),
  })
  .meta({ description: 'The target for notification delivery.' })

export type WatchTarget = z.infer<typeof WatchTargetSchema>

export const WatchSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp of when this was created.', readOnly: true })
      .exactOptional(),
    errorType: z
      .enum(['ERROR_TYPE_UNSPECIFIED', 'PROJECT_NOT_AUTHORIZED', 'NO_USER_ACCESS', 'OTHER_ERRORS'])
      .meta({
        description:
          'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
        readOnly: true,
      })
      .exactOptional(),
    eventType: z
      .enum(['EVENT_TYPE_UNSPECIFIED', 'SCHEMA', 'RESPONSES'])
      .meta({ description: 'Required. Which event type to watch for.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED'])
      .meta({
        description:
          'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
        readOnly: true,
      })
      .exactOptional(),
    target: WatchTargetSchema.meta({
      description: 'Required. Where to send the notification.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
  })

export type Watch = z.infer<typeof WatchSchema>

export const CreateWatchRequestSchema = z
  .object({
    watch: WatchSchema.meta({
      description:
        'Required. The watch object. No ID should be set on this object; use `watch_id` instead.',
    }).exactOptional(),
    watchId: z
      .string()
      .meta({
        description:
          'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create a new watch.' })

export type CreateWatchRequest = z.infer<typeof CreateWatchRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FormResponseSchema = z
  .object({
    answers: z
      .record(z.string(), AnswerSchema)
      .meta({
        description: 'Output only. The actual answers to the questions, keyed by question_id.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp for the first time the response was submitted.',
        readOnly: true,
      })
      .exactOptional(),
    formId: z
      .string()
      .meta({ description: 'Output only. The form ID.', readOnly: true })
      .exactOptional(),
    lastSubmittedTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
        readOnly: true,
      })
      .exactOptional(),
    respondentEmail: z
      .string()
      .meta({
        description: 'Output only. The email address (if collected) for the respondent.',
        readOnly: true,
      })
      .exactOptional(),
    responseId: z
      .string()
      .meta({ description: 'Output only. The response ID.', readOnly: true })
      .exactOptional(),
    totalScore: z
      .number()
      .meta({
        description:
          'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A form response.' })

export type FormResponse = z.infer<typeof FormResponseSchema>

export const ListFormResponsesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
      })
      .exactOptional(),
    responses: z
      .array(FormResponseSchema)
      .meta({
        description:
          'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to a ListFormResponsesRequest.' })

export type ListFormResponsesResponse = z.infer<typeof ListFormResponsesResponseSchema>

export const ListWatchesResponseSchema = z
  .object({
    watches: z.array(WatchSchema).meta({ description: 'The returned watches.' }).exactOptional(),
  })
  .meta({ description: 'The response of a ListWatchesRequest.' })

export type ListWatchesResponse = z.infer<typeof ListWatchesResponseSchema>

export const RenewWatchRequestSchema = z
  .object({})
  .meta({ description: 'Renew an existing Watch for seven days.' })

export type RenewWatchRequest = z.infer<typeof RenewWatchRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FormSchema,
  response: FormSchema,
})

export const getV1FormsFormIdHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FormSchema,
})

export const getV1FormsFormIdResponsesHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFormResponsesResponseSchema,
})

export const getV1FormsFormIdResponsesResponseIdHandler = defineHandler({
  param: z.object({ formId: z.string(), responseId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FormResponseSchema,
})

export const getV1FormsFormIdWatchesHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListWatchesResponseSchema,
})

export const postV1FormsFormIdWatchesHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateWatchRequestSchema,
  response: WatchSchema,
})

export const deleteV1FormsFormIdWatchesWatchIdHandler = defineHandler({
  param: z.object({ formId: z.string(), watchId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1FormsFormIdWatchesWatchIdRenewHandler = defineHandler({
  param: z.object({ formId: z.string(), watchId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RenewWatchRequestSchema,
  response: WatchSchema,
})

export const postV1FormsFormIdBatchUpdateHandler = defineHandler({
  param: z.object({ formId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchUpdateFormRequestSchema,
  response: BatchUpdateFormResponseSchema,
})
