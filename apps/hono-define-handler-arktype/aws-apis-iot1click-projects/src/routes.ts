import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateDeviceWithPlacementResponseSchema = type({})

export type AssociateDeviceWithPlacementResponse =
  typeof AssociateDeviceWithPlacementResponseSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CreatePlacementResponseSchema = type({})

export type CreatePlacementResponse = typeof CreatePlacementResponseSchema.infer

export const AttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const CreateProjectResponseSchema = type({})

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const AttributeDefaultValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
)

export type AttributeDefaultValue = typeof AttributeDefaultValueSchema.infer

export const DefaultPlacementAttributeMapSchema = type({ '[string]': AttributeDefaultValueSchema })

export type DefaultPlacementAttributeMap = typeof DefaultPlacementAttributeMapSchema.infer

export const DeviceTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceCallbackValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
)

export type DeviceCallbackValue = typeof DeviceCallbackValueSchema.infer

export const DeviceCallbackOverrideMapSchema = type({ '[string]': DeviceCallbackValueSchema })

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
}).describe(
  'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
)

export type DeviceTemplate = typeof DeviceTemplateSchema.infer

export const DeviceTemplateMapSchema = type({ '[string]': DeviceTemplateSchema })

export type DeviceTemplateMap = typeof DeviceTemplateMapSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const DeletePlacementResponseSchema = type({})

export type DeletePlacementResponse = typeof DeletePlacementResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const DeleteProjectResponseSchema = type({})

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const ProjectNameSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ProjectName = typeof ProjectNameSchema.infer

export const PlacementNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PlacementName = typeof PlacementNameSchema.infer

export const PlacementAttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type PlacementAttributeMap = typeof PlacementAttributeMapSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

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
}).describe("An object describing a project's placement.")

export type PlacementDescription = typeof PlacementDescriptionSchema.infer

export const DescribePlacementResponseSchema = type({
  placement: type(PlacementDescriptionSchema).and(
    type('unknown').describe('An object describing the placement.'),
  ),
})

export type DescribePlacementResponse = typeof DescribePlacementResponseSchema.infer

export const ProjectArnSchema = type('string').and(
  /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
)

export type ProjectArn = typeof ProjectArnSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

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
}).describe('An object defining the template for a placement.')

export type PlacementTemplate = typeof PlacementTemplateSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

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
}).describe(
  'An object providing detailed information for a particular project associated with an AWS account and region.',
)

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const DescribeProjectResponseSchema = type({
  project: type(ProjectDescriptionSchema).and(
    type('unknown').describe('An object describing the project.'),
  ),
})

export type DescribeProjectResponse = typeof DescribeProjectResponseSchema.infer

export const DisassociateDeviceFromPlacementResponseSchema = type({})

export type DisassociateDeviceFromPlacementResponse =
  typeof DisassociateDeviceFromPlacementResponseSchema.infer

export const DeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type DeviceId = typeof DeviceIdSchema.infer

export const DeviceMapSchema = type({ '[string]': DeviceIdSchema })

export type DeviceMap = typeof DeviceMapSchema.infer

export const GetDevicesInPlacementResponseSchema = type({
  devices: type(DeviceMapSchema).and(
    type('unknown').describe(
      'An object containing the devices (zero or more) within the placement.',
    ),
  ),
})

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
}).describe('An object providing summary information for a particular placement.')

export type PlacementSummary = typeof PlacementSummarySchema.infer

export const PlacementSummaryListSchema = type(PlacementSummarySchema).array()

export type PlacementSummaryList = typeof PlacementSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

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
})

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
}).describe(
  'An object providing summary information for a particular project for an associated AWS account and region.',
)

export type ProjectSummary = typeof ProjectSummarySchema.infer

export const ProjectSummaryListSchema = type(ProjectSummarySchema).array()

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
})

export type ListProjectsResponse = typeof ListProjectsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The tags (metadata key/value pairs) which you have assigned to the resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdatePlacementResponseSchema = type({})

export type UpdatePlacementResponse = typeof UpdatePlacementResponseSchema.infer

export const UpdateProjectResponseSchema = type({})

export type UpdateProjectResponse = typeof UpdateProjectResponseSchema.infer

export const DeviceTemplateNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DeviceTemplateName = typeof DeviceTemplateNameSchema.infer

export const AssociateDeviceWithPlacementRequestSchema = type({
  deviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
    ),
  ),
})

export type AssociateDeviceWithPlacementRequest =
  typeof AssociateDeviceWithPlacementRequestSchema.infer

export const AttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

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
})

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
})

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const DeletePlacementRequestSchema = type({})

export type DeletePlacementRequest = typeof DeletePlacementRequestSchema.infer

export const DeleteProjectRequestSchema = type({})

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DescribePlacementRequestSchema = type({})

export type DescribePlacementRequest = typeof DescribePlacementRequestSchema.infer

export const DescribeProjectRequestSchema = type({})

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const DeviceCallbackKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DeviceCallbackKey = typeof DeviceCallbackKeySchema.infer

export const DisassociateDeviceFromPlacementRequestSchema = type({})

export type DisassociateDeviceFromPlacementRequest =
  typeof DisassociateDeviceFromPlacementRequestSchema.infer

export const GetDevicesInPlacementRequestSchema = type({})

export type GetDevicesInPlacementRequest = typeof GetDevicesInPlacementRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListPlacementsRequestSchema = type({})

export type ListPlacementsRequest = typeof ListPlacementsRequestSchema.infer

export const ListProjectsRequestSchema = type({})

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdatePlacementRequestSchema = type({
  'attributes?': type(PlacementAttributeMapSchema).and(
    type('unknown').describe(
      'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
    ),
  ),
})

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
})

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        placementName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        deviceTemplateName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        deviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
          ),
      })['~standard'],
    },
    response: { '~standard': AssociateDeviceWithPlacementResponseSchema['~standard'] },
  })

export const deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectName: type('string')
          .and(/^[0-9A-Za-z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        placementName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        deviceTemplateName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DisassociateDeviceFromPlacementResponseSchema['~standard'] },
  })

export const getProjectsProjectNamePlacementsHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPlacementsResponseSchema['~standard'] },
})

export const postProjectsProjectNamePlacementsHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the placement to be created.'),
      'attributes?': type({ '[string]': AttributeValueSchema }).describe(
        'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePlacementResponseSchema['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProjectsResponseSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the project to create.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('An optional description for the project.'),
      'placementTemplate?': type({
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
      }).describe('An object defining the template for a placement.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateProjectResponseSchema['~standard'] },
})

export const getProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: {
    '~standard': type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribePlacementResponseSchema['~standard'] },
})

export const putProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: {
    '~standard': type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'attributes?': type({ '[string]': AttributeValueSchema }).describe(
        'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdatePlacementResponseSchema['~standard'] },
})

export const deleteProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: {
    '~standard': type({
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeletePlacementResponseSchema['~standard'] },
})

export const getProjectsProjectNameHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProjectResponseSchema['~standard'] },
})

export const putProjectsProjectNameHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('An optional user-defined description for the project.'),
      'placementTemplate?': type({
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
      }).describe('An object defining the template for a placement.'),
    })['~standard'],
  },
  response: { '~standard': UpdateProjectResponseSchema['~standard'] },
})

export const deleteProjectsProjectNameHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProjectResponseSchema['~standard'] },
})

export const getProjectsProjectNamePlacementsPlacementNameDevicesHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      placementName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDevicesInPlacementResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
