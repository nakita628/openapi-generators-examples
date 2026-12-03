import { Elysia } from 'elysia'
import {
  AnswerSchema,
  ChoiceQuestionSchema,
  CloudPubsubTopicSchema,
  CorrectAnswerSchema,
  CorrectAnswersSchema,
  CreateWatchRequestSchema,
  DateQuestionSchema,
  EmptySchema,
  ExtraMaterialSchema,
  FeedbackSchema,
  FileUploadAnswerSchema,
  FileUploadAnswersSchema,
  FileUploadQuestionSchema,
  FormSchema,
  FormResponseSchema,
  FormSettingsSchema,
  GradeSchema,
  GradingSchema,
  GridSchema,
  ImageSchema,
  ImageItemSchema,
  InfoSchema,
  ItemSchema,
  ListFormResponsesResponseSchema,
  ListWatchesResponseSchema,
  MediaPropertiesSchema,
  OptionSchema,
  PageBreakItemSchema,
  QuestionSchema,
  QuestionGroupItemSchema,
  QuestionItemSchema,
  QuizSettingsSchema,
  RowQuestionSchema,
  ScaleQuestionSchema,
  TextAnswerSchema,
  TextAnswersSchema,
  TextItemSchema,
  TextLinkSchema,
  TextQuestionSchema,
  TimeQuestionSchema,
  VideoSchema,
  VideoItemSchema,
  VideoLinkSchema,
  WatchSchema,
  WatchTargetSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Answer: AnswerSchema,
    ChoiceQuestion: ChoiceQuestionSchema,
    CloudPubsubTopic: CloudPubsubTopicSchema,
    CorrectAnswer: CorrectAnswerSchema,
    CorrectAnswers: CorrectAnswersSchema,
    CreateWatchRequest: CreateWatchRequestSchema,
    DateQuestion: DateQuestionSchema,
    Empty: EmptySchema,
    ExtraMaterial: ExtraMaterialSchema,
    Feedback: FeedbackSchema,
    FileUploadAnswer: FileUploadAnswerSchema,
    FileUploadAnswers: FileUploadAnswersSchema,
    FileUploadQuestion: FileUploadQuestionSchema,
    Form: FormSchema,
    FormResponse: FormResponseSchema,
    FormSettings: FormSettingsSchema,
    Grade: GradeSchema,
    Grading: GradingSchema,
    Grid: GridSchema,
    Image: ImageSchema,
    ImageItem: ImageItemSchema,
    Info: InfoSchema,
    Item: ItemSchema,
    ListFormResponsesResponse: ListFormResponsesResponseSchema,
    ListWatchesResponse: ListWatchesResponseSchema,
    MediaProperties: MediaPropertiesSchema,
    Option: OptionSchema,
    PageBreakItem: PageBreakItemSchema,
    Question: QuestionSchema,
    QuestionGroupItem: QuestionGroupItemSchema,
    QuestionItem: QuestionItemSchema,
    QuizSettings: QuizSettingsSchema,
    RowQuestion: RowQuestionSchema,
    ScaleQuestion: ScaleQuestionSchema,
    TextAnswer: TextAnswerSchema,
    TextAnswers: TextAnswersSchema,
    TextItem: TextItemSchema,
    TextLink: TextLinkSchema,
    TextQuestion: TextQuestionSchema,
    TimeQuestion: TimeQuestionSchema,
    Video: VideoSchema,
    VideoItem: VideoItemSchema,
    VideoLink: VideoLinkSchema,
    Watch: WatchSchema,
    WatchTarget: WatchTargetSchema,
  })
  .post('/v1/forms', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.formsFormsCreateQuery,
    body: 'Form',
    response: { 200: 'Form' },
    detail: {
      tags: ['forms'],
      description:
        'Create a new form using the title given in the provided form message in the request. *Important:* Only the form.info.title and form.info.document_title fields are copied to the new form. All other fields including the form description, items and settings are disallowed. To create a new form and add items, you must first call forms.create to create an empty form with a title and (optional) document title, and then call forms.update to add the items.',
      operationId: 'forms.forms.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
      ],
    },
  })
  .get('/v1/forms/:formId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsGetParams,
    query: V1Model.formsFormsGetQuery,
    response: { 200: 'Form' },
    detail: {
      tags: ['forms'],
      description: 'Get a form.',
      operationId: 'forms.forms.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
      ],
    },
  })
  .get('/v1/forms/:formId/responses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsResponsesListParams,
    query: V1Model.formsFormsResponsesListQuery,
    response: { 200: 'ListFormResponsesResponse' },
    detail: {
      tags: ['forms'],
      description: "List a form's responses.",
      operationId: 'forms.forms.responses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
    },
  })
  .get('/v1/forms/:formId/responses/:responseId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsResponsesGetParams,
    query: V1Model.formsFormsResponsesGetQuery,
    response: { 200: 'FormResponse' },
    detail: {
      tags: ['forms'],
      description: 'Get one response from the form.',
      operationId: 'forms.forms.responses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
    },
  })
  .get('/v1/forms/:formId/watches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsWatchesListParams,
    query: V1Model.formsFormsWatchesListQuery,
    response: { 200: 'ListWatchesResponse' },
    detail: {
      tags: ['forms'],
      description:
        'Return a list of the watches owned by the invoking project. The maximum number of watches is two: For each invoker, the limit is one for each event type per form.',
      operationId: 'forms.forms.watches.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
    },
  })
  .post('/v1/forms/:formId/watches', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsWatchesCreateParams,
    query: V1Model.formsFormsWatchesCreateQuery,
    body: 'CreateWatchRequest',
    response: { 200: 'Watch' },
    detail: {
      tags: ['forms'],
      description:
        'Create a new watch. If a watch ID is provided, it must be unused. For each invoking project, the per form limit is one watch per Watch.EventType. A watch expires seven days after it is created (see Watch.expire_time).',
      operationId: 'forms.forms.watches.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
    },
  })
  .delete('/v1/forms/:formId/watches/:watchId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.formsFormsWatchesDeleteParams,
    query: V1Model.formsFormsWatchesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['forms'],
      description: 'Delete a watch.',
      operationId: 'forms.forms.watches.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.body.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.body.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/forms.responses.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/forms.responses.readonly'],
        },
      ],
    },
  })
