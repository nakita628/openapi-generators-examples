import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FileUploadAnswerSchema = v.pipe(
  v.partial(
    v.object({
      fileId: v.pipe(
        v.string(),
        v.description('Output only. The ID of the Google Drive file.'),
        v.metadata({ readOnly: true }),
      ),
      fileName: v.pipe(
        v.string(),
        v.description('Output only. The file name, as stored in Google Drive on upload.'),
        v.metadata({ readOnly: true }),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Output only. The MIME type of the file, as stored in Google Drive on upload.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Info for a single file submitted to a file upload question.'),
)

export type FileUploadAnswer = v.InferOutput<typeof FileUploadAnswerSchema>

export const FileUploadAnswersSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(
        v.array(FileUploadAnswerSchema),
        v.description('Output only. All submitted files for a FileUpload question.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('All submitted files for a FileUpload question.'),
)

export type FileUploadAnswers = v.InferOutput<typeof FileUploadAnswersSchema>

export const TextLinkSchema = v.pipe(
  v.partial(
    v.object({
      displayText: v.pipe(v.string(), v.description('Required. Display text for the URI.')),
      uri: v.pipe(v.string(), v.description('Required. The URI.')),
    }),
  ),
  v.description('Link for text.'),
)

export type TextLink = v.InferOutput<typeof TextLinkSchema>

export const VideoLinkSchema = v.pipe(
  v.partial(
    v.object({
      displayText: v.pipe(v.string(), v.description('Required. The display text for the link.')),
      youtubeUri: v.pipe(v.string(), v.description('The URI of a YouTube video.')),
    }),
  ),
  v.description('Link to a video.'),
)

export type VideoLink = v.InferOutput<typeof VideoLinkSchema>

export const ExtraMaterialSchema = v.pipe(
  v.partial(
    v.object({
      link: v.pipe(TextLinkSchema, v.description('Text feedback.')),
      video: v.pipe(VideoLinkSchema, v.description('Video feedback.')),
    }),
  ),
  v.description('Supplementary material to the feedback.'),
)

export type ExtraMaterial = v.InferOutput<typeof ExtraMaterialSchema>

export const FeedbackSchema = v.pipe(
  v.partial(
    v.object({
      material: v.pipe(
        v.array(ExtraMaterialSchema),
        v.description(
          'Additional information provided as part of the feedback, often used to point the respondent to more reading and resources.',
        ),
      ),
      text: v.pipe(v.string(), v.description('Required. The main text of the feedback.')),
    }),
  ),
  v.description('Feedback for a respondent about their response to a question.'),
)

export type Feedback = v.InferOutput<typeof FeedbackSchema>

export const GradeSchema = v.pipe(
  v.partial(
    v.object({
      correct: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the question was answered correctly or not. A zero-point score is not enough to infer incorrectness, since a correctly answered question could be worth zero points.',
        ),
        v.metadata({ readOnly: true }),
      ),
      feedback: v.pipe(
        FeedbackSchema,
        v.description('Output only. Additional feedback given for an answer.'),
        v.metadata({ readOnly: true }),
      ),
      score: v.pipe(
        v.number(),
        v.description('Output only. The numeric score awarded for the answer.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Grade information associated with a respondent's answer to a question."),
)

export type Grade = v.InferOutput<typeof GradeSchema>

export const TextAnswerSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          'Output only. The answer value. Formatting used for different kinds of question: * ChoiceQuestion * `RADIO` or `DROP_DOWN`: A single string corresponding to the option that was selected. * `CHECKBOX`: Multiple strings corresponding to each option that was selected. * TextQuestion: The text that the user entered. * ScaleQuestion: A string containing the number that was selected. * DateQuestion * Without time or year: MM-DD e.g. "05-19" * With year: YYYY-MM-DD e.g. "1986-05-19" * With time: MM-DD HH:MM e.g. "05-19 14:51" * With year and time: YYYY-MM-DD HH:MM e.g. "1986-05-19 14:51" * TimeQuestion: String with time or duration in HH:MM format e.g. "14:51" * RowQuestion within QuestionGroupItem: The answer for each row of a QuestionGroupItem is represented as a separate Answer. Each will contain one string for `RADIO`-type choices or multiple strings for `CHECKBOX` choices.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An answer to a question represented as text.'),
)

export type TextAnswer = v.InferOutput<typeof TextAnswerSchema>

export const TextAnswersSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(
        v.array(TextAnswerSchema),
        v.description(
          'Output only. Answers to a question. For multiple-value ChoiceQuestions, each answer is a separate value.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("A question's answers as text."),
)

export type TextAnswers = v.InferOutput<typeof TextAnswersSchema>

export const AnswerSchema = v.pipe(
  v.partial(
    v.object({
      fileUploadAnswers: v.pipe(
        FileUploadAnswersSchema,
        v.description('Output only. The answers to a file upload question.'),
        v.metadata({ readOnly: true }),
      ),
      grade: v.pipe(
        GradeSchema,
        v.description('Output only. The grade for the answer if the form was a quiz.'),
        v.metadata({ readOnly: true }),
      ),
      questionId: v.pipe(
        v.string(),
        v.description("Output only. The question's ID. See also Question.question_id."),
        v.metadata({ readOnly: true }),
      ),
      textAnswers: v.pipe(
        TextAnswersSchema,
        v.description('Output only. The specific answers as text.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The submitted answer for a question.'),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const MediaPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      alignment: v.pipe(
        v.picklist(['ALIGNMENT_UNSPECIFIED', 'LEFT', 'RIGHT', 'CENTER']),
        v.description('Position of the media.'),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The width of the media in pixels. When the media is displayed, it is scaled to the smaller of this value or the width of the displayed form. The original aspect ratio of the media is preserved. If a width is not specified when the media is added to the form, it is set to the width of the media source. Width must be between 0 and 740, inclusive. Setting width to 0 or unspecified is only permitted when updating the media source.',
        ),
      ),
    }),
  ),
  v.description('Properties of the media.'),
)

export type MediaProperties = v.InferOutput<typeof MediaPropertiesSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      altText: v.pipe(
        v.string(),
        v.description(
          'A description of the image that is shown on hover and read by screenreaders.',
        ),
      ),
      contentUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A URI from which you can download the image; this is valid only for a limited time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      properties: v.pipe(MediaPropertiesSchema, v.description('Properties of an image.')),
      sourceUri: v.pipe(
        v.string(),
        v.description(
          'Input only. The source URI is the URI used to insert the image. The source URI can be empty when fetched.',
        ),
      ),
    }),
  ),
  v.description('Data representing an image.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const ImageItemSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(ImageSchema, v.description('Required. The image displayed in the item.')),
    }),
  ),
  v.description('An item containing an image.'),
)

export type ImageItem = v.InferOutput<typeof ImageItemSchema>

export const PageBreakItemSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A page break. The title and description of this item are shown at the top of the new page.',
  ),
)

