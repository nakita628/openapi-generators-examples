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

export const AssociateEntityToThingResponseSchema = Type.Object(
  {},
  { ref: 'AssociateEntityToThingResponse' },
)

export type AssociateEntityToThingResponse = Static<typeof AssociateEntityToThingResponseSchema>

export const ThingNameSchema = Type.String({
  ref: 'ThingName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingName = Static<typeof ThingNameSchema>

export const UrnSchema = Type.String({
  ref: 'Urn',
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
  maxLength: 160,
})

export type Urn = Static<typeof UrnSchema>

export const VersionSchema = Type.Integer({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const AssociateEntityToThingRequestSchema = Type.Object(
  {
    thingName: Type.Intersect([
      ThingNameSchema,
      Type.Any({ description: 'The name of the thing to which the entity is to be associated.' }),
    ]),
    entityId: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the device to be associated with the thing.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
    ]),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
      ]),
    ),
  },
  { ref: 'AssociateEntityToThingRequest' },
)

export type AssociateEntityToThingRequest = Static<typeof AssociateEntityToThingRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

export type Arn = Static<typeof ArnSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const FlowTemplateSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([UrnSchema, Type.Any({ description: 'The ID of the workflow.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the workflow.' })]),
    ),
    revisionNumber: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The revision number of the workflow.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the workflow was created.' }),
      ]),
    ),
  },
  {
    ref: 'FlowTemplateSummary',
    description: 'An object that contains summary information about a workflow.',
  },
)

export type FlowTemplateSummary = Static<typeof FlowTemplateSummarySchema>

export const CreateFlowTemplateResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        FlowTemplateSummarySchema,
        Type.Any({ description: 'The summary object that describes the created workflow.' }),
      ]),
    ),
  },
  { ref: 'CreateFlowTemplateResponse' },
)

export type CreateFlowTemplateResponse = Static<typeof CreateFlowTemplateResponseSchema>

export const DefinitionLanguageSchema = Type.Literal('GRAPHQL', { ref: 'DefinitionLanguage' })

export type DefinitionLanguage = Static<typeof DefinitionLanguageSchema>

export const DefinitionTextSchema = Type.String({ ref: 'DefinitionText', maxLength: 1048576 })

export type DefinitionText = Static<typeof DefinitionTextSchema>

export const DefinitionDocumentSchema = Type.Object(
  {
    language: Type.Intersect([
      DefinitionLanguageSchema,
      Type.Any({
        description:
          'The language used to define the entity. <code>GRAPHQL</code> is the only valid value.',
      }),
    ]),
    text: Type.Intersect([
      DefinitionTextSchema,
      Type.Any({ description: 'The GraphQL text that defines the entity.' }),
    ]),
  },
  { ref: 'DefinitionDocument', description: 'A document that defines an entity. ' },
)

export type DefinitionDocument = Static<typeof DefinitionDocumentSchema>

export const CreateFlowTemplateRequestSchema = Type.Object(
  {
    definition: Type.Intersect([
      DefinitionDocumentSchema,
      Type.Any({ description: 'The workflow <code>DefinitionDocument</code>.' }),
    ]),
    compatibleNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            '<p>The namespace version in which the workflow is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateFlowTemplateRequest' },
)

export type CreateFlowTemplateRequest = Static<typeof CreateFlowTemplateRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const SystemInstanceDeploymentStatusSchema = Type.Union(
  [
    Type.Literal('NOT_DEPLOYED'),
    Type.Literal('BOOTSTRAP'),
    Type.Literal('DEPLOY_IN_PROGRESS'),
    Type.Literal('DEPLOYED_IN_TARGET'),
    Type.Literal('UNDEPLOY_IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('PENDING_DELETE'),
    Type.Literal('DELETED_IN_TARGET'),
  ],
  { ref: 'SystemInstanceDeploymentStatus' },
)

export type SystemInstanceDeploymentStatus = Static<typeof SystemInstanceDeploymentStatusSchema>

export const DeploymentTargetSchema = Type.Union(
  [Type.Literal('GREENGRASS'), Type.Literal('CLOUD')],
  { ref: 'DeploymentTarget' },
)

export type DeploymentTarget = Static<typeof DeploymentTargetSchema>

export const GroupNameSchema = Type.String({ ref: 'GroupName' })

export type GroupName = Static<typeof GroupNameSchema>

export const GreengrassGroupIdSchema = Type.String({ ref: 'GreengrassGroupId' })

export type GreengrassGroupId = Static<typeof GreengrassGroupIdSchema>

export const GreengrassGroupVersionIdSchema = Type.String({ ref: 'GreengrassGroupVersionId' })

export type GreengrassGroupVersionId = Static<typeof GreengrassGroupVersionIdSchema>

export const SystemInstanceSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([UrnSchema, Type.Any({ description: 'The ID of the system instance.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the system instance.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        SystemInstanceDeploymentStatusSchema,
        Type.Any({ description: 'The status of the system instance.' }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        DeploymentTargetSchema,
        Type.Any({ description: 'The target of the system instance.' }),
      ]),
    ),
    greengrassGroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description: 'The ID of the Greengrass group where the system instance is deployed.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the system instance was created.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date and time when the system instance was last updated.' }),
      ]),
    ),
    greengrassGroupId: Type.Optional(
      Type.Intersect([
        GreengrassGroupIdSchema,
        Type.Any({
          description: 'The ID of the Greengrass group where the system instance is deployed.',
        }),
      ]),
    ),
    greengrassGroupVersionId: Type.Optional(
      Type.Intersect([
        GreengrassGroupVersionIdSchema,
        Type.Any({
          description: 'The version of the Greengrass group where the system instance is deployed.',
        }),
      ]),
    ),
  },
  {
    ref: 'SystemInstanceSummary',
    description: 'An object that contains summary information about a system instance.',
  },
)

export type SystemInstanceSummary = Static<typeof SystemInstanceSummarySchema>

export const CreateSystemInstanceResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemInstanceSummarySchema,
        Type.Any({ description: 'The summary object that describes the new system instance.' }),
      ]),
    ),
  },
  { ref: 'CreateSystemInstanceResponse' },
)

