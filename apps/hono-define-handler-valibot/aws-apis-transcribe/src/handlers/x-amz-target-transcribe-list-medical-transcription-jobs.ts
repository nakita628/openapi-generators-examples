import { Hono } from 'hono'
import { postXAmzTargetTranscribeListMedicalTranscriptionJobsHandler } from '../routes'

export const xAmzTargetTranscribeListMedicalTranscriptionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
  postXAmzTargetTranscribeListMedicalTranscriptionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