export type PageBreakItem = v.InferOutput<typeof PageBreakItemSchema>

export const OptionSchema = v.pipe(
  v.partial(
    v.object({
      goToAction: v.pipe(
        v.picklist(['GO_TO_ACTION_UNSPECIFIED', 'NEXT_SECTION', 'RESTART_FORM', 'SUBMIT_FORM']),
        v.description('Section navigation type.'),
      ),
      goToSectionId: v.pipe(v.string(), v.description('Item ID of section header to go to.')),
      image: v.pipe(ImageSchema, v.description('Display image as an option.')),
      isOther: v.pipe(
        v.boolean(),
        v.description(
          'Whether the option is "other". Currently only applies to `RADIO` and `CHECKBOX` choice types, but is not allowed in a QuestionGroupItem.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Required. The choice as presented to the user.')),
    }),
  ),
  v.description('An option for a Choice question.'),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const ChoiceQuestionSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        v.array(OptionSchema),
        v.description('Required. List of options that a respondent must choose from.'),
      ),
      shuffle: v.pipe(
        v.boolean(),
        v.description(
          "Whether the options should be displayed in random order for different instances of the quiz. This is often used to prevent cheating by respondents who might be looking at another respondent's screen, or to address bias in a survey that might be introduced by always putting the same options first or last.",
        ),
      ),
      type: v.pipe(
        v.picklist(['CHOICE_TYPE_UNSPECIFIED', 'RADIO', 'CHECKBOX', 'DROP_DOWN']),
        v.description('Required. The type of choice question.'),
      ),
    }),
  ),
  v.description('A radio/checkbox/dropdown question.'),
)

export type ChoiceQuestion = v.InferOutput<typeof ChoiceQuestionSchema>

