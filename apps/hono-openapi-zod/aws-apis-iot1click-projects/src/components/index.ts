import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssociateDeviceWithPlacementResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateDeviceWithPlacementResponse' })

export type AssociateDeviceWithPlacementResponse = z.infer<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = z.any().meta({ ref: 'ResourceConflictException' })

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = z.object({}).meta({ ref: 'CreatePlacementResponse' })

export type CreatePlacementResponse = z.infer<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = z.string().max(800).meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = z.object({}).meta({ ref: 'CreateProjectResponse' })

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = z
  .string()
  .max(800)
  .meta({ ref: 'AttributeDefaultValue' })

export type AttributeDefaultValue = z.infer<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = z
  .record(z.string(), AttributeDefaultValueSchema)
  .meta({ ref: 'DefaultPlacementAttributeMap' })

export type DefaultPlacementAttributeMap = z.infer<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = z.string().max(128).meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = z.string().max(200).meta({ ref: 'DeviceCallbackValue' })

export type DeviceCallbackValue = z.infer<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = z
  .record(z.string(), DeviceCallbackValueSchema)
  .meta({ ref: 'DeviceCallbackOverrideMap' })

export type DeviceCallbackOverrideMap = z.infer<typeof DeviceCallbackOverrideMapSchema>

export const DeviceTemplateSchema = z
  .object({
    deviceType: z
      .intersection(
        DeviceTypeSchema,
        z
          .any()
          .meta({ description: 'The device type, which currently must be <code>"button"</code>.' }),
      )
      .exactOptional(),
    callbackOverrides: z
      .intersection(
        DeviceCallbackOverrideMapSchema,
        z
          .any()
          .meta({
            description:
              'An optional Lambda function to invoke instead of the default Lambda function provided by the placement template.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
  })
  .meta({ ref: 'DeviceTemplate' })

export type DeviceTemplate = z.infer<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = z
  .record(z.string(), DeviceTemplateSchema)
  .meta({ ref: 'DeviceTemplateMap' })

export type DeviceTemplateMap = z.infer<typeof DeviceTemplateMapSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const DeletePlacementResponseSchema = z.object({}).meta({ ref: 'DeletePlacementResponse' })

export type DeletePlacementResponse = z.infer<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = z.object({}).meta({ ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'ProjectName' })

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const PlacementNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'PlacementName' })

export type PlacementName = z.infer<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = z
  .record(z.string(), AttributeValueSchema)
  .meta({ ref: 'PlacementAttributeMap' })

export type PlacementAttributeMap = z.infer<typeof PlacementAttributeMapSchema>

export const TimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Time' })

export type Time = z.infer<typeof TimeSchema>

export const PlacementDescriptionSchema = z
  .object({
    projectName: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project containing the placement.' }),
    ),
    placementName: z.intersection(
      PlacementNameSchema,
      z.any().meta({ description: 'The name of the placement.' }),
    ),
    attributes: z.intersection(
      PlacementAttributeMapSchema,
      z.any().meta({ description: 'The user-defined attributes associated with the placement.' }),
    ),
    createdDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the placement was initially created, in UNIX epoch time format.',
        }),
    ),
    updatedDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
        }),
    ),
  })
  .meta({ description: "An object describing a project's placement." })
  .meta({ ref: 'PlacementDescription' })

export type PlacementDescription = z.infer<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = z
  .object({
    placement: z.intersection(
      PlacementDescriptionSchema,
      z.any().meta({ description: 'An object describing the placement.' }),
    ),
  })
  .meta({ ref: 'DescribePlacementResponse' })

export type DescribePlacementResponse = z.infer<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = z
  .string()
  .regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/)
  .meta({ ref: 'ProjectArn' })

export type ProjectArn = z.infer<typeof ProjectArnSchema>

export const DescriptionSchema = z.string().min(0).max(500).meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const PlacementTemplateSchema = z
  .object({
    defaultAttributes: z
      .intersection(
        DefaultPlacementAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'The default attributes (key/value pairs) to be applied to all placements using this template.',
          }),
      )
      .exactOptional(),
    deviceTemplates: z
      .intersection(
        DeviceTemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object defining the template for a placement.' })
  .meta({ ref: 'PlacementTemplate' })

export type PlacementTemplate = z.infer<typeof PlacementTemplateSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const ProjectDescriptionSchema = z
  .object({
    arn: z
      .intersection(ProjectArnSchema, z.any().meta({ description: 'The ARN of the project.' }))
      .exactOptional(),
    projectName: z.intersection(
      ProjectNameSchema,
      z
        .any()
        .meta({ description: 'The name of the project for which to obtain information from.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the project.' }),
      )
      .exactOptional(),
    createdDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the project was originally created, in UNIX epoch time format.',
        }),
    ),
    updatedDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
        }),
    ),
    placementTemplate: z
      .intersection(
        PlacementTemplateSchema,
        z
          .any()
          .meta({ description: "An object describing the project's placement specifications." }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The tags (metadata key/value pairs) associated with the project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object providing detailed information for a particular project associated with an AWS account and region.',
  })
  .meta({ ref: 'ProjectDescription' })

export type ProjectDescription = z.infer<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = z
  .object({
    project: z.intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'An object describing the project.' }),
    ),
  })
  .meta({ ref: 'DescribeProjectResponse' })

export type DescribeProjectResponse = z.infer<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateDeviceFromPlacementResponse' })

export type DisassociateDeviceFromPlacementResponse = z.infer<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = z.string().min(1).max(32).meta({ ref: 'DeviceId' })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const DeviceMapSchema = z.record(z.string(), DeviceIdSchema).meta({ ref: 'DeviceMap' })

