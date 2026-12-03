import { t } from 'elysia'

export const AssociateDeviceWithPlacementResponseSchema = t.Object({})

export const InternalFailureExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CreatePlacementResponseSchema = t.Object({})

export const AttributeValueSchema = t.String({ maxLength: 800 })

export const CreateProjectResponseSchema = t.Object({})

export const AttributeDefaultValueSchema = t.String({ maxLength: 800 })

export const DefaultPlacementAttributeMapSchema = t.Record(t.String(), AttributeDefaultValueSchema)

export const DeviceTypeSchema = t.String({ maxLength: 128 })

export const DeviceCallbackValueSchema = t.String({ maxLength: 200 })

export const DeviceCallbackOverrideMapSchema = t.Record(t.String(), DeviceCallbackValueSchema)

export const DeviceTemplateSchema = t.Object(
  {
    deviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    callbackOverrides: t.Optional(t.Intersect([DeviceCallbackOverrideMapSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing a device for a placement template (see <a>PlacementTemplate</a>).',
  },
)

export const DeviceTemplateMapSchema = t.Record(t.String(), DeviceTemplateSchema)

export const TagValueSchema = t.String({ maxLength: 256 })

export const DeletePlacementResponseSchema = t.Object({})

export const TooManyRequestsExceptionSchema = t.Unknown()

export const DeleteProjectResponseSchema = t.Object({})

export const ProjectNameSchema = t.String({
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const PlacementNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const PlacementAttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const TimeSchema = t.Date()

export const PlacementDescriptionSchema = t.Object(
  {
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    placementName: t.Intersect([PlacementNameSchema, t.Unknown()]),
    attributes: t.Intersect([PlacementAttributeMapSchema, t.Unknown()]),
    createdDate: t.Intersect([TimeSchema, t.Unknown()]),
    updatedDate: t.Intersect([TimeSchema, t.Unknown()]),
  },
  { description: "An object describing a project's placement." },
)

export const DescribePlacementResponseSchema = t.Object({
  placement: t.Intersect([PlacementDescriptionSchema, t.Unknown()]),
})

export const ProjectArnSchema = t.String({
  pattern: '^arn:aws:iot1click:[A-Za-z0-9_/.-]{0,63}:\\d+:projects/[0-9A-Za-z_-]{1,128}$',
})

export const DescriptionSchema = t.String({ minLength: 0, maxLength: 500 })

export const PlacementTemplateSchema = t.Object(
  {
    defaultAttributes: t.Optional(t.Intersect([DefaultPlacementAttributeMapSchema, t.Unknown()])),
    deviceTemplates: t.Optional(t.Intersect([DeviceTemplateMapSchema, t.Unknown()])),
  },
  { description: 'An object defining the template for a placement.' },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ProjectDescriptionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    createdDate: t.Intersect([TimeSchema, t.Unknown()]),
    updatedDate: t.Intersect([TimeSchema, t.Unknown()]),
    placementTemplate: t.Optional(t.Intersect([PlacementTemplateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'An object providing detailed information for a particular project associated with an AWS account and region.',
  },
)

export const DescribeProjectResponseSchema = t.Object({
  project: t.Intersect([ProjectDescriptionSchema, t.Unknown()]),
})

export const DisassociateDeviceFromPlacementResponseSchema = t.Object({})

export const DeviceIdSchema = t.String({ minLength: 1, maxLength: 32 })

export const DeviceMapSchema = t.Record(t.String(), DeviceIdSchema)

export const GetDevicesInPlacementResponseSchema = t.Object({
  devices: t.Intersect([DeviceMapSchema, t.Unknown()]),
})

export const PlacementSummarySchema = t.Object(
  {
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    placementName: t.Intersect([PlacementNameSchema, t.Unknown()]),
    createdDate: t.Intersect([TimeSchema, t.Unknown()]),
    updatedDate: t.Intersect([TimeSchema, t.Unknown()]),
  },
  { description: 'An object providing summary information for a particular placement.' },
)

export const PlacementSummaryListSchema = t.Array(PlacementSummarySchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ListPlacementsResponseSchema = t.Object({
  placements: t.Intersect([PlacementSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ProjectSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    createdDate: t.Intersect([TimeSchema, t.Unknown()]),
    updatedDate: t.Intersect([TimeSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    description:
      'An object providing summary information for a particular project for an associated AWS account and region.',
  },
)

export const ProjectSummaryListSchema = t.Array(ProjectSummarySchema)

export const ListProjectsResponseSchema = t.Object({
  projects: t.Intersect([ProjectSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdatePlacementResponseSchema = t.Object({})

export const UpdateProjectResponseSchema = t.Object({})

export const DeviceTemplateNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const AssociateDeviceWithPlacementRequestSchema = t.Object(
  { deviceId: t.Intersect([DeviceIdSchema, t.Unknown()]) },
  { title: 'AssociateDeviceWithPlacementRequest' },
)

export const AttributeNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const CreatePlacementRequestSchema = t.Object(
  {
    placementName: t.Intersect([PlacementNameSchema, t.Unknown()]),
    attributes: t.Optional(t.Intersect([PlacementAttributeMapSchema, t.Unknown()])),
  },
  { title: 'CreatePlacementRequest' },
)

export const CreateProjectRequestSchema = t.Object(
  {
    projectName: t.Intersect([ProjectNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    placementTemplate: t.Optional(t.Intersect([PlacementTemplateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateProjectRequest' },
)

export const DeletePlacementRequestSchema = t.Object({}, { title: 'DeletePlacementRequest' })

export const DeleteProjectRequestSchema = t.Object({}, { title: 'DeleteProjectRequest' })

export const DescribePlacementRequestSchema = t.Object({}, { title: 'DescribePlacementRequest' })

export const DescribeProjectRequestSchema = t.Object({}, { title: 'DescribeProjectRequest' })

export const DeviceCallbackKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const DisassociateDeviceFromPlacementRequestSchema = t.Object(
  {},
  { title: 'DisassociateDeviceFromPlacementRequest' },
)

export const GetDevicesInPlacementRequestSchema = t.Object(
  {},
  { title: 'GetDevicesInPlacementRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListPlacementsRequestSchema = t.Object({}, { title: 'ListPlacementsRequest' })

export const ListProjectsRequestSchema = t.Object({}, { title: 'ListProjectsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdatePlacementRequestSchema = t.Object(
  { attributes: t.Optional(t.Intersect([PlacementAttributeMapSchema, t.Unknown()])) },
  { title: 'UpdatePlacementRequest' },
)

export const UpdateProjectRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    placementTemplate: t.Optional(t.Intersect([PlacementTemplateSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectRequest' },
)
