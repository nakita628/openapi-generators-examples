import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListBucketsOutputSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'ListBuckets',
    description:
      '<p>Returns a list of all buckets owned by the authenticated sender of the request. To use this operation, you must have the <code>s3:ListAllMyBuckets</code> permission. </p> <p>For information about Amazon S3 buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/creating-buckets-s3.html">Creating, configuring, and working with Amazon S3 buckets</a>.</p>',
    externalDocs: {
      url: 'http://docs.amazonwebservices.com/AmazonS3/latest/API/RESTServiceGET.html',
    },
    responses: {
      '200': {
        description: 'Success',
        content: { 'text/xml': { schema: resolver(ListBucketsOutputSchema) } },
      },
    },
  }),
  validator('header', v.partial(v.object({ 'x-amz-security-token': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