export const GridSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        ChoiceQuestionSchema,
        v.description(
          'Required. The choices shared by each question in the grid. In other words, the values of the columns. Only `CHECK_BOX` and `RADIO` choices are allowed.',
        ),
      ),
      shuffleQuestions: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, the questions are randomly ordered. In other words, the rows appear in a different order for every respondent.',
        ),
      ),
    }),
  ),
  v.description(
    'A grid of choices (radio or check boxes) with each row constituting a separate question. Each row has the same choices, which are shown as the columns.',
  ),
)

export type Grid = v.InferOutput<typeof GridSchema>

export const DateQuestionSchema = v.pipe(
  v.partial(
    v.object({
      includeTime: v.pipe(
        v.boolean(),
        v.description('Whether to include the time as part of the question.'),
      ),
      includeYear: v.pipe(
        v.boolean(),
        v.description('Whether to include the year as part of the question.'),
      ),
    }),
  ),
  v.description('A date question. Date questions default to just month + day.'),
)

export type DateQuestion = v.InferOutput<typeof DateQuestionSchema>

export const FileUploadQuestionSchema = v.pipe(
  v.partial(
    v.object({
      folderId: v.pipe(
        v.string(),
        v.description('Required. The ID of the Drive folder where uploaded files are stored.'),
      ),
      maxFileSize: v.pipe(
        v.string(),
        v.description(
          'Maximum number of bytes allowed for any single file uploaded to this question.',
        ),
      ),
      maxFiles: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of files that can be uploaded for this question in a single response.',
        ),
      ),
      types: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description('File types accepted by this question.'),
      ),
    }),
  ),
  v.description(
    'A file upload question. The API currently does not support creating file upload questions.',
  ),
)

export type FileUploadQuestion = v.InferOutput<typeof FileUploadQuestionSchema>

export const CorrectAnswerSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          'Required. The correct answer value. See the documentation for TextAnswer.value for details on how various value types are formatted.',
        ),
      ),
    }),
  ),
  v.description(
    'A single correct answer for a question. For multiple-valued (`CHECKBOX`) questions, several `CorrectAnswer`s may be needed to represent a single correct response option.',
  ),
)

export type CorrectAnswer = v.InferOutput<typeof CorrectAnswerSchema>

export const CorrectAnswersSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(
        v.array(CorrectAnswerSchema),
        v.description(
          'A list of correct answers. A quiz response can be automatically graded based on these answers. For single-valued questions, a response is marked correct if it matches any value in this list (in other words, multiple correct answers are possible). For multiple-valued (`CHECKBOX`) questions, a response is marked correct if it contains exactly the values in this list.',
        ),
      ),
    }),
  ),
  v.description('The answer key for a question.'),
)

export type CorrectAnswers = v.InferOutput<typeof CorrectAnswersSchema>

export const GradingSchema = v.pipe(
  v.partial(
    v.object({
      correctAnswers: v.pipe(
        CorrectAnswersSchema,
        v.description(
          'Required. The answer key for the question. Responses are automatically graded based on this field.',
        ),
      ),
      generalFeedback: v.pipe(
        FeedbackSchema,
        v.description(
          "The feedback displayed for all answers. This is commonly used for short answer questions when a quiz owner wants to quickly give respondents some sense of whether they answered the question correctly before they've had a chance to officially grade the response. General feedback cannot be set for automatically graded multiple choice questions.",
        ),
      ),
      pointValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The maximum number of points a respondent can automatically get for a correct answer. This must not be negative.',
        ),
      ),
      whenRight: v.pipe(
        FeedbackSchema,
        v.description(
          'The feedback displayed for correct responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
        ),
      ),
      whenWrong: v.pipe(
        FeedbackSchema,
        v.description(
          'The feedback displayed for incorrect responses. This feedback can only be set for multiple choice questions that have correct answers provided.',
        ),
      ),
    }),
  ),
  v.description('Grading for a single question'),
)

export type Grading = v.InferOutput<typeof GradingSchema>

export const RowQuestionSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('Required. The title for the single row in the QuestionGroupItem.'),
      ),
    }),
  ),
  v.description('Configuration for a question that is part of a question group.'),
)

export type RowQuestion = v.InferOutput<typeof RowQuestionSchema>

