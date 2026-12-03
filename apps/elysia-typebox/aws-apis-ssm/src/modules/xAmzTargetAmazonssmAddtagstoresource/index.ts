import { Elysia } from 'elysia'
import {
  AddTagsToResourceRequestSchema,
  AddTagsToResourceResultSchema,
  InternalServerErrorSchema,
  InvalidResourceIdSchema,
  InvalidResourceTypeSchema,
  ResourceIdSchema,
  ResourceTypeForTaggingSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TooManyTagsErrorSchema,
  TooManyUpdatesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmAddtagstoresourceModel } from './model'

export const xAmzTargetAmazonssmAddtagstoresource = new Elysia()
  .model({
    AddTagsToResourceRequest: AddTagsToResourceRequestSchema,
    AddTagsToResourceResult: AddTagsToResourceResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidResourceId: InvalidResourceIdSchema,
    InvalidResourceType: InvalidResourceTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceTypeForTagging: ResourceTypeForTaggingSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TooManyTagsError: TooManyTagsErrorSchema,
    TooManyUpdates: TooManyUpdatesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.AddTagsToResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmAddtagstoresourceModel.AddTagsToResourceHeaders,
    body: 'AddTagsToResourceRequest',
    response: {
      200: 'AddTagsToResourceResult',
      480: 'InvalidResourceType',
      481: 'InvalidResourceId',
      482: 'InternalServerError',
      483: 'TooManyTagsError',
      484: 'TooManyUpdates',
    },
    detail: {
      tags: [],
      description:
        "<p>Adds or overwrites one or more tags for the specified resource. <i>Tags</i> are metadata that you can assign to your automations, documents, managed nodes, maintenance windows, Parameter Store parameters, and patch baselines. Tags enable you to categorize your resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. For example, you could define a set of tags for your account's managed nodes that helps you track each node's owner and stack level. For example:</p> <ul> <li> <p> <code>Key=Owner,Value=DbAdmin</code> </p> </li> <li> <p> <code>Key=Owner,Value=SysAdmin</code> </p> </li> <li> <p> <code>Key=Owner,Value=Dev</code> </p> </li> <li> <p> <code>Key=Stack,Value=Production</code> </p> </li> <li> <p> <code>Key=Stack,Value=Pre-Production</code> </p> </li> <li> <p> <code>Key=Stack,Value=Test</code> </p> </li> </ul> <p>Most resources can have a maximum of 50 tags. Automations can have a maximum of 5 tags.</p> <p>We recommend that you devise a set of tag keys that meets your needs for each resource type. Using a consistent set of tag keys makes it easier for you to manage your resources. You can search and filter the resources based on the tags you add. Tags don't have any semantic meaning to and are interpreted strictly as a string of characters.</p> <p>For more information about using tags with Amazon Elastic Compute Cloud (Amazon EC2) instances, see <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html\">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.</p>",
      operationId: 'AddTagsToResource',
    },
  })
