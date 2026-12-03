import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AssociateDeviceWithPlacementResponseSchema = type({}).configure({
  ref: 'AssociateDeviceWithPlacementResponse',
})

export type AssociateDeviceWithPlacementResponse =
  typeof AssociateDeviceWithPlacementResponseSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown').configure({
  ref: 'ResourceConflictException',
})

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CreatePlacementResponseSchema = type({}).configure({ ref: 'CreatePlacementResponse' })

export type CreatePlacementResponse = typeof CreatePlacementResponseSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const CreateProjectResponseSchema = type({}).configure({ ref: 'CreateProjectResponse' })

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const AttributeDefaultValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))
  .configure({ ref: 'AttributeDefaultValue' })

export type AttributeDefaultValue = typeof AttributeDefaultValueSchema.infer

export const DefaultPlacementAttributeMapSchema = type({
  '[string]': AttributeDefaultValueSchema,
}).configure({ ref: 'DefaultPlacementAttributeMap' })

export type DefaultPlacementAttributeMap = typeof DefaultPlacementAttributeMapSchema.infer

export const DeviceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DeviceType' })

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceCallbackValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .configure({ ref: 'DeviceCallbackValue' })

export type DeviceCallbackValue = typeof DeviceCallbackValueSchema.infer

export const DeviceCallbackOverrideMapSchema = type({
  '[string]': DeviceCallbackValueSchema,
}).configure({ ref: 'DeviceCallbackOverrideMap' })

export type DeviceCallbackOverrideMap = typeof DeviceCallbackOverrideMapSchema.infer

export const DeviceTemplateSchema = type({
  'deviceType?': type(DeviceTypeSchema).and(
    type('unknown').describe('The device type, which currently must be <code>"button"</code>.'),
  ),
  'callbackOverrides?': type(DeviceCallbackOverrideMapSchema).and(
    type('unknown').describe(
      'An optional Lambda function to invoke instead of the default Lambda function provided by the placement template.',
    ),
  ),
})
  .describe(
    'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
  )
  .configure({ ref: 'DeviceTemplate' })

export type DeviceTemplate = typeof DeviceTemplateSchema.infer

export const DeviceTemplateMapSchema = type({ '[string]': DeviceTemplateSchema }).configure({
  ref: 'DeviceTemplateMap',
})

export type DeviceTemplateMap = typeof DeviceTemplateMapSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const DeletePlacementResponseSchema = type({}).configure({ ref: 'DeletePlacementResponse' })

export type DeletePlacementResponse = typeof DeletePlacementResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const DeleteProjectResponseSchema = type({}).configure({ ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const ProjectNameSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ProjectName' })

export type ProjectName = typeof ProjectNameSchema.infer

export const PlacementNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PlacementName' })

export type PlacementName = typeof PlacementNameSchema.infer

export const PlacementAttributeMapSchema = type({ '[string]': AttributeValueSchema }).configure({
  ref: 'PlacementAttributeMap',
})

export type PlacementAttributeMap = typeof PlacementAttributeMapSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Time' })

export type Time = typeof TimeSchema.infer

export const PlacementDescriptionSchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project containing the placement.'),
  ),
  placementName: type(PlacementNameSchema).and(
    type('unknown').describe('The name of the placement.'),
  ),
  attributes: type(PlacementAttributeMapSchema).and(
    type('unknown').describe('The user-defined attributes associated with the placement.'),
  ),
  createdDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the placement was initially created, in UNIX epoch time format.',
    ),
  ),
  updatedDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
    ),
  ),
})
  .describe("An object describing a project's placement.")
  .configure({ ref: 'PlacementDescription' })

export type PlacementDescription = typeof PlacementDescriptionSchema.infer

export const DescribePlacementResponseSchema = type({
  placement: type(PlacementDescriptionSchema).and(
    type('unknown').describe('An object describing the placement.'),
  ),
}).configure({ ref: 'DescribePlacementResponse' })

export type DescribePlacementResponse = typeof DescribePlacementResponseSchema.infer

export const ProjectArnSchema = type('string')
  .and(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/)
  .configure({ ref: 'ProjectArn' })

