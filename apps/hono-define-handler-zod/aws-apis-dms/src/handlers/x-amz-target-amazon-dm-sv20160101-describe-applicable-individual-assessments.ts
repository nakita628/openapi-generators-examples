import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeApplicableIndividualAssessmentsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