export const ScaleQuestionSchema = v.pipe(
  v.partial(
    v.object({
      high: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The highest possible value for the scale.'),
      ),
      highLabel: v.pipe(
        v.string(),
        v.description('The label to display describing the highest point on the scale.'),
      ),
      low: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The lowest possible value for the scale.'),
      ),
      lowLabel: v.pipe(
        v.string(),
        v.description('The label to display describing the lowest point on the scale.'),
      ),
    }),
  ),
  v.description('A scale question. The user has a range of numeric values to choose from.'),
)

export type ScaleQuestion = v.InferOutput<typeof ScaleQuestionSchema>

export const TextQuestionSchema = v.pipe(
  v.partial(
    v.object({
      paragraph: v.pipe(
        v.boolean(),
        v.description(
          'Whether the question is a paragraph question or not. If not, the question is a short text question.',
        ),
      ),
    }),
  ),
  v.description('A text-based question.'),
)

export type TextQuestion = v.InferOutput<typeof TextQuestionSchema>

export const TimeQuestionSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the question is about an elapsed time. Otherwise it is about a time of day.',
        ),
      ),
    }),
  ),
  v.description('A time question.'),
)

export type TimeQuestion = v.InferOutput<typeof TimeQuestionSchema>

export const QuestionSchema = v.pipe(
  v.partial(
    v.object({
      choiceQuestion: v.pipe(
        ChoiceQuestionSchema,
        v.description('A respondent can choose from a pre-defined set of options.'),
      ),
      dateQuestion: v.pipe(DateQuestionSchema, v.description('A respondent can enter a date.')),
      fileUploadQuestion: v.pipe(
        FileUploadQuestionSchema,
        v.description('A respondent can upload one or more files.'),
      ),
      grading: v.pipe(GradingSchema, v.description('Grading setup for the question.')),
      questionId: v.pipe(
        v.string(),
        v.description(
          'Read only. The question ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description(
          'Whether the question must be answered in order for a respondent to submit their response.',
        ),
      ),
      rowQuestion: v.pipe(RowQuestionSchema, v.description('A row of a QuestionGroupItem.')),
      scaleQuestion: v.pipe(
        ScaleQuestionSchema,
        v.description('A respondent can choose a number from a range.'),
      ),
      textQuestion: v.pipe(
        TextQuestionSchema,
        v.description('A respondent can enter a free text response.'),
      ),
      timeQuestion: v.pipe(TimeQuestionSchema, v.description('A respondent can enter a time.')),
    }),
  ),
  v.description('Any question. The specific type of question is known by its `kind`.'),
)

export type Question = v.InferOutput<typeof QuestionSchema>

export const QuestionGroupItemSchema = v.pipe(
  v.partial(
    v.object({
      grid: v.pipe(
        GridSchema,
        v.description(
          'The question group is a grid with rows of multiple choice questions that share the same options. When `grid` is set, all questions in the group must be of kind `row`.',
        ),
      ),
      image: v.pipe(
        ImageSchema,
        v.description(
          'The image displayed within the question group above the specific questions.',
        ),
      ),
      questions: v.pipe(
        v.array(QuestionSchema),
        v.description(
          'Required. A list of questions that belong in this question group. A question must only belong to one group. The `kind` of the group may affect what types of questions are allowed.',
        ),
      ),
    }),
  ),
  v.description('Defines a question that comprises multiple questions grouped together.'),
)

export type QuestionGroupItem = v.InferOutput<typeof QuestionGroupItemSchema>

export const QuestionItemSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(ImageSchema, v.description('The image displayed within the question.')),
      question: v.pipe(QuestionSchema, v.description('Required. The displayed question.')),
    }),
  ),
  v.description('A form item containing a single question.'),
)

export type QuestionItem = v.InferOutput<typeof QuestionItemSchema>

export const TextItemSchema = v.pipe(v.partial(v.object({})), v.description('A text item.'))

export type TextItem = v.InferOutput<typeof TextItemSchema>

export const VideoSchema = v.pipe(
  v.partial(
    v.object({
      properties: v.pipe(MediaPropertiesSchema, v.description('Properties of a video.')),
      youtubeUri: v.pipe(v.string(), v.description('Required. A YouTube URI.')),
    }),
  ),
  v.description('Data representing a video.'),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoItemSchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(v.string(), v.description('The text displayed below the video.')),
      video: v.pipe(VideoSchema, v.description('Required. The video displayed in the item.')),
    }),
  ),
  v.description('An item containing a video.'),
)

