import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413GetCommentsForComparedCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413GetCommentsForComparedCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
  postXAmzTargetCodeCommit20150413GetCommentsForComparedCommitHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
