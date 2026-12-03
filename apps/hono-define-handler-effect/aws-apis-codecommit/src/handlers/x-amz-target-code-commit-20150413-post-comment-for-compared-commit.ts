import { Hono } from 'hono'
import { postXAmzTargetCodeCommit20150413PostCommentForComparedCommitHandler } from '../routes'

export const xAmzTargetCodeCommit20150413PostCommentForComparedCommitHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
  postXAmzTargetCodeCommit20150413PostCommentForComparedCommitHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