export type VideoItem = v.InferOutput<typeof VideoItemSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the item.')),
      imageItem: v.pipe(ImageItemSchema, v.description('Displays an image on the page.')),
      itemId: v.pipe(
        v.string(),
        v.description(
          'The item ID. On creation, it can be provided but the ID must not be already used in the form. If not provided, a new ID is assigned.',
        ),
      ),
      pageBreakItem: v.pipe(PageBreakItemSchema, v.description('Starts a new page with a title.')),
      questionGroupItem: v.pipe(
        QuestionGroupItemSchema,
        v.description('Poses one or more questions to the user with a single major prompt.'),
      ),
      questionItem: v.pipe(QuestionItemSchema, v.description('Poses a question to the user.')),
      textItem: v.pipe(
        TextItemSchema,
        v.description('Displays a title and description on the page.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the item.')),
      videoItem: v.pipe(VideoItemSchema, v.description('Displays a video on the page.')),
    }),
  ),
  v.description('A single item of the form. `kind` defines which kind of item it is.'),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The index of an item in the form. This must be in the range [0..*N*), where *N* is the number of items in the form.',
        ),
      ),
    }),
  ),
  v.description('A specific location in a form.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const CreateItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      item: v.pipe(ItemSchema, v.description('Required. The item to create.')),
      location: v.pipe(LocationSchema, v.description('Required. Where to place the new item.')),
    }),
  ),
  v.description('Create an item in a form.'),
)

export type CreateItemRequest = v.InferOutput<typeof CreateItemRequestSchema>

export const DeleteItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      location: v.pipe(
        LocationSchema,
        v.description('Required. The location of the item to delete.'),
      ),
    }),
  ),
  v.description('Delete an item in a form.'),
)

export type DeleteItemRequest = v.InferOutput<typeof DeleteItemRequestSchema>

export const MoveItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      newLocation: v.pipe(
        LocationSchema,
        v.description('Required. The new location for the item.'),
      ),
      originalLocation: v.pipe(
        LocationSchema,
        v.description('Required. The location of the item to move.'),
      ),
    }),
  ),
  v.description('Move an item in a form.'),
)

export type MoveItemRequest = v.InferOutput<typeof MoveItemRequestSchema>

export const InfoSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the form.')),
      documentTitle: v.pipe(
        v.string(),
        v.description(
          'Output only. The title of the document which is visible in Drive. If `Info.title` is empty, `document_title` may appear in its place in the Google Forms UI and be visible to responders. `document_title` can be set on create, but cannot be modified by a batchUpdate request. Please use the [Google Drive API](https://developers.google.com/drive/api/v3/reference/files/update) if you need to programmatically update `document_title`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Required. The title of the form which is visible to responders.'),
      ),
    }),
  ),
  v.description('The general information for a form.'),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const UpdateFormInfoRequestSchema = v.pipe(
  v.partial(
    v.object({
      info: v.pipe(InfoSchema, v.description('The info to update.')),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `info` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
        ),
      ),
    }),
  ),
  v.description("Update Form's Info."),
)

export type UpdateFormInfoRequest = v.InferOutput<typeof UpdateFormInfoRequestSchema>

export const UpdateItemRequestSchema = v.pipe(
  v.partial(
    v.object({
      item: v.pipe(
        ItemSchema,
        v.description(
          'Required. New values for the item. Note that item and question IDs are used if they are provided (and are in the field mask). If an ID is blank (and in the field mask) a new ID is generated. This means you can modify an item by getting the form via forms.get, modifying your local copy of that item to be how you want it, and using UpdateItemRequest to write it back, with the IDs being the same (or not in the field mask).',
        ),
      ),
      location: v.pipe(
        LocationSchema,
        v.description('Required. The location identifying the item to update.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description('Required. Only values named in this mask are changed.'),
      ),
    }),
  ),
  v.description('Update an item in a form.'),
)

export type UpdateItemRequest = v.InferOutput<typeof UpdateItemRequestSchema>

export const QuizSettingsSchema = v.pipe(
  v.partial(
    v.object({
      isQuiz: v.pipe(
        v.boolean(),
        v.description(
          'Whether this form is a quiz or not. When true, responses are graded based on question Grading. Upon setting to false, all question Grading is deleted.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings related to quiz forms and grading. These must be updated with the UpdateSettingsRequest.',
  ),
)

export type QuizSettings = v.InferOutput<typeof QuizSettingsSchema>

export const FormSettingsSchema = v.pipe(
  v.partial(
    v.object({
      quizSettings: v.pipe(
        QuizSettingsSchema,
        v.description('Settings related to quiz forms and grading.'),
      ),
    }),
  ),
  v.description("A form's settings."),
)

export type FormSettings = v.InferOutput<typeof FormSettingsSchema>

export const UpdateSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      settings: v.pipe(FormSettingsSchema, v.description('Required. The settings to update with.')),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. Only values named in this mask are changed. At least one field must be specified. The root `settings` is implied and should not be specified. A single `"*"` can be used as short-hand for updating every field.',
        ),
      ),
    }),
  ),
  v.description("Update Form's FormSettings."),
)