export type CreateSystemInstanceResponse = Static<typeof CreateSystemInstanceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The required name of the tag. The string value can be from 1 to 128 Unicode characters in length.',
      }),
    ]),
    value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional value of the tag. The string value can be from 1 to 256 Unicode characters in length.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'Metadata assigned to an AWS IoT Things Graph resource consisting of a key-value pair.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName' })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const MetricsConfigurationSchema = Type.Object(
  {
    cloudMetricEnabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'A Boolean that specifies whether cloud metrics are collected.' }),
      ]),
    ),
    metricRuleRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the role that is used to collect cloud metrics.' }),
      ]),
    ),
  },
  {
    ref: 'MetricsConfiguration',
    description:
      'An object that specifies whether cloud metrics are collected in a deployment and, if so, what role is used to collect metrics.',
  },
)

export type MetricsConfiguration = Static<typeof MetricsConfigurationSchema>

export const CreateSystemInstanceRequestSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Metadata, consisting of key-value pairs, that can be used to categorize your system instances.',
        }),
      ]),
    ),
    definition: DefinitionDocumentSchema,
    target: Type.Intersect([
      DeploymentTargetSchema,
      Type.Any({
        description:
          'The target type of the deployment. Valid values are <code>GREENGRASS</code> and <code>CLOUD</code>.',
      }),
    ]),
    greengrassGroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description:
            'The name of the Greengrass group where the system instance will be deployed. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.',
        }),
      ]),
    ),
    s3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            "The name of the Amazon Simple Storage Service bucket that will be used to store and deploy the system instance's resource file. This value is required if the value of the <code>target</code> parameter is <code>GREENGRASS</code>.",
        }),
      ]),
    ),
    metricsConfiguration: Type.Optional(MetricsConfigurationSchema),
    flowActionsRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM role that AWS IoT Things Graph will assume when it executes the flow. This role must have read and write access to AWS Lambda and AWS IoT and any other AWS services that the flow uses when it executes. This value is required if the value of the <code>target</code> parameter is <code>CLOUD</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSystemInstanceRequest' },
)

export type CreateSystemInstanceRequest = Static<typeof CreateSystemInstanceRequestSchema>

export const SystemTemplateSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([UrnSchema, Type.Any({ description: 'The ID of the system.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the system.' })]),
    ),
    revisionNumber: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The revision number of the system.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the system was created.' }),
      ]),
    ),
  },
  {
    ref: 'SystemTemplateSummary',
    description: 'An object that contains information about a system.',
  },
)

export type SystemTemplateSummary = Static<typeof SystemTemplateSummarySchema>

export const CreateSystemTemplateResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemTemplateSummarySchema,
        Type.Any({ description: 'The summary object that describes the created system.' }),
      ]),
    ),
  },
  { ref: 'CreateSystemTemplateResponse' },
)

export type CreateSystemTemplateResponse = Static<typeof CreateSystemTemplateResponseSchema>

export const CreateSystemTemplateRequestSchema = Type.Object(
  {
    definition: Type.Intersect([
      DefinitionDocumentSchema,
      Type.Any({ description: 'The <code>DefinitionDocument</code> used to create the system.' }),
    ]),
    compatibleNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            '<p>The namespace version in which the system is to be created.</p> <p>If no value is specified, the latest version is used by default.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateSystemTemplateRequest' },
)

export type CreateSystemTemplateRequest = Static<typeof CreateSystemTemplateRequestSchema>

export const DeleteFlowTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteFlowTemplateResponse' },
)

export type DeleteFlowTemplateResponse = Static<typeof DeleteFlowTemplateResponseSchema>

export const DeleteFlowTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
    ]),
  },
  { ref: 'DeleteFlowTemplateRequest' },
)

export type DeleteFlowTemplateRequest = Static<typeof DeleteFlowTemplateRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const NamespaceNameSchema = Type.String({ ref: 'NamespaceName', maxLength: 128 })

export type NamespaceName = Static<typeof NamespaceNameSchema>

export const DeleteNamespaceResponseSchema = Type.Object(
  {
    namespaceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the namespace to be deleted.' }),
      ]),
    ),
    namespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: 'The name of the namespace to be deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteNamespaceResponse' },
)

export type DeleteNamespaceResponse = Static<typeof DeleteNamespaceResponseSchema>

export const DeleteNamespaceRequestSchema = Type.Object({}, { ref: 'DeleteNamespaceRequest' })

export type DeleteNamespaceRequest = Static<typeof DeleteNamespaceRequestSchema>

export const DeleteSystemInstanceResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSystemInstanceResponse' },
)

export type DeleteSystemInstanceResponse = Static<typeof DeleteSystemInstanceResponseSchema>

export const DeleteSystemInstanceRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UrnSchema,
        Type.Any({ description: 'The ID of the system instance to be deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteSystemInstanceRequest' },
)

export type DeleteSystemInstanceRequest = Static<typeof DeleteSystemInstanceRequestSchema>

export const DeleteSystemTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSystemTemplateResponse' },
)

export type DeleteSystemTemplateResponse = Static<typeof DeleteSystemTemplateResponseSchema>

export const DeleteSystemTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the system to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
    ]),
  },
  { ref: 'DeleteSystemTemplateRequest' },
)

export type DeleteSystemTemplateRequest = Static<typeof DeleteSystemTemplateRequestSchema>

export const GreengrassDeploymentIdSchema = Type.String({ ref: 'GreengrassDeploymentId' })

export type GreengrassDeploymentId = Static<typeof GreengrassDeploymentIdSchema>

export const DeploySystemInstanceResponseSchema = Type.Object(
  {
    summary: Type.Intersect([
      SystemInstanceSummarySchema,
      Type.Any({
        description:
          'An object that contains summary information about a system instance that was deployed. ',
      }),
    ]),
    greengrassDeploymentId: Type.Optional(
      Type.Intersect([
        GreengrassDeploymentIdSchema,
        Type.Any({
          description: 'The ID of the Greengrass deployment used to deploy the system instance.',
        }),
      ]),
    ),
  },
  { ref: 'DeploySystemInstanceResponse' },
)

export type DeploySystemInstanceResponse = Static<typeof DeploySystemInstanceResponseSchema>

export const DeploySystemInstanceRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UrnSchema,
        Type.Any({
          description:
            '<p>The ID of the system instance. This value is returned by the <code>CreateSystemInstance</code> action.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeploySystemInstanceRequest' },
)

