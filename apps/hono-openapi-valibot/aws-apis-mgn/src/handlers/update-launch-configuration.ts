import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  BooleanSchema,
  CloudWatchLogGroupNameSchema,
  PostLaunchActionsDeploymentTypeSchema,
  S3LogBucketNameSchema,
  BoundedStringSchema,
  SsmDocumentsSchema,
  LaunchConfigurationSchema,
} from '../components'

export const updateLaunchConfigurationHandler = new Hono().post(
  '/UpdateLaunchConfiguration',
  describeRoute({
    operationId: 'UpdateLaunchConfiguration',
    description: 'Updates multiple LaunchConfigurations by Source Server ID.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LaunchConfigurationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      bootMode: v.optional(
        v.pipe(
          v.picklist(['LEGACY_BIOS', 'UEFI']),
          v.description('Update Launch configuration boot mode request.'),
        ),
      ),
      copyPrivateIp: v.optional(
        v.pipe(v.boolean(), v.description('Update Launch configuration copy Private IP request.')),
      ),
      copyTags: v.optional(
        v.pipe(v.boolean(), v.description('Update Launch configuration copy Tags request.')),
      ),
      enableMapAutoTagging: v.optional(
        v.pipe(v.boolean(), v.description('Enable map auto tagging.')),
      ),
      launchDisposition: v.optional(
        v.pipe(
          v.picklist(['STOPPED', 'STARTED']),
          v.description('Update Launch configuration launch disposition request.'),
        ),
      ),
      licensing: v.optional(
        v.pipe(
          v.partial(
            v.object({
              osByol: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
              ]),
            }),
          ),
          v.description('Configure Licensing.'),
        ),
      ),
      mapAutoTaggingMpeID: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('Launch configuration map auto tagging MPE ID.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description('Update Launch configuration name request.'),
        ),
      ),
      postLaunchActions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              cloudWatchLogGroupName: v.intersect([
                CloudWatchLogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description("AWS Systems Manager Command's CloudWatch log group name."),
                ),
              ]),
              deployment: v.intersect([
                PostLaunchActionsDeploymentTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Deployment type in which AWS Systems Manager Documents will be executed.',
                  ),
                ),
              ]),
              s3LogBucket: v.intersect([
                S3LogBucketNameSchema,
                v.pipe(v.any(), v.description("AWS Systems Manager Command's logs S3 log bucket.")),
              ]),
              s3OutputKeyPrefix: v.intersect([
                BoundedStringSchema,
                v.pipe(
                  v.any(),
                  v.description("AWS Systems Manager Command's logs S3 output key prefix."),
                ),
              ]),
              ssmDocuments: v.intersect([
                SsmDocumentsSchema,
                v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
              ]),
            }),
          ),
          v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
        ),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Update Launch configuration by Source Server ID request.'),
      ),
      targetInstanceTypeRightSizingMethod: v.optional(
        v.pipe(
          v.picklist(['NONE', 'BASIC']),
          v.description('Update Launch configuration Target instance right sizing request.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
