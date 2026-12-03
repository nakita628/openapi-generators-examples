import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateDeviceWithPlacementResponseSchema = z.object({})

export type AssociateDeviceWithPlacementResponse = z.infer<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = z.any()

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = z.object({})

export type CreatePlacementResponse = z.infer<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = z.string().max(800)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = z.object({})

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = z.string().max(800)

export type AttributeDefaultValue = z.infer<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = z.record(z.string(), AttributeDefaultValueSchema)

export type DefaultPlacementAttributeMap = z.infer<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = z.string().max(128)

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = z.string().max(200)

export type DeviceCallbackValue = z.infer<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = z.record(z.string(), DeviceCallbackValueSchema)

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

export type DeviceTemplate = z.infer<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = z.record(z.string(), DeviceTemplateSchema)

export type DeviceTemplateMap = z.infer<typeof DeviceTemplateMapSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const DeletePlacementResponseSchema = z.object({})

export type DeletePlacementResponse = z.infer<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = z.object({})

export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(128)

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const PlacementNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)

export type PlacementName = z.infer<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type PlacementAttributeMap = z.infer<typeof PlacementAttributeMapSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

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

export type PlacementDescription = z.infer<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = z.object({
  placement: z.intersection(
    PlacementDescriptionSchema,
    z.any().meta({ description: 'An object describing the placement.' }),
  ),
})

export type DescribePlacementResponse = z.infer<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = z
  .string()
  .regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/)

export type ProjectArn = z.infer<typeof ProjectArnSchema>

export const DescriptionSchema = z.string().min(0).max(500)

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

export type PlacementTemplate = z.infer<typeof PlacementTemplateSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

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

export type ProjectDescription = z.infer<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = z.object({
  project: z.intersection(
    ProjectDescriptionSchema,
    z.any().meta({ description: 'An object describing the project.' }),
  ),
})

export type DescribeProjectResponse = z.infer<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = z.object({})

export type DisassociateDeviceFromPlacementResponse = z.infer<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = z.string().min(1).max(32)

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const DeviceMapSchema = z.record(z.string(), DeviceIdSchema)

export type DeviceMap = z.infer<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = z.object({
  devices: z.intersection(
    DeviceMapSchema,
    z
      .any()
      .meta({
        description: 'An object containing the devices (zero or more) within the placement.',
      }),
  ),
})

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

export type PlacementSummary = z.infer<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = z.array(PlacementSummarySchema)

export type PlacementSummaryList = z.infer<typeof PlacementSummaryListSchema>

export const NextTokenSchema = z.string().min(1).max(1024)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = z.object({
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

export type ProjectSummary = z.infer<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = z.array(ProjectSummarySchema)

export type ProjectSummaryList = z.infer<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = z.object({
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

export type ListProjectsResponse = z.infer<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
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

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = z.object({})

export type UpdatePlacementResponse = z.infer<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = z.object({})

export type UpdateProjectResponse = z.infer<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(128)

export type DeviceTemplateName = z.infer<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = z.object({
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

export type AssociateDeviceWithPlacementRequest = z.infer<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = z.string().min(1).max(128)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = z.object({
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

export type CreatePlacementRequest = z.infer<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = z.object({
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

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = z.object({})

export type DeletePlacementRequest = z.infer<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = z.object({})

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = z.object({})

export type DescribePlacementRequest = z.infer<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = z.object({})

export type DescribeProjectRequest = z.infer<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = z.string().min(1).max(128)

export type DeviceCallbackKey = z.infer<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = z.object({})

export type DisassociateDeviceFromPlacementRequest = z.infer<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = z.object({})

export type GetDevicesInPlacementRequest = z.infer<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = z.object({})

export type ListPlacementsRequest = z.infer<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = z.object({})

export type ListProjectsRequest = z.infer<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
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

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = z.object({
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

export type UpdatePlacementRequest = z.infer<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = z.object({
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

export type UpdateProjectRequest = z.infer<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: z.object({
      projectName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(128),
      placementName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      deviceTemplateName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      deviceId: z
        .string()
        .min(1)
        .max(32)
        .meta({
          description:
            'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        }),
    }),
    response: AssociateDeviceWithPlacementResponseSchema,
  })

export const deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler =
  defineHandler({
    param: z.object({
      projectName: z
        .string()
        .regex(/^[0-9A-Za-z_-]+$/)
        .min(1)
        .max(128),
      placementName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      deviceTemplateName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DisassociateDeviceFromPlacementResponseSchema,
  })

export const getProjectsProjectNamePlacementsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPlacementsResponseSchema,
})

export const postProjectsProjectNamePlacementsHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    placementName: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the placement to be created.' }),
    attributes: z
      .record(z.string(), AttributeValueSchema)
      .meta({
        description:
          'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
      })
      .exactOptional(),
  }),
  response: CreatePlacementResponseSchema,
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().min(1).max(1024).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProjectsResponseSchema,
})

export const postProjectsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the project to create.' }),
    description: z
      .string()
      .min(0)
      .max(500)
      .meta({ description: 'An optional description for the project.' })
      .exactOptional(),
    placementTemplate: z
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
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
      })
      .exactOptional(),
  }),
  response: CreateProjectResponseSchema,
})

export const getProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: z.object({
    placementName: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .min(1)
      .max(128),
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribePlacementResponseSchema,
})

export const putProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: z.object({
    placementName: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .min(1)
      .max(128),
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    attributes: z
      .record(z.string(), AttributeValueSchema)
      .meta({
        description:
          'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
      })
      .exactOptional(),
  }),
  response: UpdatePlacementResponseSchema,
})

export const deleteProjectsProjectNamePlacementsPlacementNameHandler = defineHandler({
  param: z.object({
    placementName: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .min(1)
      .max(128),
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePlacementResponseSchema,
})

export const getProjectsProjectNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeProjectResponseSchema,
})

export const putProjectsProjectNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .min(0)
      .max(500)
      .meta({ description: 'An optional user-defined description for the project.' })
      .exactOptional(),
    placementTemplate: z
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
      .exactOptional(),
  }),
  response: UpdateProjectResponseSchema,
})

export const deleteProjectsProjectNameHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteProjectResponseSchema,
})

export const getProjectsProjectNamePlacementsPlacementNameDevicesHandler = defineHandler({
  param: z.object({
    projectName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(128),
    placementName: z
      .string()
      .regex(/^[a-zA-Z0-9_-]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDevicesInPlacementResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/^arn:aws:iot1click:[A-Za-z0-9_\/.-]{0,63}:\d+:projects\/[0-9A-Za-z_-]{1,128}$/),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