export type DeploySystemInstanceRequest = Static<typeof DeploySystemInstanceRequestSchema>

export const DeprecateFlowTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeprecateFlowTemplateResponse' },
)

export type DeprecateFlowTemplateResponse = Static<typeof DeprecateFlowTemplateResponseSchema>

export const DeprecateFlowTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the workflow to be deleted.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
    ]),
  },
  { ref: 'DeprecateFlowTemplateRequest' },
)

export type DeprecateFlowTemplateRequest = Static<typeof DeprecateFlowTemplateRequestSchema>

export const DeprecateSystemTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeprecateSystemTemplateResponse' },
)

export type DeprecateSystemTemplateResponse = Static<typeof DeprecateSystemTemplateResponseSchema>

export const DeprecateSystemTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the system to delete.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
    ]),
  },
  { ref: 'DeprecateSystemTemplateRequest' },
)

export type DeprecateSystemTemplateRequest = Static<typeof DeprecateSystemTemplateRequestSchema>

export const DescribeNamespaceResponseSchema = Type.Object(
  {
    namespaceArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the namespace.' })]),
    ),
    namespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: 'The name of the namespace.' }),
      ]),
    ),
    trackingNamespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({
          description:
            'The name of the public namespace that the latest namespace version is tracking.',
        }),
      ]),
    ),
    trackingNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description: 'The version of the public namespace that the latest version is tracking.',
        }),
      ]),
    ),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: "The version of the user's namespace to describe." }),
      ]),
    ),
  },
  { ref: 'DescribeNamespaceResponse' },
)

export type DescribeNamespaceResponse = Static<typeof DescribeNamespaceResponseSchema>

export const DescribeNamespaceRequestSchema = Type.Object(
  {
    namespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({
          description:
            "The name of the user's namespace. Set this to <code>aws</code> to get the public namespace.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeNamespaceRequest' },
)

export type DescribeNamespaceRequest = Static<typeof DescribeNamespaceRequestSchema>

export const DissociateEntityFromThingResponseSchema = Type.Object(
  {},
  { ref: 'DissociateEntityFromThingResponse' },
)

export type DissociateEntityFromThingResponse = Static<
  typeof DissociateEntityFromThingResponseSchema
>

export const EntityTypeSchema = Type.Union(
  [
    Type.Literal('DEVICE'),
    Type.Literal('SERVICE'),
    Type.Literal('DEVICE_MODEL'),
    Type.Literal('CAPABILITY'),
    Type.Literal('STATE'),
    Type.Literal('ACTION'),
    Type.Literal('EVENT'),
    Type.Literal('PROPERTY'),
    Type.Literal('MAPPING'),
    Type.Literal('ENUM'),
  ],
  { ref: 'EntityType' },
)

export type EntityType = Static<typeof EntityTypeSchema>

export const DissociateEntityFromThingRequestSchema = Type.Object(
  {
    thingName: Type.Intersect([
      ThingNameSchema,
      Type.Any({ description: 'The name of the thing to disassociate.' }),
    ]),
    entityType: Type.Intersect([
      EntityTypeSchema,
      Type.Any({ description: 'The entity type from which to disassociate the thing.' }),
    ]),
  },
  { ref: 'DissociateEntityFromThingRequest' },
)

export type DissociateEntityFromThingRequest = Static<typeof DissociateEntityFromThingRequestSchema>

export const EntityDescriptionSchema = Type.Object(
  {
    id: Type.Optional(Type.Intersect([UrnSchema, Type.Any({ description: 'The entity ID.' })])),
    arn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'The entity ARN.' })])),
    type: Type.Optional(
      Type.Intersect([EntityTypeSchema, Type.Any({ description: 'The entity type.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the entity was created.' }),
      ]),
    ),
    definition: Type.Optional(
      Type.Intersect([
        DefinitionDocumentSchema,
        Type.Any({ description: 'The definition document of the entity.' }),
      ]),
    ),
  },
  { ref: 'EntityDescription', description: 'Describes the properties of an entity.' },
)

export type EntityDescription = Static<typeof EntityDescriptionSchema>

export const EntityDescriptionsSchema = Type.Array(EntityDescriptionSchema, {
  ref: 'EntityDescriptions',
})

export type EntityDescriptions = Static<typeof EntityDescriptionsSchema>

export const GetEntitiesResponseSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Intersect([
        EntityDescriptionsSchema,
        Type.Any({ description: 'An array of descriptions for the specified entities.' }),
      ]),
    ),
  },
  { ref: 'GetEntitiesResponse' },
)

export type GetEntitiesResponse = Static<typeof GetEntitiesResponseSchema>

export const UrnsSchema = Type.Array(UrnSchema, { ref: 'Urns', minItems: 0, maxItems: 25 })

export type Urns = Static<typeof UrnsSchema>

export const GetEntitiesRequestSchema = Type.Object(
  {
    ids: Type.Intersect([
      UrnsSchema,
      Type.Any({
        description:
          '<p>An array of entity IDs.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
    ]),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
      ]),
    ),
  },
  { ref: 'GetEntitiesRequest' },
)

export type GetEntitiesRequest = Static<typeof GetEntitiesRequestSchema>

export const FlowTemplateDescriptionSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        FlowTemplateSummarySchema,
        Type.Any({ description: 'An object that contains summary information about a workflow.' }),
      ]),
    ),
    definition: Type.Optional(
      Type.Intersect([
        DefinitionDocumentSchema,
        Type.Any({ description: "A workflow's definition document." }),
      ]),
    ),
    validatedNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace against which the workflow was validated. Use this value in your system instance.",
        }),
      ]),
    ),
  },
  {
    ref: 'FlowTemplateDescription',
    description: "An object that contains a workflow's definition and summary information.",
  },
)

export type FlowTemplateDescription = Static<typeof FlowTemplateDescriptionSchema>

export const GetFlowTemplateResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        FlowTemplateDescriptionSchema,
        Type.Any({ description: 'The object that describes the specified workflow.' }),
      ]),
    ),
  },
  { ref: 'GetFlowTemplateResponse' },
)

export type GetFlowTemplateResponse = Static<typeof GetFlowTemplateResponseSchema>