export type UpdateSettingsRequest = v.InferOutput<typeof UpdateSettingsRequestSchema>

export const RequestSchema = v.pipe(
  v.partial(
    v.object({
      createItem: v.pipe(CreateItemRequestSchema, v.description('Create a new item.')),
      deleteItem: v.pipe(DeleteItemRequestSchema, v.description('Delete an item.')),
      moveItem: v.pipe(
        MoveItemRequestSchema,
        v.description('Move an item to a specified location.'),
      ),
      updateFormInfo: v.pipe(UpdateFormInfoRequestSchema, v.description("Update Form's Info.")),
      updateItem: v.pipe(UpdateItemRequestSchema, v.description('Update an item.')),
      updateSettings: v.pipe(
        UpdateSettingsRequestSchema,
        v.description("Updates the Form's settings."),
      ),
    }),
  ),
  v.description('The kinds of update requests that can be made.'),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const WriteControlSchema = v.pipe(
  v.partial(
    v.object({
      requiredRevisionId: v.pipe(
        v.string(),
        v.description(
          'The revision ID of the form that the write request is applied to. If this is not the latest revision of the form, the request is not processed and returns a 400 bad request error.',
        ),
      ),
      targetRevisionId: v.pipe(
        v.string(),
        v.description(
          'The target revision ID of the form that the write request is applied to. If changes have occurred after this revision, the changes in this update request are transformed against those changes. This results in a new revision of the form that incorporates both the changes in the request and the intervening changes, with the server resolving conflicting changes. The target revision ID may only be used to write to recent versions of a form. If the target revision is too far behind the latest revision, the request is not processed and returns a 400 (Bad Request Error). The request may be retried after reading the latest version of the form. In most cases a target revision ID remains valid for several minutes after it is read, but for frequently-edited forms this window may be shorter.',
        ),
      ),
    }),
  ),
  v.description('Provides control over how write requests are executed.'),
)

export type WriteControl = v.InferOutput<typeof WriteControlSchema>

export const BatchUpdateFormRequestSchema = v.pipe(
  v.partial(
    v.object({
      includeFormInResponse: v.pipe(
        v.boolean(),
        v.description('Whether to return an updated version of the model in the response.'),
      ),
      requests: v.pipe(
        v.array(RequestSchema),
        v.description('Required. The update requests of this batch.'),
      ),
      writeControl: v.pipe(
        WriteControlSchema,
        v.description('Provides control over how write requests are executed.'),
      ),
    }),
  ),
  v.description(
    'A batch of updates to perform on a form. All the specified updates are made or none of them are.',
  ),
)

export type BatchUpdateFormRequest = v.InferOutput<typeof BatchUpdateFormRequestSchema>

export const FormSchema = v.pipe(
  v.partial(
    v.object({
      formId: v.pipe(
        v.string(),
        v.description('Output only. The form ID.'),
        v.metadata({ readOnly: true }),
      ),
      info: v.pipe(InfoSchema, v.description('Required. The title and description of the form.')),
      items: v.pipe(
        v.array(ItemSchema),
        v.description(
          "Required. A list of the form's items, which can include section headers, questions, embedded media, etc.",
        ),
      ),
      linkedSheetId: v.pipe(
        v.string(),
        v.description(
          'Output only. The ID of the linked Google Sheet which is accumulating responses from this Form (if such a Sheet exists).',
        ),
        v.metadata({ readOnly: true }),
      ),
      responderUri: v.pipe(
        v.string(),
        v.description(
          'Output only. The form URI to share with responders. This opens a page that allows the user to submit responses but not edit the questions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. The revision ID of the form. Used in the WriteControl in update requests to identify the revision on which the changes are based. The format of the revision ID may change over time, so it should be treated opaquely. A returned revision ID is only guaranteed to be valid for 24 hours after it has been returned and cannot be shared across users. If the revision ID is unchanged between calls, then the form has not changed. Conversely, a changed ID (for the same form and user) usually means the form has been updated; however, a changed ID can also be due to internal factors such as ID format changes.',
        ),
        v.metadata({ readOnly: true }),
      ),
      settings: v.pipe(
        FormSettingsSchema,
        v.description(
          "The form's settings. This must be updated with UpdateSettingsRequest; it is ignored during `forms.create` and UpdateFormInfoRequest.",
        ),
      ),
    }),
  ),
  v.description(
    'A Google Forms document. A form is created in Drive, and deleting a form or changing its access protections is done via the [Drive API](https://developers.google.com/drive/api/v3/about-sdk).',
  ),
)

export type Form = v.InferOutput<typeof FormSchema>

export const CreateItemResponseSchema = v.pipe(
  v.partial(
    v.object({
      itemId: v.pipe(v.string(), v.description('The ID of the created item.')),
      questionId: v.pipe(
        v.array(v.string()),
        v.description(
          'The ID of the question created as part of this item, for a question group it lists IDs of all the questions created for this item.',
        ),
      ),
    }),
  ),
  v.description('The result of creating an item.'),
)

export type CreateItemResponse = v.InferOutput<typeof CreateItemResponseSchema>

export const ResponseSchema = v.pipe(
  v.partial(
    v.object({
      createItem: v.pipe(
        CreateItemResponseSchema,
        v.description('The result of creating an item.'),
      ),
    }),
  ),
  v.description('A single response from an update.'),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const BatchUpdateFormResponseSchema = v.pipe(
  v.partial(
    v.object({
      form: v.pipe(
        FormSchema,
        v.description(
          'Based on the bool request field `include_form_in_response`, a form with all applied mutations/updates is returned or not. This may be later than the revision ID created by these changes.',
        ),
      ),
      replies: v.pipe(
        v.array(ResponseSchema),
        v.description(
          'The reply of the updates. This maps 1:1 with the update requests, although replies to some requests may be empty.',
        ),
      ),
      writeControl: v.pipe(
        WriteControlSchema,
        v.description('The updated write control after applying the request.'),
      ),
    }),
  ),
  v.description('Response to a BatchUpdateFormRequest.'),
)

export type BatchUpdateFormResponse = v.InferOutput<typeof BatchUpdateFormResponseSchema>

export const CloudPubsubTopicSchema = v.pipe(
  v.partial(
    v.object({
      topicName: v.pipe(
        v.string(),
        v.description(
          'Required. A fully qualified Pub/Sub topic name to publish the events to. This topic must be owned by the calling project and already exist in Pub/Sub.',
        ),
      ),
    }),
  ),
  v.description('A Pub/Sub topic.'),
)

export type CloudPubsubTopic = v.InferOutput<typeof CloudPubsubTopicSchema>

export const WatchTargetSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(
        CloudPubsubTopicSchema,
        v.description(
          'A Pub/Sub topic. To receive notifications, the topic must grant publish privileges to the Forms service account `serviceAccount:forms-notifications@system.gserviceaccount.com`. Only the project that owns a topic may create a watch with it. Pub/Sub delivery guarantees should be considered.',
        ),
      ),
    }),
  ),
  v.description('The target for notification delivery.'),
)