export type ProjectArn = typeof ProjectArnSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const PlacementTemplateSchema = type({
  'defaultAttributes?': type(DefaultPlacementAttributeMapSchema).and(
    type('unknown').describe(
      'The default attributes (key/value pairs) to be applied to all placements using this template.',
    ),
  ),
  'deviceTemplates?': type(DeviceTemplateMapSchema).and(
    type('unknown').describe(
      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
    ),
  ),
})
  .describe('An object defining the template for a placement.')
  .configure({ ref: 'PlacementTemplate' })

export type PlacementTemplate = typeof PlacementTemplateSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const ProjectDescriptionSchema = type({
  'arn?': type(ProjectArnSchema).and(type('unknown').describe('The ARN of the project.')),
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project for which to obtain information from.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the project.'),
  ),
  createdDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the project was originally created, in UNIX epoch time format.',
    ),
  ),
  updatedDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
    ),
  ),
  'placementTemplate?': type(PlacementTemplateSchema).and(
    type('unknown').describe("An object describing the project's placement specifications."),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags (metadata key/value pairs) associated with the project.'),
  ),
})
  .describe(
    'An object providing detailed information for a particular project associated with an AWS account and region.',
  )
  .configure({ ref: 'ProjectDescription' })

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const DescribeProjectResponseSchema = type({
  project: type(ProjectDescriptionSchema).and(
    type('unknown').describe('An object describing the project.'),
  ),
}).configure({ ref: 'DescribeProjectResponse' })

export type DescribeProjectResponse = typeof DescribeProjectResponseSchema.infer

export const DisassociateDeviceFromPlacementResponseSchema = type({}).configure({
  ref: 'DisassociateDeviceFromPlacementResponse',
})

export type DisassociateDeviceFromPlacementResponse =
  typeof DisassociateDeviceFromPlacementResponseSchema.infer

export const DeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'DeviceId' })

export type DeviceId = typeof DeviceIdSchema.infer

export const DeviceMapSchema = type({ '[string]': DeviceIdSchema }).configure({ ref: 'DeviceMap' })

export type DeviceMap = typeof DeviceMapSchema.infer

export const GetDevicesInPlacementResponseSchema = type({
  devices: type(DeviceMapSchema).and(
    type('unknown').describe(
      'An object containing the devices (zero or more) within the placement.',
    ),
  ),
}).configure({ ref: 'GetDevicesInPlacementResponse' })

export type GetDevicesInPlacementResponse = typeof GetDevicesInPlacementResponseSchema.infer

export const PlacementSummarySchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project containing the placement.'),
  ),
  placementName: type(PlacementNameSchema).and(
    type('unknown').describe('The name of the placement being summarized.'),
  ),
  createdDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the placement was originally created, in UNIX epoch time format.',
    ),
  ),
  updatedDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
    ),
  ),
})
  .describe('An object providing summary information for a particular placement.')
  .configure({ ref: 'PlacementSummary' })

export type PlacementSummary = typeof PlacementSummarySchema.infer

export const PlacementSummaryListSchema = type(PlacementSummarySchema)
  .array()
  .configure({ ref: 'PlacementSummaryList' })

export type PlacementSummaryList = typeof PlacementSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListPlacementsResponseSchema = type({
  placements: type(PlacementSummaryListSchema).and(
    type('unknown').describe('An object listing the requested placements.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
    ),
  ),
}).configure({ ref: 'ListPlacementsResponse' })

export type ListPlacementsResponse = typeof ListPlacementsResponseSchema.infer

export const ProjectSummarySchema = type({
  'arn?': type(ProjectArnSchema).and(type('unknown').describe('The ARN of the project.')),
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project being summarized.'),
  ),
  createdDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the project was originally created, in UNIX epoch time format.',
    ),
  ),
  updatedDate: type(TimeSchema).and(
    type('unknown').describe(
      'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags (metadata key/value pairs) associated with the project.'),
  ),
})
  .describe(
    'An object providing summary information for a particular project for an associated AWS account and region.',
  )
  .configure({ ref: 'ProjectSummary' })

export type ProjectSummary = typeof ProjectSummarySchema.infer

export const ProjectSummaryListSchema = type(ProjectSummarySchema)
  .array()
  .configure({ ref: 'ProjectSummaryList' })

export type ProjectSummaryList = typeof ProjectSummaryListSchema.infer