export const GetFlowTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
    ]),
    revisionNumber: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The number of the workflow revision to retrieve.' }),
      ]),
    ),
  },
  { ref: 'GetFlowTemplateRequest' },
)

export type GetFlowTemplateRequest = Static<typeof GetFlowTemplateRequestSchema>

export const FlowTemplateSummariesSchema = Type.Array(FlowTemplateSummarySchema, {
  ref: 'FlowTemplateSummaries',
})

export type FlowTemplateSummaries = Static<typeof FlowTemplateSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetFlowTemplateRevisionsResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        FlowTemplateSummariesSchema,
        Type.Any({
          description: 'An array of objects that provide summary data about each revision.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetFlowTemplateRevisionsResponse' },
)

export type GetFlowTemplateRevisionsResponse = Static<typeof GetFlowTemplateRevisionsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetFlowTemplateRevisionsRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'GetFlowTemplateRevisionsRequest' },
)

export type GetFlowTemplateRevisionsRequest = Static<typeof GetFlowTemplateRevisionsRequestSchema>

export const NamespaceDeletionStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'NamespaceDeletionStatus' },
)

export type NamespaceDeletionStatus = Static<typeof NamespaceDeletionStatusSchema>

export const NamespaceDeletionStatusErrorCodesSchema = Type.Literal('VALIDATION_FAILED', {
  ref: 'NamespaceDeletionStatusErrorCodes',
})

export type NamespaceDeletionStatusErrorCodes = Static<
  typeof NamespaceDeletionStatusErrorCodesSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const GetNamespaceDeletionStatusResponseSchema = Type.Object(
  {
    namespaceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the namespace that is being deleted.' }),
      ]),
    ),
    namespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: 'The name of the namespace that is being deleted.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        NamespaceDeletionStatusSchema,
        Type.Any({ description: 'The status of the deletion request.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        NamespaceDeletionStatusErrorCodesSchema,
        Type.Any({ description: 'An error code returned by the namespace deletion task.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An error code returned by the namespace deletion task.' }),
      ]),
    ),
  },
  { ref: 'GetNamespaceDeletionStatusResponse' },
)

export type GetNamespaceDeletionStatusResponse = Static<
  typeof GetNamespaceDeletionStatusResponseSchema
>

export const GetNamespaceDeletionStatusRequestSchema = Type.Object(
  {},
  { ref: 'GetNamespaceDeletionStatusRequest' },
)

export type GetNamespaceDeletionStatusRequest = Static<
  typeof GetNamespaceDeletionStatusRequestSchema
>

export const DependencyRevisionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([UrnSchema, Type.Any({ description: 'The ID of the workflow or system.' })]),
    ),
    revisionNumber: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The revision number of the workflow or system.' }),
      ]),
    ),
  },
  {
    ref: 'DependencyRevision',
    description:
      'An object that contains the ID and revision number of a workflow or system that is part of a deployment.',
  },
)

export type DependencyRevision = Static<typeof DependencyRevisionSchema>

export const DependencyRevisionsSchema = Type.Array(DependencyRevisionSchema, {
  ref: 'DependencyRevisions',
})

export type DependencyRevisions = Static<typeof DependencyRevisionsSchema>

export const SystemInstanceDescriptionSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemInstanceSummarySchema,
        Type.Any({
          description: 'An object that contains summary information about a system instance.',
        }),
      ]),
    ),
    definition: Type.Optional(DefinitionDocumentSchema),
    s3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            'The Amazon Simple Storage Service bucket where information about a system instance is stored.',
        }),
      ]),
    ),
    metricsConfiguration: Type.Optional(MetricsConfigurationSchema),
    validatedNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace against which the system instance was validated.",
        }),
      ]),
    ),
    validatedDependencyRevisions: Type.Optional(
      Type.Intersect([
        DependencyRevisionsSchema,
        Type.Any({
          description:
            'A list of objects that contain all of the IDs and revision numbers of workflows and systems that are used in a system instance.',
        }),
      ]),
    ),
    flowActionsRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The AWS Identity and Access Management (IAM) role that AWS IoT Things Graph assumes during flow execution in a cloud deployment. This role must have read and write permissionss to AWS Lambda and AWS IoT and to any other AWS services that the flow uses.',
        }),
      ]),
    ),
  },
  {
    ref: 'SystemInstanceDescription',
    description: 'An object that contains a system instance definition and summary information.',
  },
)

export type SystemInstanceDescription = Static<typeof SystemInstanceDescriptionSchema>

export const GetSystemInstanceResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        SystemInstanceDescriptionSchema,
        Type.Any({ description: 'An object that describes the system instance.' }),
      ]),
    ),
  },
  { ref: 'GetSystemInstanceResponse' },
)

export type GetSystemInstanceResponse = Static<typeof GetSystemInstanceResponseSchema>

export const GetSystemInstanceRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the system deployment instance. This value is returned by <code>CreateSystemInstance</code>.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:deployment:DEPLOYMENTNAME</code> </p>',
      }),
    ]),
  },
  { ref: 'GetSystemInstanceRequest' },
)

export type GetSystemInstanceRequest = Static<typeof GetSystemInstanceRequestSchema>

export const SystemTemplateDescriptionSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemTemplateSummarySchema,
        Type.Any({ description: 'An object that contains summary information about a system.' }),
      ]),
    ),
    definition: Type.Optional(
      Type.Intersect([
        DefinitionDocumentSchema,
        Type.Any({ description: 'The definition document of a system.' }),
      ]),
    ),
    validatedNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The namespace version against which the system was validated. Use this value in your system instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'SystemTemplateDescription',
    description: "An object that contains a system's definition document and summary information.",
  },
)

export type SystemTemplateDescription = Static<typeof SystemTemplateDescriptionSchema>

export const GetSystemTemplateResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        SystemTemplateDescriptionSchema,
        Type.Any({ description: 'An object that contains summary data about the system.' }),
      ]),
    ),
  },
  { ref: 'GetSystemTemplateResponse' },
)

export type GetSystemTemplateResponse = Static<typeof GetSystemTemplateResponseSchema>

