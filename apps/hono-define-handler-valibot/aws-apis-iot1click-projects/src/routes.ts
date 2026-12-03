import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateDeviceWithPlacementResponseSchema = v.partial(v.object({}))

export type AssociateDeviceWithPlacementResponse = v.InferOutput<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = v.any()

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = v.partial(v.object({}))

export type CreatePlacementResponse = v.InferOutput<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.maxCodePoints(800))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = v.partial(v.object({}))

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = v.pipe(v.string(), v.maxCodePoints(800))

export type AttributeDefaultValue = v.InferOutput<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = v.record(v.string(), AttributeDefaultValueSchema)

export type DefaultPlacementAttributeMap = v.InferOutput<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = v.pipe(v.string(), v.maxCodePoints(200))

export type DeviceCallbackValue = v.InferOutput<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = v.record(v.string(), DeviceCallbackValueSchema)

export type DeviceCallbackOverrideMap = v.InferOutput<typeof DeviceCallbackOverrideMapSchema>

export const DeviceTemplateSchema = v.pipe(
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
)

export type DeviceTemplate = v.InferOutput<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = v.record(v.string(), DeviceTemplateSchema)

export type DeviceTemplateMap = v.InferOutput<typeof DeviceTemplateMapSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const DeletePlacementResponseSchema = v.partial(v.object({}))

export type DeletePlacementResponse = v.InferOutput<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = v.partial(v.object({}))

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const PlacementNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PlacementName = v.InferOutput<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = v.record(v.string(), AttributeValueSchema)

export type PlacementAttributeMap = v.InferOutput<typeof PlacementAttributeMapSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const PlacementDescriptionSchema = v.pipe(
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
      v.pipe(v.any(), v.description('The user-defined attributes associated with the placement.')),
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
)

export type PlacementDescription = v.InferOutput<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = v.object({
  placement: v.intersect([
    PlacementDescriptionSchema,
    v.pipe(v.any(), v.description('An object describing the placement.')),
  ]),
})

export type DescribePlacementResponse = v.InferOutput<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
)

export type ProjectArn = v.InferOutput<typeof ProjectArnSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const PlacementTemplateSchema = v.pipe(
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
)

export type PlacementTemplate = v.InferOutput<typeof PlacementTemplateSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ProjectDescriptionSchema = v.pipe(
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
)

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = v.object({
  project: v.intersect([
    ProjectDescriptionSchema,
    v.pipe(v.any(), v.description('An object describing the project.')),
  ]),
})

export type DescribeProjectResponse = v.InferOutput<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = v.partial(v.object({}))

export type DisassociateDeviceFromPlacementResponse = v.InferOutput<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const DeviceMapSchema = v.record(v.string(), DeviceIdSchema)

export type DeviceMap = v.InferOutput<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = v.object({
  devices: v.intersect([
    DeviceMapSchema,
    v.pipe(
      v.any(),
      v.description('An object containing the devices (zero or more) within the placement.'),
    ),
  ]),
})

export type GetDevicesInPlacementResponse = v.InferOutput<
  typeof GetDevicesInPlacementResponseSchema
>

export const PlacementSummarySchema = v.pipe(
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
)

export type PlacementSummary = v.InferOutput<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = v.array(PlacementSummarySchema)

export type PlacementSummaryList = v.InferOutput<typeof PlacementSummaryListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = v.object({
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
})

export type ListPlacementsResponse = v.InferOutput<typeof ListPlacementsResponseSchema>

export const ProjectSummarySchema = v.pipe(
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
)

export type ProjectSummary = v.InferOutput<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = v.array(ProjectSummarySchema)

export type ProjectSummaryList = v.InferOutput<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = v.object({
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
})

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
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
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = v.partial(v.object({}))

export type UpdatePlacementResponse = v.InferOutput<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = v.partial(v.object({}))

export type UpdateProjectResponse = v.InferOutput<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DeviceTemplateName = v.InferOutput<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = v.object({
  deviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
      ),
    ),
  ]),
})

export type AssociateDeviceWithPlacementRequest = v.InferOutput<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = v.object({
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
})

export type CreatePlacementRequest = v.InferOutput<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = v.object({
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
})

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = v.partial(v.object({}))

export type DeletePlacementRequest = v.InferOutput<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = v.partial(v.object({}))

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = v.partial(v.object({}))

export type DescribePlacementRequest = v.InferOutput<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = v.partial(v.object({}))

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type DeviceCallbackKey = v.InferOutput<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = v.partial(v.object({}))

export type DisassociateDeviceFromPlacementRequest = v.InferOutput<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = v.partial(v.object({}))

export type GetDevicesInPlacementRequest = v.InferOutput<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = v.partial(v.object({}))

export type ListPlacementsRequest = v.InferOutput<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = v.partial(v.object({}))

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = v.partial(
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
)

export type UpdatePlacementRequest = v.InferOutput<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = v.partial(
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
)

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: v.object({
      projectName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      placementName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      deviceTemplateName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
    header: v.partial(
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
    json: v.object({
      deviceId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description(
          'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        ),
      ),
    }),
    response: AssociateDeviceWithPlacementResponseSchema,
  })

export const deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: v.object({
      projectName: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      placementName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      deviceTemplateName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
    header: v.partial(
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
    response: DisassociateDeviceFromPlacementResponseSchema,
  })

export const getProjectsProjectNamePlacementsHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    }),
  ),
  header: v.partial(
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
  response: ListPlacementsResponseSchema,
})

export const postProjectsProjectNamePlacementsHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  json: v.object({
    placementName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The name of the placement to be created.'),
    ),
    attributes: v.optional(
      v.pipe(
        v.record(v.string(), AttributeValueSchema),
        v.description(
          'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
        ),
      ),
    ),
  }),
  response: CreatePlacementResponseSchema,
})

export const getProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    }),
  ),
  header: v.partial(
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
  response: ListProjectsResponseSchema,
})

export const postProjectsHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    projectName: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The name of the project to create.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
        v.description('An optional description for the project.'),
      ),
    ),
    placementTemplate: v.optional(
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
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
        ),
      ),
    ),
  }),
  response: CreateProjectResponseSchema,
})

export const getProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: v.object({
    placementName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  response: DescribePlacementResponseSchema,
})

export const putProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: v.object({
    placementName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), AttributeValueSchema),
        v.description(
          'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
        ),
      ),
    }),
  ),
  response: UpdatePlacementResponseSchema,
})

export const deleteProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: v.object({
    placementName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  response: DeletePlacementResponseSchema,
})

export const getProjectsProjectNameHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  response: DescribeProjectResponseSchema,
})

export const putProjectsProjectNameHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
        v.description('An optional user-defined description for the project.'),
      ),
      placementTemplate: v.pipe(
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
    }),
  ),
  response: UpdateProjectResponseSchema,
})

export const deleteProjectsProjectNameHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  response: DeleteProjectResponseSchema,
})

export const getProjectsProjectNamePlacementsPlacementNameDevicesHandler = defineHandler({
  param: v.object({
    projectName: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    placementName: v.pipe(
      v.string(),
      v.regex(/^[a-zA-Z0-9_-]+$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  header: v.partial(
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
  response: GetDevicesInPlacementResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
    ),
  }),
  header: v.partial(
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
    ),
  }),
  header: v.partial(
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
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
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
  response: UntagResourceResponseSchema,
})
