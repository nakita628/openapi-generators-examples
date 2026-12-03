import { Hono } from 'hono'
import { postXAmzTargetSageMakerListCandidatesForAutoMLJobHandler } from '../routes'

export const xAmzTargetSageMakerListCandidatesForAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCandidatesForAutoMLJob',
  postXAmzTargetSageMakerListCandidatesForAutoMLJobHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
