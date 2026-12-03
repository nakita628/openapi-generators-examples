import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteTagsOutputSchema, DeleteTagsInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTags',
  describeRoute({
    operationId: 'DeleteTags',
    description:
      "<p>Deletes the specified tags from an SageMaker resource.</p> <p>To list a resource's tags, use the <code>ListTags</code> API. </p> <note> <p>When you call this API to delete tags from a hyperparameter tuning job, the deleted tags are not removed from training jobs that the hyperparameter tuning job launched before you called this API.</p> </note> <note> <p>When you call this API to delete tags from a SageMaker Studio Domain or User Profile, the deleted tags are not removed from Apps that the SageMaker Studio Domain or User Profile launched before you called this API.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTagsOutputSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteTags'),
    }),
  ),
  validator('json', DeleteTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
