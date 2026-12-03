import { Type, type Static } from 'typebox'

export const AssociateDeviceWithPlacementResponseSchema = Type.Object({})

export type AssociateDeviceWithPlacementResponse = Static<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = Type.Any()

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any()

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = Type.Object({})

export type CreatePlacementResponse = Static<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = Type.String({ maxLength: 800 })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = Type.Object({})

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = Type.String({ maxLength: 800 })

export type AttributeDefaultValue = Static<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = Type.Record(
  Type.String(),
  AttributeDefaultValueSchema,
)

export type DefaultPlacementAttributeMap = Static<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = Type.String({ maxLength: 128 })

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = Type.String({ maxLength: 200 })

export type DeviceCallbackValue = Static<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = Type.Record(Type.String(), DeviceCallbackValueSchema)

export type DeviceCallbackOverrideMap = Static<typeof DeviceCallbackOverrideMapSchema>

export const DeviceTemplateSchema = Type.Object(
  {
    deviceType: Type.Optional(
      Type.Intersect([
        DeviceTypeSchema,
        Type.Any({
          description: 'The device type, which currently must be <code>"button"</code>.',
        }),
      ]),
    ),
    callbackOverrides: Type.Optional(
      Type.Intersect([
        DeviceCallbackOverrideMapSchema,
        Type.Any({
          description:
            'An optional Lambda function to invoke instead of the default Lambda function provided by the placement template.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
  },
)

export type DeviceTemplate = Static<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = Type.Record(Type.String(), DeviceTemplateSchema)

export type DeviceTemplateMap = Static<typeof DeviceTemplateMapSchema>

export const TagValueSchema = Type.String({ maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const DeletePlacementResponseSchema = Type.Object({})

export type DeletePlacementResponse = Static<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = Type.Object({})

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = Type.String({
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const PlacementNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type PlacementName = Static<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema)

export type PlacementAttributeMap = Static<typeof PlacementAttributeMapSchema>

export const TimeSchema = Type.String({ format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const PlacementDescriptionSchema = Type.Object(
  {
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project containing the placement.' }),
    ]),
    placementName: Type.Intersect([
      PlacementNameSchema,
      Type.Any({ description: 'The name of the placement.' }),
    ]),
    attributes: Type.Intersect([
      PlacementAttributeMapSchema,
      Type.Any({ description: 'The user-defined attributes associated with the placement.' }),
    ]),
    createdDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the placement was initially created, in UNIX epoch time format.',
      }),
    ]),
    updatedDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
      }),
    ]),
  },
  { description: "An object describing a project's placement." },
)

export type PlacementDescription = Static<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = Type.Object({
  placement: Type.Intersect([
    PlacementDescriptionSchema,
    Type.Any({ description: 'An object describing the placement.' }),
  ]),
})

export type DescribePlacementResponse = Static<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = Type.String({
  pattern: '^arn:aws:iot1click:[A-Za-z0-9_/.-]{0,63}:\\d+:projects/[0-9A-Za-z_-]{1,128}$',
})

export type ProjectArn = Static<typeof ProjectArnSchema>

export const DescriptionSchema = Type.String({ minLength: 0, maxLength: 500 })

export type Description = Static<typeof DescriptionSchema>

export const PlacementTemplateSchema = Type.Object(
  {
    defaultAttributes: Type.Optional(
      Type.Intersect([
        DefaultPlacementAttributeMapSchema,
        Type.Any({
          description:
            'The default attributes (key/value pairs) to be applied to all placements using this template.',
        }),
      ]),
    ),
    deviceTemplates: Type.Optional(
      Type.Intersect([
        DeviceTemplateMapSchema,
        Type.Any({
          description:
            'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
        }),
      ]),
    ),
  },
  { description: 'An object defining the template for a placement.' },
)

export type PlacementTemplate = Static<typeof PlacementTemplateSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ProjectDescriptionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ProjectArnSchema, Type.Any({ description: 'The ARN of the project.' })]),
    ),
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project for which to obtain information from.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the project.' }),
      ]),
    ),
    createdDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description: 'The date when the project was originally created, in UNIX epoch time format.',
      }),
    ]),
    updatedDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
      }),
    ]),
    placementTemplate: Type.Optional(
      Type.Intersect([
        PlacementTemplateSchema,
        Type.Any({ description: "An object describing the project's placement specifications." }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags (metadata key/value pairs) associated with the project.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object providing detailed information for a particular project associated with an AWS account and region.',
  },
)

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = Type.Object({
  project: Type.Intersect([
    ProjectDescriptionSchema,
    Type.Any({ description: 'An object describing the project.' }),
  ]),
})

export type DescribeProjectResponse = Static<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = Type.Object({})

export type DisassociateDeviceFromPlacementResponse = Static<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = Type.String({ minLength: 1, maxLength: 32 })

export type DeviceId = Static<typeof DeviceIdSchema>

export const DeviceMapSchema = Type.Record(Type.String(), DeviceIdSchema)

export type DeviceMap = Static<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = Type.Object({
  devices: Type.Intersect([
    DeviceMapSchema,
    Type.Any({
      description: 'An object containing the devices (zero or more) within the placement.',
    }),
  ]),
})

export type GetDevicesInPlacementResponse = Static<typeof GetDevicesInPlacementResponseSchema>

export const PlacementSummarySchema = Type.Object(
  {
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project containing the placement.' }),
    ]),
    placementName: Type.Intersect([
      PlacementNameSchema,
      Type.Any({ description: 'The name of the placement being summarized.' }),
    ]),
    createdDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the placement was originally created, in UNIX epoch time format.',
      }),
    ]),
    updatedDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the placement was last updated, in UNIX epoch time format. If the placement was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
      }),
    ]),
  },
  { description: 'An object providing summary information for a particular placement.' },
)