export type DeviceMap = z.infer<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = z
  .object({
    devices: z.intersection(
      DeviceMapSchema,
      z
        .any()
        .meta({
          description: 'An object containing the devices (zero or more) within the placement.',
        }),
    ),
  })
  .meta({ ref: 'GetDevicesInPlacementResponse' })

export type GetDevicesInPlacementResponse = z.infer<typeof GetDevicesInPlacementResponseSchema>

export const PlacementSummarySchema = z
  .object({
    projectName: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project containing the placement.' }),
    ),
    placementName: z.intersection(
      PlacementNameSchema,
      z.any().meta({ description: 'The name of the placement being summarized.' }),
    ),
    createdDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the placement was originally created, in UNIX epoch time format.',
        }),
    ),
    updatedDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
        }),
    ),
  })
  .meta({ description: 'An object providing summary information for a particular placement.' })
  .meta({ ref: 'PlacementSummary' })

export type PlacementSummary = z.infer<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = z
  .array(PlacementSummarySchema)
  .meta({ ref: 'PlacementSummaryList' })

export type PlacementSummaryList = z.infer<typeof PlacementSummaryListSchema>

export const NextTokenSchema = z.string().min(1).max(1024).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = z
  .object({
    placements: z.intersection(
      PlacementSummaryListSchema,
      z.any().meta({ description: 'An object listing the requested placements.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListPlacementsResponse' })

export type ListPlacementsResponse = z.infer<typeof ListPlacementsResponseSchema>

export const ProjectSummarySchema = z
  .object({
    arn: z
      .intersection(ProjectArnSchema, z.any().meta({ description: 'The ARN of the project.' }))
      .exactOptional(),
    projectName: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project being summarized.' }),
    ),
    createdDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the project was originally created, in UNIX epoch time format.',
        }),
    ),
    updatedDate: z.intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description:
            'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
        }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The tags (metadata key/value pairs) associated with the project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object providing summary information for a particular project for an associated AWS account and region.',
  })
  .meta({ ref: 'ProjectSummary' })

export type ProjectSummary = z.infer<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = z
  .array(ProjectSummarySchema)
  .meta({ ref: 'ProjectSummaryList' })

export type ProjectSummaryList = z.infer<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = z
  .object({
    projects: z.intersection(
      ProjectSummaryListSchema,
      z.any().meta({ description: 'An object containing the list of projects.' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProjectsResponse' })

export type ListProjectsResponse = z.infer<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The tags (metadata key/value pairs) which you have assigned to the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = z.object({}).meta({ ref: 'UpdatePlacementResponse' })

export type UpdatePlacementResponse = z.infer<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = z.object({}).meta({ ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = z.infer<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'DeviceTemplateName' })

export type DeviceTemplateName = z.infer<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = z
  .object({
    deviceId: z.intersection(
      DeviceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        }),
    ),
  })
  .meta({ ref: 'AssociateDeviceWithPlacementRequest' })

export type AssociateDeviceWithPlacementRequest = z.infer<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = z.string().min(1).max(128).meta({ ref: 'AttributeName' })

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = z
  .object({
    placementName: z.intersection(
      PlacementNameSchema,
      z.any().meta({ description: 'The name of the placement to be created.' }),
    ),
    attributes: z
      .intersection(
        PlacementAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreatePlacementRequest' })

export type CreatePlacementRequest = z.infer<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = z
  .object({
    projectName: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project to create.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional description for the project.' }),
      )
      .exactOptional(),
    placementTemplate: z
      .intersection(
        PlacementTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The schema defining the placement to be created. A placement template defines placement default attributes and device templates. You cannot add or remove device templates after the project has been created. However, you can update <code>callbackOverrides</code> for the device templates using the <code>UpdateProject</code> API.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProjectRequest' })

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = z.object({}).meta({ ref: 'DeletePlacementRequest' })

export type DeletePlacementRequest = z.infer<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = z.object({}).meta({ ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = z.object({}).meta({ ref: 'DescribePlacementRequest' })

export type DescribePlacementRequest = z.infer<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = z.object({}).meta({ ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = z.infer<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = z.string().min(1).max(128).meta({ ref: 'DeviceCallbackKey' })

export type DeviceCallbackKey = z.infer<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = z
  .object({})
  .meta({ ref: 'DisassociateDeviceFromPlacementRequest' })

export type DisassociateDeviceFromPlacementRequest = z.infer<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = z
  .object({})
  .meta({ ref: 'GetDevicesInPlacementRequest' })

export type GetDevicesInPlacementRequest = z.infer<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = z.object({}).meta({ ref: 'ListPlacementsRequest' })

export type ListPlacementsRequest = z.infer<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = z.object({}).meta({ ref: 'ListProjectsRequest' })

export type ListProjectsRequest = z.infer<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = z
  .object({
    attributes: z
      .intersection(
        PlacementAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdatePlacementRequest' })

export type UpdatePlacementRequest = z.infer<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = z
  .object({
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'An optional user-defined description for the project.' }),
      )
      .exactOptional(),
    placementTemplate: z
      .intersection(
        PlacementTemplateSchema,
        z
          .any()
          .meta({
            description:
              'An object defining the project update. Once a project has been created, you cannot add device template names to the project. However, for a given <code>placementTemplate</code>, you can update the associated <code>callbackOverrides</code> for the device definition using this API.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProjectRequest' })

export type UpdateProjectRequest = z.infer<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
