import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateDeviceWithPlacementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateDeviceWithPlacementResponse' }),
)

export type AssociateDeviceWithPlacementResponse = v.InferOutput<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceConflictException' }),
)

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreatePlacementResponse' }),
)

export type CreatePlacementResponse = v.InferOutput<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(800)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateProjectResponse' }),
)

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(800)),
  v.metadata({ ref: 'AttributeDefaultValue' }),
)

export type AttributeDefaultValue = v.InferOutput<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = v.pipe(
  v.record(v.string(), AttributeDefaultValueSchema),
  v.metadata({ ref: 'DefaultPlacementAttributeMap' }),
)

export type DefaultPlacementAttributeMap = v.InferOutput<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(128)),
  v.metadata({ ref: 'DeviceType' }),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(200)),
  v.metadata({ ref: 'DeviceCallbackValue' }),
)

export type DeviceCallbackValue = v.InferOutput<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = v.pipe(
  v.record(v.string(), DeviceCallbackValueSchema),
  v.metadata({ ref: 'DeviceCallbackOverrideMap' }),
)

export type DeviceCallbackOverrideMap = v.InferOutput<typeof DeviceCallbackOverrideMapSchema>

export const DeviceTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceType: v.intersect([
          DeviceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The device type, which currently must be <code>"button"</code>.'),
          ),
        ]),
        callbackOverrides: v.intersect([
          DeviceCallbackOverrideMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional Lambda function to invoke instead of the default Lambda function provided by the placement template.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
    ),
  ),
  v.metadata({ ref: 'DeviceTemplate' }),
)

export type DeviceTemplate = v.InferOutput<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = v.pipe(
  v.record(v.string(), DeviceTemplateSchema),
  v.metadata({ ref: 'DeviceTemplateMap' }),
)

export type DeviceTemplateMap = v.InferOutput<typeof DeviceTemplateMapSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const DeletePlacementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePlacementResponse' }),
)

export type DeletePlacementResponse = v.InferOutput<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProjectResponse' }),
)

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ProjectName' }),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const PlacementNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'PlacementName' }),
)

export type PlacementName = v.InferOutput<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'PlacementAttributeMap' }),
)

export type PlacementAttributeMap = v.InferOutput<typeof PlacementAttributeMapSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const PlacementDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      projectName: v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description('The name of the project containing the placement.')),
      ]),
      placementName: v.intersect([
        PlacementNameSchema,
        v.pipe(v.any(), v.description('The name of the placement.')),
      ]),
      attributes: v.intersect([
        PlacementAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description('The user-defined attributes associated with the placement.'),
        ),
      ]),
      createdDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the placement was initially created, in UNIX epoch time format.',
          ),
        ),
      ]),
      updatedDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
          ),
        ),
      ]),
    }),
    v.description("An object describing a project's placement."),
  ),
  v.metadata({ ref: 'PlacementDescription' }),
)

export type PlacementDescription = v.InferOutput<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = v.pipe(
  v.object({
    placement: v.intersect([
      PlacementDescriptionSchema,
      v.pipe(v.any(), v.description('An object describing the placement.')),
    ]),
  }),
  v.metadata({ ref: 'DescribePlacementResponse' }),
)

export type DescribePlacementResponse = v.InferOutput<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
  ),
  v.metadata({ ref: 'ProjectArn' }),
)

export type ProjectArn = v.InferOutput<typeof ProjectArnSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const PlacementTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultAttributes: v.intersect([
          DefaultPlacementAttributeMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'The default attributes (key/value pairs) to be applied to all placements using this template.',
            ),
          ),
        ]),
        deviceTemplates: v.intersect([
          DeviceTemplateMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object defining the template for a placement.'),
  ),
  v.metadata({ ref: 'PlacementTemplate' }),
)

export type PlacementTemplate = v.InferOutput<typeof PlacementTemplateSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ProjectDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.optional(
        v.intersect([ProjectArnSchema, v.pipe(v.any(), v.description('The ARN of the project.'))]),
      ),
      projectName: v.intersect([
        ProjectNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the project for which to obtain information from.'),
        ),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the project.')),
        ]),
      ),
      createdDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the project was originally created, in UNIX epoch time format.',
          ),
        ),
      ]),
      updatedDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
          ),
        ),
      ]),
      placementTemplate: v.optional(
        v.intersect([
          PlacementTemplateSchema,
          v.pipe(
            v.any(),
            v.description("An object describing the project's placement specifications."),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description('The tags (metadata key/value pairs) associated with the project.'),
          ),
        ]),
      ),
    }),
    v.description(
      'An object providing detailed information for a particular project associated with an AWS account and region.',
    ),
  ),
  v.metadata({ ref: 'ProjectDescription' }),
)

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = v.pipe(
  v.object({
    project: v.intersect([
      ProjectDescriptionSchema,
      v.pipe(v.any(), v.description('An object describing the project.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeProjectResponse' }),
)

export type DescribeProjectResponse = v.InferOutput<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateDeviceFromPlacementResponse' }),
)

export type DisassociateDeviceFromPlacementResponse = v.InferOutput<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'DeviceId' }),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const DeviceMapSchema = v.pipe(
  v.record(v.string(), DeviceIdSchema),
  v.metadata({ ref: 'DeviceMap' }),
)

export type DeviceMap = v.InferOutput<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = v.pipe(
  v.object({
    devices: v.intersect([
      DeviceMapSchema,
      v.pipe(
        v.any(),
        v.description('An object containing the devices (zero or more) within the placement.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetDevicesInPlacementResponse' }),
)

export type GetDevicesInPlacementResponse = v.InferOutput<
  typeof GetDevicesInPlacementResponseSchema
>

export const PlacementSummarySchema = v.pipe(
  v.pipe(
    v.object({
      projectName: v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description('The name of the project containing the placement.')),
      ]),
      placementName: v.intersect([
        PlacementNameSchema,
        v.pipe(v.any(), v.description('The name of the placement being summarized.')),
      ]),
      createdDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the placement was originally created, in UNIX epoch time format.',
          ),
        ),
      ]),
      updatedDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
          ),
        ),
      ]),
    }),
    v.description('An object providing summary information for a particular placement.'),
  ),
  v.metadata({ ref: 'PlacementSummary' }),
)