export const ListProjectsResponseSchema = type({
  projects: type(ProjectSummaryListSchema).and(
    type('unknown').describe('An object containing the list of projects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
    ),
  ),
}).configure({ ref: 'ListProjectsResponse' })

export type ListProjectsResponse = typeof ListProjectsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags (metadata key/value pairs) which you have assigned to the resource.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdatePlacementResponseSchema = type({}).configure({ ref: 'UpdatePlacementResponse' })

export type UpdatePlacementResponse = typeof UpdatePlacementResponseSchema.infer

export const UpdateProjectResponseSchema = type({}).configure({ ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = typeof UpdateProjectResponseSchema.infer

export const DeviceTemplateNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DeviceTemplateName' })

export type DeviceTemplateName = typeof DeviceTemplateNameSchema.infer

export const AssociateDeviceWithPlacementRequestSchema = type({
  deviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
    ),
  ),
}).configure({ ref: 'AssociateDeviceWithPlacementRequest' })

export type AssociateDeviceWithPlacementRequest =
  typeof AssociateDeviceWithPlacementRequestSchema.infer

export const AttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AttributeName' })

export type AttributeName = typeof AttributeNameSchema.infer

export const CreatePlacementRequestSchema = type({
  placementName: type(PlacementNameSchema).and(
    type('unknown').describe('The name of the placement to be created.'),
  ),
  'attributes?': type(PlacementAttributeMapSchema).and(
    type('unknown').describe(
      'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
    ),
  ),
}).configure({ ref: 'CreatePlacementRequest' })

export type CreatePlacementRequest = typeof CreatePlacementRequestSchema.infer

export const CreateProjectRequestSchema = type({
  projectName: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project to create.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('An optional description for the project.'),
  ),
  'placementTemplate?': type(PlacementTemplateSchema).and(
    type('unknown').describe(
      'The schema defining the placement to be created. A placement template defines placement default attributes and device templates. You cannot add or remove device templates after the project has been created. However, you can update <code>callbackOverrides</code> for the device templates using the <code>UpdateProject</code> API.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
    ),
  ),
}).configure({ ref: 'CreateProjectRequest' })

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const DeletePlacementRequestSchema = type({}).configure({ ref: 'DeletePlacementRequest' })

export type DeletePlacementRequest = typeof DeletePlacementRequestSchema.infer

export const DeleteProjectRequestSchema = type({}).configure({ ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DescribePlacementRequestSchema = type({}).configure({
  ref: 'DescribePlacementRequest',
})

export type DescribePlacementRequest = typeof DescribePlacementRequestSchema.infer

export const DescribeProjectRequestSchema = type({}).configure({ ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const DeviceCallbackKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DeviceCallbackKey' })

export type DeviceCallbackKey = typeof DeviceCallbackKeySchema.infer

export const DisassociateDeviceFromPlacementRequestSchema = type({}).configure({
  ref: 'DisassociateDeviceFromPlacementRequest',
})

export type DisassociateDeviceFromPlacementRequest =
  typeof DisassociateDeviceFromPlacementRequestSchema.infer

export const GetDevicesInPlacementRequestSchema = type({}).configure({
  ref: 'GetDevicesInPlacementRequest',
})

export type GetDevicesInPlacementRequest = typeof GetDevicesInPlacementRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListPlacementsRequestSchema = type({}).configure({ ref: 'ListPlacementsRequest' })

export type ListPlacementsRequest = typeof ListPlacementsRequestSchema.infer

export const ListProjectsRequestSchema = type({}).configure({ ref: 'ListProjectsRequest' })

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdatePlacementRequestSchema = type({
  'attributes?': type(PlacementAttributeMapSchema).and(
    type('unknown').describe(
      'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
    ),
  ),
}).configure({ ref: 'UpdatePlacementRequest' })

export type UpdatePlacementRequest = typeof UpdatePlacementRequestSchema.infer

export const UpdateProjectRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('An optional user-defined description for the project.'),
  ),
  'placementTemplate?': type(PlacementTemplateSchema).and(
    type('unknown').describe(
      'An object defining the project update. Once a project has been created, you cannot add device template names to the project. However, for a given <code>placementTemplate</code>, you can update the associated <code>callbackOverrides</code> for the device definition using this API.',
    ),
  ),
}).configure({ ref: 'UpdateProjectRequest' })

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
