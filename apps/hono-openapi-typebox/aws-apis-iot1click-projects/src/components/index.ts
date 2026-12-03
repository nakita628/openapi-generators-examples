import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociateDeviceWithPlacementResponseSchema = Type.Object(
  {},
  { ref: 'AssociateDeviceWithPlacementResponse' },
)

export type AssociateDeviceWithPlacementResponse = Static<
  typeof AssociateDeviceWithPlacementResponseSchema
>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any({ ref: 'ResourceConflictException' })

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CreatePlacementResponseSchema = Type.Object({}, { ref: 'CreatePlacementResponse' })

export type CreatePlacementResponse = Static<typeof CreatePlacementResponseSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue', maxLength: 800 })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const CreateProjectResponseSchema = Type.Object({}, { ref: 'CreateProjectResponse' })

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const AttributeDefaultValueSchema = Type.String({
  ref: 'AttributeDefaultValue',
  maxLength: 800,
})

export type AttributeDefaultValue = Static<typeof AttributeDefaultValueSchema>

export const DefaultPlacementAttributeMapSchema = Type.Record(
  Type.String(),
  AttributeDefaultValueSchema,
  { ref: 'DefaultPlacementAttributeMap' },
)

export type DefaultPlacementAttributeMap = Static<typeof DefaultPlacementAttributeMapSchema>

export const DeviceTypeSchema = Type.String({ ref: 'DeviceType', maxLength: 128 })

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceCallbackValueSchema = Type.String({ ref: 'DeviceCallbackValue', maxLength: 200 })

export type DeviceCallbackValue = Static<typeof DeviceCallbackValueSchema>

export const DeviceCallbackOverrideMapSchema = Type.Record(
  Type.String(),
  DeviceCallbackValueSchema,
  { ref: 'DeviceCallbackOverrideMap' },
)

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
    ref: 'DeviceTemplate',
    description:
      'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
  },
)

export type DeviceTemplate = Static<typeof DeviceTemplateSchema>

export const DeviceTemplateMapSchema = Type.Record(Type.String(), DeviceTemplateSchema, {
  ref: 'DeviceTemplateMap',
})

export type DeviceTemplateMap = Static<typeof DeviceTemplateMapSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const DeletePlacementResponseSchema = Type.Object({}, { ref: 'DeletePlacementResponse' })

export type DeletePlacementResponse = Static<typeof DeletePlacementResponseSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const DeleteProjectResponseSchema = Type.Object({}, { ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const PlacementNameSchema = Type.String({
  ref: 'PlacementName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type PlacementName = Static<typeof PlacementNameSchema>

export const PlacementAttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'PlacementAttributeMap',
})

export type PlacementAttributeMap = Static<typeof PlacementAttributeMapSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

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
  { ref: 'PlacementDescription', description: "An object describing a project's placement." },
)

export type PlacementDescription = Static<typeof PlacementDescriptionSchema>

export const DescribePlacementResponseSchema = Type.Object(
  {
    placement: Type.Intersect([
      PlacementDescriptionSchema,
      Type.Any({ description: 'An object describing the placement.' }),
    ]),
  },
  { ref: 'DescribePlacementResponse' },
)

export type DescribePlacementResponse = Static<typeof DescribePlacementResponseSchema>

export const ProjectArnSchema = Type.String({
  ref: 'ProjectArn',
  pattern: '^arn:aws:iot1click:[A-Za-z0-9_/.-]{0,63}:\\d+:projects/[0-9A-Za-z_-]{1,128}$',
})

export type ProjectArn = Static<typeof ProjectArnSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 0, maxLength: 500 })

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
  { ref: 'PlacementTemplate', description: 'An object defining the template for a placement.' },
)

export type PlacementTemplate = Static<typeof PlacementTemplateSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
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
    ref: 'ProjectDescription',
    description:
      'An object providing detailed information for a particular project associated with an AWS account and region.',
  },
)

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const DescribeProjectResponseSchema = Type.Object(
  {
    project: Type.Intersect([
      ProjectDescriptionSchema,
      Type.Any({ description: 'An object describing the project.' }),
    ]),
  },
  { ref: 'DescribeProjectResponse' },
)

export type DescribeProjectResponse = Static<typeof DescribeProjectResponseSchema>

export const DisassociateDeviceFromPlacementResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateDeviceFromPlacementResponse' },
)

export type DisassociateDeviceFromPlacementResponse = Static<
  typeof DisassociateDeviceFromPlacementResponseSchema
>