export type PlacementSummary = v.InferOutput<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = v.pipe(
  v.array(PlacementSummarySchema),
  v.metadata({ ref: 'PlacementSummaryList' }),
)

export type PlacementSummaryList = v.InferOutput<typeof PlacementSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = v.pipe(
  v.object({
    placements: v.intersect([
      PlacementSummaryListSchema,
      v.pipe(v.any(), v.description('An object listing the requested placements.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPlacementsResponse' }),
)

export type ListPlacementsResponse = v.InferOutput<typeof ListPlacementsResponseSchema>

export const ProjectSummarySchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.optional(
        v.intersect([ProjectArnSchema, v.pipe(v.any(), v.description('The ARN of the project.'))]),
      ),
      projectName: v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description('The name of the project being summarized.')),
      ]),
      createdDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the project was originally created, in UNIX epoch time format.',
          ),
        ),
      ]),
      updatedDate: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
          ),
        ),
      ]),
      tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description('The tags (metadata key/value pairs) associated with the project.'),
          ),
        ]),
      ),
    }),
    v.description(
      'An object providing summary information for a particular project for an associated AWS account and region.',
    ),
  ),
  v.metadata({ ref: 'ProjectSummary' }),
)

export type ProjectSummary = v.InferOutput<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = v.pipe(
  v.array(ProjectSummarySchema),
  v.metadata({ ref: 'ProjectSummaryList' }),
)

export type ProjectSummaryList = v.InferOutput<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = v.pipe(
  v.object({
    projects: v.intersect([
      ProjectSummaryListSchema,
      v.pipe(v.any(), v.description('An object containing the list of projects.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListProjectsResponse' }),
)

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tags (metadata key/value pairs) which you have assigned to the resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdatePlacementResponse' }),
)

export type UpdatePlacementResponse = v.InferOutput<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateProjectResponse' }),
)

export type UpdateProjectResponse = v.InferOutput<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DeviceTemplateName' }),
)

export type DeviceTemplateName = v.InferOutput<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = v.pipe(
  v.object({
    deviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateDeviceWithPlacementRequest' }),
)

export type AssociateDeviceWithPlacementRequest = v.InferOutput<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = v.pipe(
  v.object({
    placementName: v.intersect([
      PlacementNameSchema,
      v.pipe(v.any(), v.description('The name of the placement to be created.')),
    ]),
    attributes: v.optional(
      v.intersect([
        PlacementAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePlacementRequest' }),
)

export type CreatePlacementRequest = v.InferOutput<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = v.pipe(
  v.object({
    projectName: v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The name of the project to create.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional description for the project.')),
      ]),
    ),
    placementTemplate: v.optional(
      v.intersect([
        PlacementTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema defining the placement to be created. A placement template defines placement default attributes and device templates. You cannot add or remove device templates after the project has been created. However, you can update <code>callbackOverrides</code> for the device templates using the <code>UpdateProject</code> API.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateProjectRequest' }),
)

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePlacementRequest' }),
)

export type DeletePlacementRequest = v.InferOutput<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteProjectRequest' }),
)

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribePlacementRequest' }),
)

export type DescribePlacementRequest = v.InferOutput<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeProjectRequest' }),
)

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DeviceCallbackKey' }),
)

export type DeviceCallbackKey = v.InferOutput<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateDeviceFromPlacementRequest' }),
)

export type DisassociateDeviceFromPlacementRequest = v.InferOutput<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDevicesInPlacementRequest' }),
)

export type GetDevicesInPlacementRequest = v.InferOutput<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPlacementsRequest' }),
)

export type ListPlacementsRequest = v.InferOutput<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListProjectsRequest' }),
)

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.intersect([
        PlacementAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdatePlacementRequest' }),
)

export type UpdatePlacementRequest = v.InferOutput<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('An optional user-defined description for the project.')),
      ]),
      placementTemplate: v.intersect([
        PlacementTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object defining the project update. Once a project has been created, you cannot add device template names to the project. However, for a given <code>placementTemplate</code>, you can update the associated <code>callbackOverrides</code> for the device definition using this API.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateProjectRequest' }),
)

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