export type PlacementSummary = Static<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = Type.Array(PlacementSummarySchema)

export type PlacementSummaryList = Static<typeof PlacementSummaryListSchema>

export const NextTokenSchema = Type.String({ minLength: 1, maxLength: 1024 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = Type.Object({
  placements: Type.Intersect([
    PlacementSummaryListSchema,
    Type.Any({ description: 'An object listing the requested placements.' }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
      }),
    ]),
  ),
})

export type ListPlacementsResponse = Static<typeof ListPlacementsResponseSchema>

export const ProjectSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ProjectArnSchema, Type.Any({ description: 'The ARN of the project.' })]),
    ),
    projectName: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project being summarized.' }),
    ]),
    createdDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description: 'The date when the project was originally created, in UNIX epoch time format.',
      }),
    ]),
    updatedDate: Type.Intersect([
      TimeSchema,
      Type.Any({
        description:
          'The date when the project was last updated, in UNIX epoch time format. If the project was not updated, then <code>createdDate</code> and <code>updatedDate</code> are the same.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The tags (metadata key/value pairs) associated with the project.',
        }),
      ]),
    ),
  },
  {
    description:
      'An object providing summary information for a particular project for an associated AWS account and region.',
  },
)

export type ProjectSummary = Static<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = Type.Array(ProjectSummarySchema)

export type ProjectSummaryList = Static<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = Type.Object({
  projects: Type.Intersect([
    ProjectSummaryListSchema,
    Type.Any({ description: 'An object containing the list of projects.' }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token used to retrieve the next set of results - will be effectively empty if there are no further results.',
      }),
    ]),
  ),
})

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description: 'The tags (metadata key/value pairs) which you have assigned to the resource.',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = Type.Object({})

export type UpdatePlacementResponse = Static<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = Type.Object({})

export type UpdateProjectResponse = Static<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type DeviceTemplateName = Static<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = Type.Object({
  deviceId: Type.Intersect([
    DeviceIdSchema,
    Type.Any({
      description:
        'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
    }),
  ]),
})

export type AssociateDeviceWithPlacementRequest = Static<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = Type.String({ minLength: 1, maxLength: 128 })

export type AttributeName = Static<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = Type.Object({
  placementName: Type.Intersect([
    PlacementNameSchema,
    Type.Any({ description: 'The name of the placement to be created.' }),
  ]),
  attributes: Type.Optional(
    Type.Intersect([
      PlacementAttributeMapSchema,
      Type.Any({
        description:
          'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
      }),
    ]),
  ),
})

export type CreatePlacementRequest = Static<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = Type.Object({
  projectName: Type.Intersect([
    ProjectNameSchema,
    Type.Any({ description: 'The name of the project to create.' }),
  ]),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'An optional description for the project.' }),
    ]),
  ),
  placementTemplate: Type.Optional(
    Type.Intersect([
      PlacementTemplateSchema,
      Type.Any({
        description:
          'The schema defining the placement to be created. A placement template defines placement default attributes and device templates. You cannot add or remove device templates after the project has been created. However, you can update <code>callbackOverrides</code> for the device templates using the <code>UpdateProject</code> API.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      }),
    ]),
  ),
})

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = Type.Object({})

export type DeletePlacementRequest = Static<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = Type.Object({})

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = Type.Object({})

export type DescribePlacementRequest = Static<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = Type.Object({})

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = Type.String({ minLength: 1, maxLength: 128 })

export type DeviceCallbackKey = Static<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = Type.Object({})

export type DisassociateDeviceFromPlacementRequest = Static<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = Type.Object({})

export type GetDevicesInPlacementRequest = Static<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = Type.Object({})

export type ListPlacementsRequest = Static<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = Type.Object({})

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({
      description:
        'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = Type.Object({
  attributes: Type.Optional(
    Type.Intersect([
      PlacementAttributeMapSchema,
      Type.Any({
        description:
          'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
      }),
    ]),
  ),
})

export type UpdatePlacementRequest = Static<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = Type.Object({
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'An optional user-defined description for the project.' }),
    ]),
  ),
  placementTemplate: Type.Optional(
    Type.Intersect([
      PlacementTemplateSchema,
      Type.Any({
        description:
          'An object defining the project update. Once a project has been created, you cannot add device template names to the project. However, for a given <code>placementTemplate</code>, you can update the associated <code>callbackOverrides</code> for the device definition using this API.',
      }),
    ]),
  ),
})

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