export const GetSystemTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          "<p>The ID of the system to get. This ID must be in the user's namespace.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>",
      }),
    ]),
    revisionNumber: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The number that specifies the revision of the system to get.' }),
      ]),
    ),
  },
  { ref: 'GetSystemTemplateRequest' },
)

export type GetSystemTemplateRequest = Static<typeof GetSystemTemplateRequestSchema>

export const SystemTemplateSummariesSchema = Type.Array(SystemTemplateSummarySchema, {
  ref: 'SystemTemplateSummaries',
})

export type SystemTemplateSummaries = Static<typeof SystemTemplateSummariesSchema>

export const GetSystemTemplateRevisionsResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        SystemTemplateSummariesSchema,
        Type.Any({
          description:
            'An array of objects that contain summary data about the system template revisions.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'GetSystemTemplateRevisionsResponse' },
)

export type GetSystemTemplateRevisionsResponse = Static<
  typeof GetSystemTemplateRevisionsResponseSchema
>

export const GetSystemTemplateRevisionsRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'GetSystemTemplateRevisionsRequest' },
)

export type GetSystemTemplateRevisionsRequest = Static<
  typeof GetSystemTemplateRevisionsRequestSchema
>

export const UploadIdSchema = Type.String({ ref: 'UploadId', minLength: 1, maxLength: 40 })

export type UploadId = Static<typeof UploadIdSchema>

export const UploadStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'UploadStatus' },
)

export type UploadStatus = Static<typeof UploadStatusSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const GetUploadStatusResponseSchema = Type.Object(
  {
    uploadId: Type.Intersect([UploadIdSchema, Type.Any({ description: 'The ID of the upload.' })]),
    uploadStatus: Type.Intersect([
      UploadStatusSchema,
      Type.Any({
        description:
          'The status of the upload. The initial status is <code>IN_PROGRESS</code>. The response show all validation failures if the upload fails.',
      }),
    ]),
    namespaceArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the upload.' })]),
    ),
    namespaceName: Type.Optional(
      Type.Intersect([
        NamespaceNameSchema,
        Type.Any({ description: "The name of the upload's namespace." }),
      ]),
    ),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The reason for an upload failure.' }),
      ]),
    ),
    createdDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date at which the upload was created.' }),
    ]),
  },
  { ref: 'GetUploadStatusResponse' },
)

export type GetUploadStatusResponse = Static<typeof GetUploadStatusResponseSchema>

export const GetUploadStatusRequestSchema = Type.Object(
  {
    uploadId: Type.Intersect([
      UploadIdSchema,
      Type.Any({
        description:
          'The ID of the upload. This value is returned by the <code>UploadEntityDefinitions</code> action.',
      }),
    ]),
  },
  { ref: 'GetUploadStatusRequest' },
)

export type GetUploadStatusRequest = Static<typeof GetUploadStatusRequestSchema>

export const FlowExecutionMessageIdSchema = Type.String({ ref: 'FlowExecutionMessageId' })

export type FlowExecutionMessageId = Static<typeof FlowExecutionMessageIdSchema>

export const FlowExecutionEventTypeSchema = Type.Union(
  [
    Type.Literal('EXECUTION_STARTED'),
    Type.Literal('EXECUTION_FAILED'),
    Type.Literal('EXECUTION_ABORTED'),
    Type.Literal('EXECUTION_SUCCEEDED'),
    Type.Literal('STEP_STARTED'),
    Type.Literal('STEP_FAILED'),
    Type.Literal('STEP_SUCCEEDED'),
    Type.Literal('ACTIVITY_SCHEDULED'),
    Type.Literal('ACTIVITY_STARTED'),
    Type.Literal('ACTIVITY_FAILED'),
    Type.Literal('ACTIVITY_SUCCEEDED'),
    Type.Literal('START_FLOW_EXECUTION_TASK'),
    Type.Literal('SCHEDULE_NEXT_READY_STEPS_TASK'),
    Type.Literal('THING_ACTION_TASK'),
    Type.Literal('THING_ACTION_TASK_FAILED'),
    Type.Literal('THING_ACTION_TASK_SUCCEEDED'),
    Type.Literal('ACKNOWLEDGE_TASK_MESSAGE'),
  ],
  { ref: 'FlowExecutionEventType' },
)

export type FlowExecutionEventType = Static<typeof FlowExecutionEventTypeSchema>

export const FlowExecutionMessagePayloadSchema = Type.String({ ref: 'FlowExecutionMessagePayload' })

export type FlowExecutionMessagePayload = Static<typeof FlowExecutionMessagePayloadSchema>

export const FlowExecutionMessageSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Intersect([
        FlowExecutionMessageIdSchema,
        Type.Any({ description: 'The unique identifier of the message.' }),
      ]),
    ),
    eventType: Type.Optional(
      Type.Intersect([
        FlowExecutionEventTypeSchema,
        Type.Any({ description: 'The type of flow event .' }),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the message was last updated.' }),
      ]),
    ),
    payload: Type.Optional(
      Type.Intersect([
        FlowExecutionMessagePayloadSchema,
        Type.Any({ description: 'A string containing information about the flow event.' }),
      ]),
    ),
  },
  {
    ref: 'FlowExecutionMessage',
    description: 'An object that contains information about a flow event.',
  },
)

export type FlowExecutionMessage = Static<typeof FlowExecutionMessageSchema>

export const FlowExecutionMessagesSchema = Type.Array(FlowExecutionMessageSchema, {
  ref: 'FlowExecutionMessages',
})

export type FlowExecutionMessages = Static<typeof FlowExecutionMessagesSchema>

export const ListFlowExecutionMessagesResponseSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Intersect([
        FlowExecutionMessagesSchema,
        Type.Any({
          description:
            'A list of objects that contain information about events in the specified flow execution.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListFlowExecutionMessagesResponse' },
)

export type ListFlowExecutionMessagesResponse = Static<
  typeof ListFlowExecutionMessagesResponseSchema
>

export const FlowExecutionIdSchema = Type.String({ ref: 'FlowExecutionId' })

export type FlowExecutionId = Static<typeof FlowExecutionIdSchema>

export const ListFlowExecutionMessagesRequestSchema = Type.Object(
  {
    flowExecutionId: Type.Intersect([
      FlowExecutionIdSchema,
      Type.Any({ description: 'The ID of the flow execution.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'ListFlowExecutionMessagesRequest' },
)

export type ListFlowExecutionMessagesRequest = Static<typeof ListFlowExecutionMessagesRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'List of tags returned by the <code>ListTagsForResource</code> operation.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token that specifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 1, maxLength: 2048 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of tags to return.' }),
      ]),
    ),
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token that specifies the next page of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SearchEntitiesResponseSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Intersect([
        EntityDescriptionsSchema,
        Type.Any({
          description: 'An array of descriptions for each entity returned in the search result.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchEntitiesResponse' },
)

export type SearchEntitiesResponse = Static<typeof SearchEntitiesResponseSchema>

export const EntityTypesSchema = Type.Array(EntityTypeSchema, { ref: 'EntityTypes' })

export type EntityTypes = Static<typeof EntityTypesSchema>

export const EntityFilterNameSchema = Type.Union(
  [
    Type.Literal('NAME'),
    Type.Literal('NAMESPACE'),
    Type.Literal('SEMANTIC_TYPE_PATH'),
    Type.Literal('REFERENCED_ENTITY_ID'),
  ],
  { ref: 'EntityFilterName' },
)

export type EntityFilterName = Static<typeof EntityFilterNameSchema>

export const EntityFilterValueSchema = Type.String({ ref: 'EntityFilterValue' })

export type EntityFilterValue = Static<typeof EntityFilterValueSchema>

export const EntityFilterValuesSchema = Type.Array(EntityFilterValueSchema, {
  ref: 'EntityFilterValues',
})

export type EntityFilterValues = Static<typeof EntityFilterValuesSchema>

export const EntityFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EntityFilterNameSchema,
        Type.Any({
          description:
            'The name of the entity search filter field. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        EntityFilterValuesSchema,
        Type.Any({
          description:
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityFilter',
    description:
      'An object that filters an entity search. Multiple filters function as OR criteria in the search. For example a search that includes a <code>NAMESPACE</code> and a <code>REFERENCED_ENTITY_ID</code> filter searches for entities in the specified namespace that use the entity specified by the value of <code>REFERENCED_ENTITY_ID</code>.',
  },
)

export type EntityFilter = Static<typeof EntityFilterSchema>

export const EntityFiltersSchema = Type.Array(EntityFilterSchema, { ref: 'EntityFilters' })

export type EntityFilters = Static<typeof EntityFiltersSchema>

export const SearchEntitiesRequestSchema = Type.Object(
  {
    entityTypes: Type.Intersect([
      EntityTypesSchema,
      Type.Any({ description: 'The entity types for which to search.' }),
    ]),
    filters: Type.Optional(
      Type.Intersect([
        EntityFiltersSchema,
        Type.Any({
          description:
            '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
      ]),
    ),
  },
  { ref: 'SearchEntitiesRequest' },
)

export type SearchEntitiesRequest = Static<typeof SearchEntitiesRequestSchema>

export const FlowExecutionStatusSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('ABORTED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'FlowExecutionStatus' },
)

export type FlowExecutionStatus = Static<typeof FlowExecutionStatusSchema>

export const FlowExecutionSummarySchema = Type.Object(
  {
    flowExecutionId: Type.Optional(
      Type.Intersect([
        FlowExecutionIdSchema,
        Type.Any({ description: 'The ID of the flow execution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        FlowExecutionStatusSchema,
        Type.Any({ description: 'The current status of the flow execution.' }),
      ]),
    ),
    systemInstanceId: Type.Optional(
      Type.Intersect([
        UrnSchema,
        Type.Any({ description: 'The ID of the system instance that contains the flow.' }),
      ]),
    ),
    flowTemplateId: Type.Optional(
      Type.Intersect([UrnSchema, Type.Any({ description: 'The ID of the flow.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the flow execution summary was created.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time when the flow execution summary was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlowExecutionSummary',
    description: 'An object that contains summary information about a flow execution.',
  },
)

export type FlowExecutionSummary = Static<typeof FlowExecutionSummarySchema>

export const FlowExecutionSummariesSchema = Type.Array(FlowExecutionSummarySchema, {
  ref: 'FlowExecutionSummaries',
})

export type FlowExecutionSummaries = Static<typeof FlowExecutionSummariesSchema>

export const SearchFlowExecutionsResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        FlowExecutionSummariesSchema,
        Type.Any({
          description:
            'An array of objects that contain summary information about each workflow execution in the result set.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchFlowExecutionsResponse' },
)

export type SearchFlowExecutionsResponse = Static<typeof SearchFlowExecutionsResponseSchema>

export const SearchFlowExecutionsRequestSchema = Type.Object(
  {
    systemInstanceId: Type.Intersect([
      UrnSchema,
      Type.Any({ description: 'The ID of the system instance that contains the flow.' }),
    ]),
    flowExecutionId: Type.Optional(
      Type.Intersect([
        FlowExecutionIdSchema,
        Type.Any({ description: 'The ID of a flow execution.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time of the earliest flow execution to return.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time of the latest flow execution to return.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'SearchFlowExecutionsRequest' },
)

export type SearchFlowExecutionsRequest = Static<typeof SearchFlowExecutionsRequestSchema>

export const SearchFlowTemplatesResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        FlowTemplateSummariesSchema,
        Type.Any({
          description:
            'An array of objects that contain summary information about each workflow in the result set.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchFlowTemplatesResponse' },
)

export type SearchFlowTemplatesResponse = Static<typeof SearchFlowTemplatesResponseSchema>

export const FlowTemplateFilterNameSchema = Type.Literal('DEVICE_MODEL_ID', {
  ref: 'FlowTemplateFilterName',
})

export type FlowTemplateFilterName = Static<typeof FlowTemplateFilterNameSchema>

export const FlowTemplateFilterValueSchema = Type.String({
  ref: 'FlowTemplateFilterValue',
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
})

export type FlowTemplateFilterValue = Static<typeof FlowTemplateFilterValueSchema>

export const FlowTemplateFilterValuesSchema = Type.Array(FlowTemplateFilterValueSchema, {
  ref: 'FlowTemplateFilterValues',
})

export type FlowTemplateFilterValues = Static<typeof FlowTemplateFilterValuesSchema>

export const FlowTemplateFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      FlowTemplateFilterNameSchema,
      Type.Any({ description: 'The name of the search filter field.' }),
    ]),
    value: Type.Intersect([
      FlowTemplateFilterValuesSchema,
      Type.Any({
        description:
          'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
      }),
    ]),
  },
  { ref: 'FlowTemplateFilter', description: 'An object that filters a workflow search.' },
)

export type FlowTemplateFilter = Static<typeof FlowTemplateFilterSchema>

export const FlowTemplateFiltersSchema = Type.Array(FlowTemplateFilterSchema, {
  ref: 'FlowTemplateFilters',
})

export type FlowTemplateFilters = Static<typeof FlowTemplateFiltersSchema>

export const SearchFlowTemplatesRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        FlowTemplateFiltersSchema,
        Type.Any({
          description:
            'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'SearchFlowTemplatesRequest' },
)

export type SearchFlowTemplatesRequest = Static<typeof SearchFlowTemplatesRequestSchema>

export const SystemInstanceSummariesSchema = Type.Array(SystemInstanceSummarySchema, {
  ref: 'SystemInstanceSummaries',
})

export type SystemInstanceSummaries = Static<typeof SystemInstanceSummariesSchema>

export const SearchSystemInstancesResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        SystemInstanceSummariesSchema,
        Type.Any({
          description:
            'An array of objects that contain summary data abour the system instances in the result set.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'SearchSystemInstancesResponse' },
)

export type SearchSystemInstancesResponse = Static<typeof SearchSystemInstancesResponseSchema>

export const SystemInstanceFilterNameSchema = Type.Union(
  [
    Type.Literal('SYSTEM_TEMPLATE_ID'),
    Type.Literal('STATUS'),
    Type.Literal('GREENGRASS_GROUP_NAME'),
  ],
  { ref: 'SystemInstanceFilterName' },
)

export type SystemInstanceFilterName = Static<typeof SystemInstanceFilterNameSchema>

export const SystemInstanceFilterValueSchema = Type.String({ ref: 'SystemInstanceFilterValue' })

export type SystemInstanceFilterValue = Static<typeof SystemInstanceFilterValueSchema>

export const SystemInstanceFilterValuesSchema = Type.Array(SystemInstanceFilterValueSchema, {
  ref: 'SystemInstanceFilterValues',
})

export type SystemInstanceFilterValues = Static<typeof SystemInstanceFilterValuesSchema>

export const SystemInstanceFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SystemInstanceFilterNameSchema,
        Type.Any({ description: 'The name of the search filter field.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        SystemInstanceFilterValuesSchema,
        Type.Any({
          description:
            'An array of string values for the search filter field. Multiple values function as AND criteria in the search. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SystemInstanceFilter',
    description:
      'An object that filters a system instance search. Multiple filters function as OR criteria in the search. For example a search that includes a GREENGRASS_GROUP_NAME and a STATUS filter searches for system instances in the specified Greengrass group that have the specified status.',
  },
)

export type SystemInstanceFilter = Static<typeof SystemInstanceFilterSchema>

export const SystemInstanceFiltersSchema = Type.Array(SystemInstanceFilterSchema, {
  ref: 'SystemInstanceFilters',
})

export type SystemInstanceFilters = Static<typeof SystemInstanceFiltersSchema>

export const SearchSystemInstancesRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        SystemInstanceFiltersSchema,
        Type.Any({
          description:
            '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'SearchSystemInstancesRequest' },
)

export type SearchSystemInstancesRequest = Static<typeof SearchSystemInstancesRequestSchema>

export const SearchSystemTemplatesResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        SystemTemplateSummariesSchema,
        Type.Any({
          description:
            'An array of objects that contain summary information about each system deployment in the result set.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchSystemTemplatesResponse' },
)

export type SearchSystemTemplatesResponse = Static<typeof SearchSystemTemplatesResponseSchema>

export const SystemTemplateFilterNameSchema = Type.Literal('FLOW_TEMPLATE_ID', {
  ref: 'SystemTemplateFilterName',
})

export type SystemTemplateFilterName = Static<typeof SystemTemplateFilterNameSchema>

export const SystemTemplateFilterValueSchema = Type.String({
  ref: 'SystemTemplateFilterValue',
  pattern:
    '^urn:tdm:(([a-z]{2}-(gov-)?[a-z]{4,9}-[0-9]{1,3}/[0-9]+/)*[\\p{Alnum}_]+(/[\\p{Alnum}_]+)*):([\\p{Alpha}]*):([\\p{Alnum}_]+(/[\\p{Alnum}_]+)*)$',
})

export type SystemTemplateFilterValue = Static<typeof SystemTemplateFilterValueSchema>

export const SystemTemplateFilterValuesSchema = Type.Array(SystemTemplateFilterValueSchema, {
  ref: 'SystemTemplateFilterValues',
})

export type SystemTemplateFilterValues = Static<typeof SystemTemplateFilterValuesSchema>

export const SystemTemplateFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      SystemTemplateFilterNameSchema,
      Type.Any({ description: 'The name of the system search filter field.' }),
    ]),
    value: Type.Intersect([
      SystemTemplateFilterValuesSchema,
      Type.Any({
        description:
          'An array of string values for the search filter field. Multiple values function as AND criteria in the search.',
      }),
    ]),
  },
  { ref: 'SystemTemplateFilter', description: 'An object that filters a system search.' },
)

export type SystemTemplateFilter = Static<typeof SystemTemplateFilterSchema>

export const SystemTemplateFiltersSchema = Type.Array(SystemTemplateFilterSchema, {
  ref: 'SystemTemplateFilters',
})

export type SystemTemplateFilters = Static<typeof SystemTemplateFiltersSchema>

export const SearchSystemTemplatesRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        SystemTemplateFiltersSchema,
        Type.Any({
          description:
            'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
  },
  { ref: 'SearchSystemTemplatesRequest' },
)

export type SearchSystemTemplatesRequest = Static<typeof SearchSystemTemplatesRequestSchema>

export const ThingArnSchema = Type.String({ ref: 'ThingArn' })

export type ThingArn = Static<typeof ThingArnSchema>

export const ThingSchema = Type.Object(
  {
    thingArn: Type.Optional(
      Type.Intersect([ThingArnSchema, Type.Any({ description: 'The ARN of the thing.' })]),
    ),
    thingName: Type.Optional(
      Type.Intersect([ThingNameSchema, Type.Any({ description: 'The name of the thing.' })]),
    ),
  },
  { ref: 'Thing', description: 'An AWS IoT thing.' },
)

export type Thing = Static<typeof ThingSchema>

export const ThingsSchema = Type.Array(ThingSchema, { ref: 'Things' })

export type Things = Static<typeof ThingsSchema>

export const SearchThingsResponseSchema = Type.Object(
  {
    things: Type.Optional(
      Type.Intersect([
        ThingsSchema,
        Type.Any({ description: 'An array of things in the result set.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to specify as <code>nextToken</code> when you request the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'SearchThingsResponse' },
)

export type SearchThingsResponse = Static<typeof SearchThingsResponseSchema>

export const SearchThingsRequestSchema = Type.Object(
  {
    entityId: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The string that specifies the next page of results. Use this when you're paginating results.",
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    namespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
        }),
      ]),
    ),
  },
  { ref: 'SearchThingsRequest' },
)

export type SearchThingsRequest = Static<typeof SearchThingsRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource whose tags are returned.',
      }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'A list of tags to add to the resource.&gt;' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UndeploySystemInstanceResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemInstanceSummarySchema,
        Type.Any({
          description:
            'An object that contains summary information about the system instance that was removed from its target.',
        }),
      ]),
    ),
  },
  { ref: 'UndeploySystemInstanceResponse' },
)

export type UndeploySystemInstanceResponse = Static<typeof UndeploySystemInstanceResponseSchema>

export const UndeploySystemInstanceRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        UrnSchema,
        Type.Any({ description: 'The ID of the system instance to remove from its target.' }),
      ]),
    ),
  },
  { ref: 'UndeploySystemInstanceRequest' },
)

export type UndeploySystemInstanceRequest = Static<typeof UndeploySystemInstanceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource whose tags are to be removed.',
      }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          '<p>A list of tag key names to remove from the resource. You don\'t specify the value. Both the key and its associated value are removed. </p> <p>This parameter to the API requires a JSON text string argument. For information on how to format a JSON parameter for the various command line tool environments, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters.html#cli-using-param-json">Using JSON for Parameters</a> in the <i>AWS CLI User Guide</i>. </p>',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateFlowTemplateResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        FlowTemplateSummarySchema,
        Type.Any({
          description: 'An object containing summary information about the updated workflow.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFlowTemplateResponse' },
)

export type UpdateFlowTemplateResponse = Static<typeof UpdateFlowTemplateResponseSchema>

export const UpdateFlowTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the workflow to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
      }),
    ]),
    definition: Type.Intersect([
      DefinitionDocumentSchema,
      Type.Any({
        description:
          'The <code>DefinitionDocument</code> that contains the updated workflow definition.',
      }),
    ]),
    compatibleNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "<p>The version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default. Use the <code>GetFlowTemplateRevisions</code> if you want to find earlier revisions of the flow to update.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateFlowTemplateRequest' },
)

export type UpdateFlowTemplateRequest = Static<typeof UpdateFlowTemplateRequestSchema>

export const UpdateSystemTemplateResponseSchema = Type.Object(
  {
    summary: Type.Optional(
      Type.Intersect([
        SystemTemplateSummarySchema,
        Type.Any({
          description: 'An object containing summary information about the updated system.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSystemTemplateResponse' },
)

export type UpdateSystemTemplateResponse = Static<typeof UpdateSystemTemplateResponseSchema>

export const UpdateSystemTemplateRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      UrnSchema,
      Type.Any({
        description:
          '<p>The ID of the system to be updated.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
      }),
    ]),
    definition: Type.Intersect([
      DefinitionDocumentSchema,
      Type.Any({
        description:
          'The <code>DefinitionDocument</code> that contains the updated system definition.',
      }),
    ]),
    compatibleNamespaceVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            "<p>The version of the user's namespace. Defaults to the latest version of the user's namespace.</p> <p>If no value is specified, the latest version is used by default.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateSystemTemplateRequest' },
)

export type UpdateSystemTemplateRequest = Static<typeof UpdateSystemTemplateRequestSchema>

export const UploadEntityDefinitionsResponseSchema = Type.Object(
  {
    uploadId: Type.Intersect([
      UploadIdSchema,
      Type.Any({
        description:
          'The ID that specifies the upload action. You can use this to track the status of the upload.',
      }),
    ]),
  },
  { ref: 'UploadEntityDefinitionsResponse' },
)

export type UploadEntityDefinitionsResponse = Static<typeof UploadEntityDefinitionsResponseSchema>

export const SyncWithPublicNamespaceSchema = Type.Boolean({ ref: 'SyncWithPublicNamespace' })

export type SyncWithPublicNamespace = Static<typeof SyncWithPublicNamespaceSchema>

export const DeprecateExistingEntitiesSchema = Type.Boolean({ ref: 'DeprecateExistingEntities' })

export type DeprecateExistingEntities = Static<typeof DeprecateExistingEntitiesSchema>

export const UploadEntityDefinitionsRequestSchema = Type.Object(
  {
    document: Type.Optional(
      Type.Intersect([
        DefinitionDocumentSchema,
        Type.Any({
          description: 'The <code>DefinitionDocument</code> that defines the updated entities.',
        }),
      ]),
    ),
    syncWithPublicNamespace: Type.Optional(
      Type.Intersect([
        SyncWithPublicNamespaceSchema,
        Type.Any({
          description:
            'A Boolean that specifies whether to synchronize with the latest version of the public namespace. If set to <code>true</code>, the upload will create a new namespace version.',
        }),
      ]),
    ),
    deprecateExistingEntities: Type.Optional(
      Type.Intersect([
        DeprecateExistingEntitiesSchema,
        Type.Any({
          description:
            'A Boolean that specifies whether to deprecate all entities in the latest version before uploading the new <code>DefinitionDocument</code>. If set to <code>true</code>, the upload will create a new namespace version.',
        }),
      ]),
    ),
  },
  { ref: 'UploadEntityDefinitionsRequest' },
)

export type UploadEntityDefinitionsRequest = Static<typeof UploadEntityDefinitionsRequestSchema>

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
