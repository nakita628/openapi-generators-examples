import { Elysia, t } from 'elysia'
import {
  DescriptionlessJobOptionsSchema,
  JobSchema,
  SubmitJobMediaUrlOptionsSchema,
  SubmitJobOptionsSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    DescriptionlessJobOptions: DescriptionlessJobOptionsSchema,
    Job: JobSchema,
    SubmitJobMediaUrlOptions: SubmitJobMediaUrlOptionsSchema,
    SubmitJobOptions: SubmitJobOptionsSchema,
  })
  .get('/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.GetListOfJobsQuery,
    response: { 200: JobsModel.GetListOfJobsResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Get List of Jobs',
      description:
        'Gets a list of transcription jobs submitted within the last 30 days in reverse chronological order up to the provided `limit` number of jobs per call. **Note:** Jobs older than 30 days will not be listed. Pagination is supported via passing the last job `id` from a previous call into `starting_after`.',
      operationId: 'GetListOfJobs',
    },
  })
  .post('/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubmitJobMediaUrlOptions',
    response: { 200: 'Job', 400: t.Void(), 401: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Submit Transcription Job',
      description:
        'Starts an asynchronous job to transcribe speech-to-text for a media file. Media files can be specified in two ways, either by including a public url to the media in the transcription job `options` or by uploading a local file as part of a multipart/form request.',
      operationId: 'SubmitTranscriptionJob',
    },
  })
  .get('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetJobByIdParams,
    response: { 200: 'Job', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Get Job By Id',
      description: 'Returns information about a transcription job',
      operationId: 'GetJobById',
    },
  })
  .delete('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteJobByIdParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Delete Job by Id',
      description:
        "Deletes a transcription job. All data related to the job, such as input media and transcript, will be permanently deleted. A job can only be deleted once it's completed (either with success or failure).",
      operationId: 'DeleteJobById',
    },
  })
  .get('/jobs/:id/captions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetCaptionsParams,
    query: JobsModel.GetCaptionsQuery,
    headers: JobsModel.GetCaptionsHeaders,
    response: {
      200: t.Void(),
      401: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Captions'],
      summary: 'Get Captions',
      description:
        'Returns the caption output for a transcription job. We currently support SubRip (SRT) and Web Video Text Tracks (VTT) output.\nCaption output format can be specified in the `Accept` header. Returns SRT by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete caption file. This is rare, but not impossible.\n',
      operationId: 'GetCaptions',
    },
  })
  .get('/jobs/:id/transcript', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JobsModel.GetTranscriptByIdParams,
    headers: JobsModel.GetTranscriptByIdHeaders,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 406: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Transcript'],
      summary: 'Get Transcript By Id',
      description:
        'Returns the transcript for a completed transcription job. Transcript can be returned as either JSON or plaintext format. Transcript output format can be specified in the `Accept` header. Returns JSON by default.\n***\nNote: For streaming jobs, transient failure of our storage during a live session may prevent the final hypothesis elements from saving properly, resulting in an incomplete transcript. This is rare, but not impossible. To guarantee 100% completeness, we recommend capturing all final hypothesis when you receive them on the client.\n',
      operationId: 'GetTranscriptById',
    },
  })