export type WatchTarget = v.InferOutput<typeof WatchTargetSchema>

export const WatchSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when this was created.'),
        v.metadata({ readOnly: true }),
      ),
      errorType: v.pipe(
        v.picklist([
          'ERROR_TYPE_UNSPECIFIED',
          'PROJECT_NOT_AUTHORIZED',
          'NO_USER_ACCESS',
          'OTHER_ERRORS',
        ]),
        v.description(
          'Output only. The most recent error type for an attempted delivery. To begin watching the form again a call can be made to watches.renew which also clears this error information.',
        ),
        v.metadata({ readOnly: true }),
      ),
      eventType: v.pipe(
        v.picklist(['EVENT_TYPE_UNSPECIFIED', 'SCHEMA', 'RESPONSES']),
        v.description('Required. Which event type to watch for.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp for when this will expire. Each watches.renew call resets this to seven days in the future.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. The ID of this watch. See notes on CreateWatchRequest.watch_id.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED']),
        v.description(
          'Output only. The current state of the watch. Additional details about suspended watches can be found by checking the `error_type`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(WatchTargetSchema, v.description('Required. Where to send the notification.')),
    }),
  ),
  v.description(
    "A watch for events for a form. When the designated event happens, a notification will be published to the specified target. The notification's attributes will include a `formId` key that has the ID of the watched form and an `eventType` key that has the string of the type. Messages are sent with at-least-once delivery and are only dropped in extraordinary circumstances. Typically all notifications should be reliably delivered within a few seconds; however, in some situations notifications may be delayed. A watch expires seven days after it is created unless it is renewed with watches.renew",
  ),
)

