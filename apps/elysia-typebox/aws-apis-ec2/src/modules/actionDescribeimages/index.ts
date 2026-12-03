import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeimagesModel } from './model'

export const actionDescribeimages = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimagesModel.GET_DescribeImagesQuery,
    headers: ActionDescribeimagesModel.GET_DescribeImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images available to you.</p> <p>The images available to you include public images, private images that you own, and private images owned by other Amazon Web Services accounts for which you have explicit launch permissions.</p> <p>Recently deregistered images appear in the returned results for a short interval and then return empty results. After all instances that reference a deregistered AMI are terminated, specifying the ID of the image will eventually return an error indicating that the AMI ID cannot be found.</p>',
      operationId: 'GET_DescribeImages',
    },
  })
  .post('/#Action=DescribeImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimagesModel.POST_DescribeImagesQuery,
    headers: ActionDescribeimagesModel.POST_DescribeImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified images (AMIs, AKIs, and ARIs) available to you or all of the images available to you.</p> <p>The images available to you include public images, private images that you own, and private images owned by other Amazon Web Services accounts for which you have explicit launch permissions.</p> <p>Recently deregistered images appear in the returned results for a short interval and then return empty results. After all instances that reference a deregistered AMI are terminated, specifying the ID of the image will eventually return an error indicating that the AMI ID cannot be found.</p>',
      operationId: 'POST_DescribeImages',
    },
  })