export const DeviceIdSchema = Type.String({ ref: 'DeviceId', minLength: 1, maxLength: 32 })

export type DeviceId = Static<typeof DeviceIdSchema>

export const DeviceMapSchema = Type.Record(Type.String(), DeviceIdSchema, { ref: 'DeviceMap' })

export type DeviceMap = Static<typeof DeviceMapSchema>

export const GetDevicesInPlacementResponseSchema = Type.Object(
  {
    devices: Type.Intersect([
      DeviceMapSchema,
      Type.Any({
        description: 'An object containing the devices (zero or more) within the placement.',
      }),
    ]),
  },
  { ref: 'GetDevicesInPlacementResponse' },
)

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
  {
    ref: 'PlacementSummary',
    description: 'An object providing summary information for a particular placement.',
  },
)

export type PlacementSummary = Static<typeof PlacementSummarySchema>

export const PlacementSummaryListSchema = Type.Array(PlacementSummarySchema, {
  ref: 'PlacementSummaryList',
})

export type PlacementSummaryList = Static<typeof PlacementSummaryListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 1024 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListPlacementsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListPlacementsResponse' },
)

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
    ref: 'ProjectSummary',
    description:
      'An object providing summary information for a particular project for an associated AWS account and region.',
  },
)

export type ProjectSummary = Static<typeof ProjectSummarySchema>

export const ProjectSummaryListSchema = Type.Array(ProjectSummarySchema, {
  ref: 'ProjectSummaryList',
})

export type ProjectSummaryList = Static<typeof ProjectSummaryListSchema>

export const ListProjectsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'ListProjectsResponse' },
)

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The tags (metadata key/value pairs) which you have assigned to the resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdatePlacementResponseSchema = Type.Object({}, { ref: 'UpdatePlacementResponse' })

export type UpdatePlacementResponse = Static<typeof UpdatePlacementResponseSchema>

export const UpdateProjectResponseSchema = Type.Object({}, { ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = Static<typeof UpdateProjectResponseSchema>

export const DeviceTemplateNameSchema = Type.String({
  ref: 'DeviceTemplateName',
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type DeviceTemplateName = Static<typeof DeviceTemplateNameSchema>

export const AssociateDeviceWithPlacementRequestSchema = Type.Object(
  {
    deviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({
        description:
          'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
      }),
    ]),
  },
  { ref: 'AssociateDeviceWithPlacementRequest' },
)

export type AssociateDeviceWithPlacementRequest = Static<
  typeof AssociateDeviceWithPlacementRequestSchema
>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  minLength: 1,
  maxLength: 128,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const CreatePlacementRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreatePlacementRequest' },
)

export type CreatePlacementRequest = Static<typeof CreatePlacementRequestSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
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
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const DeletePlacementRequestSchema = Type.Object({}, { ref: 'DeletePlacementRequest' })

export type DeletePlacementRequest = Static<typeof DeletePlacementRequestSchema>

export const DeleteProjectRequestSchema = Type.Object({}, { ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DescribePlacementRequestSchema = Type.Object({}, { ref: 'DescribePlacementRequest' })

export type DescribePlacementRequest = Static<typeof DescribePlacementRequestSchema>

export const DescribeProjectRequestSchema = Type.Object({}, { ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const DeviceCallbackKeySchema = Type.String({
  ref: 'DeviceCallbackKey',
  minLength: 1,
  maxLength: 128,
})

export type DeviceCallbackKey = Static<typeof DeviceCallbackKeySchema>

export const DisassociateDeviceFromPlacementRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateDeviceFromPlacementRequest' },
)

export type DisassociateDeviceFromPlacementRequest = Static<
  typeof DisassociateDeviceFromPlacementRequestSchema
>

export const GetDevicesInPlacementRequestSchema = Type.Object(
  {},
  { ref: 'GetDevicesInPlacementRequest' },
)

export type GetDevicesInPlacementRequest = Static<typeof GetDevicesInPlacementRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListPlacementsRequestSchema = Type.Object({}, { ref: 'ListPlacementsRequest' })

export type ListPlacementsRequest = Static<typeof ListPlacementsRequestSchema>

export const ListProjectsRequestSchema = Type.Object({}, { ref: 'ListProjectsRequest' })

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'The new or modifying tag(s) for the resource. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdatePlacementRequestSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        PlacementAttributeMapSchema,
        Type.Any({
          description:
            'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePlacementRequest' },
)

export type UpdatePlacementRequest = Static<typeof UpdatePlacementRequestSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateProjectRequest' },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