export type Watch = v.InferOutput<typeof WatchSchema>

export const CreateWatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      watch: v.pipe(
        WatchSchema,
        v.description(
          'Required. The watch object. No ID should be set on this object; use `watch_id` instead.',
        ),
      ),
      watchId: v.pipe(
        v.string(),
        v.description(
          'The ID to use for the watch. If specified, the ID must not already be in use. If not specified, an ID is generated. This value should be 4-63 characters, and valid characters are /a-z-/.',
        ),
      ),
    }),
  ),
  v.description('Create a new watch.'),
)

export type CreateWatchRequest = v.InferOutput<typeof CreateWatchRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FormResponseSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.pipe(
        v.record(v.string(), AnswerSchema),
        v.description('Output only. The actual answers to the questions, keyed by question_id.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp for the first time the response was submitted.'),
        v.metadata({ readOnly: true }),
      ),
      formId: v.pipe(
        v.string(),
        v.description('Output only. The form ID.'),
        v.metadata({ readOnly: true }),
      ),
      lastSubmittedTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp for the most recent time the response was submitted. Does not track changes to grades.',
        ),
        v.metadata({ readOnly: true }),
      ),
      respondentEmail: v.pipe(
        v.string(),
        v.description('Output only. The email address (if collected) for the respondent.'),
        v.metadata({ readOnly: true }),
      ),
      responseId: v.pipe(
        v.string(),
        v.description('Output only. The response ID.'),
        v.metadata({ readOnly: true }),
      ),
      totalScore: v.pipe(
        v.number(),
        v.description(
          'Output only. The total number of points the respondent received for their submission Only set if the form was a quiz and the response was graded. This includes points automatically awarded via autograding adjusted by any manual corrections entered by the form owner.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A form response.'),
)

export type FormResponse = v.InferOutput<typeof FormResponseSchema>

export const ListFormResponsesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If set, there are more responses. To get the next page of responses, provide this as `page_token` in a future request.',
        ),
      ),
      responses: v.pipe(
        v.array(FormResponseSchema),
        v.description(
          'The returned form responses. Note: The `formId` field is not returned in the `FormResponse` object for list requests.',
        ),
      ),
    }),
  ),
  v.description('Response to a ListFormResponsesRequest.'),
)

export type ListFormResponsesResponse = v.InferOutput<typeof ListFormResponsesResponseSchema>

export const ListWatchesResponseSchema = v.pipe(
  v.partial(
    v.object({ watches: v.pipe(v.array(WatchSchema), v.description('The returned watches.')) }),
  ),
  v.description('The response of a ListWatchesRequest.'),
)

export type ListWatchesResponse = v.InferOutput<typeof ListWatchesResponseSchema>

export const RenewWatchRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Renew an existing Watch for seven days.'),
)

export type RenewWatchRequest = v.InferOutput<typeof RenewWatchRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FormSchema,
  response: FormSchema,
})

export const getV1FormsFormIdHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FormSchema,
})

export const getV1FormsFormIdResponsesHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListFormResponsesResponseSchema,
})

export const getV1FormsFormIdResponsesResponseIdHandler = defineHandler({
  param: v.object({ formId: v.string(), responseId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FormResponseSchema,
})

export const getV1FormsFormIdWatchesHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListWatchesResponseSchema,
})

export const postV1FormsFormIdWatchesHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateWatchRequestSchema,
  response: WatchSchema,
})

export const deleteV1FormsFormIdWatchesWatchIdHandler = defineHandler({
  param: v.object({ formId: v.string(), watchId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1FormsFormIdWatchesWatchIdRenewHandler = defineHandler({
  param: v.object({ formId: v.string(), watchId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RenewWatchRequestSchema,
  response: WatchSchema,
})

export const postV1FormsFormIdBatchUpdateHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchUpdateFormRequestSchema,
  response: BatchUpdateFormResponseSchema,
})
