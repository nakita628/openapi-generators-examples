import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DateTimeSchema,
  FailureReasonSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  ListMedicalTranscriptionJobsRequestSchema,
  ListMedicalTranscriptionJobsResponseSchema,
  MaxResultsSchema,
  MedicalContentIdentificationTypeSchema,
  MedicalTranscriptionJobSummariesSchema,
  MedicalTranscriptionJobSummarySchema,
  NextTokenSchema,
  OutputLocationTypeSchema,
  SpecialtySchema,
  TranscriptionJobNameSchema,
  TranscriptionJobStatusSchema,
  TypeSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListmedicaltranscriptionjobsModel } from './model'

export const xAmzTargetTranscribeListmedicaltranscriptionjobs = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListMedicalTranscriptionJobsRequest: ListMedicalTranscriptionJobsRequestSchema,
    ListMedicalTranscriptionJobsResponse: ListMedicalTranscriptionJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    MedicalContentIdentificationType: MedicalContentIdentificationTypeSchema,
    MedicalTranscriptionJobSummaries: MedicalTranscriptionJobSummariesSchema,
    MedicalTranscriptionJobSummary: MedicalTranscriptionJobSummarySchema,
    NextToken: NextTokenSchema,
    OutputLocationType: OutputLocationTypeSchema,
    Specialty: SpecialtySchema,
    TranscriptionJobName: TranscriptionJobNameSchema,
    TranscriptionJobStatus: TranscriptionJobStatusSchema,
    Type: TypeSchema,
  })
  .post(
    '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetTranscribeListmedicaltranscriptionjobsModel.ListMedicalTranscriptionJobsQuery,
      headers:
        XAmzTargetTranscribeListmedicaltranscriptionjobsModel.ListMedicalTranscriptionJobsHeaders,
      body: 'ListMedicalTranscriptionJobsRequest',
      response: {
        200: 'ListMedicalTranscriptionJobsResponse',
        480: 'BadRequestException',
        481: 'LimitExceededException',
        482: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides a list of medical transcription jobs that match the specified criteria. If no criteria are specified, all medical transcription jobs are returned.</p> <p>To get detailed information about a specific medical transcription job, use the operation.</p>',
        operationId: 'ListMedicalTranscriptionJobs',
      },
    },
  )
